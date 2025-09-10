import { calculateWeight, followUpQuestion } from "@/lib/game/getQuestion";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

import z from "zod";

const zBody = z.object({
  sessionId: z.uuid(),
  answer: z.enum(["yes", "no", "idk"]),
});

export async function POST(req: Request) {
  try {
    const body = zBody.safeParse(await req.json());
    if (body.error)
      return NextResponse.json({ error: "Invalid Params" }, { status: 400 });

    const { sessionId, answer } = body.data;

    const session = await prisma.session.findFirst({
      where: {
        id: sessionId,
      },
    });
    if (!session)
      return NextResponse.json({ error: "Invalid session" }, { status: 400 });

    const steps = (
      session.steps as {
        steps: { questionId: number; answer: string | null }[];
      }
    ).steps.map((e) => (e.answer == null ? { ...e, answer } : e));

    const weightedEntries = await calculateWeight(
      steps as { questionId: number; answer: string }[]
    );
    const { question, id } = await followUpQuestion(
      weightedEntries,
      steps.map((e) => e.questionId)
    );

    steps.push({ questionId: id, answer: null });

    console.log(steps);
    await prisma.session.update({
      where: {
        id: sessionId,
      },
      data: {
        steps: {
          steps,
        },
      },
    });

    return NextResponse.json({ grid: weightedEntries, question: question });
  } catch (err) {
    console.log(err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

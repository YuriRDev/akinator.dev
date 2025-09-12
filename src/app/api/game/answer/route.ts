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

    const sessionSteps = session.steps as {
      steps: { questionId: number; answer: string | null }[];
      possible: { id: number; name: string; weight: number }[];
    };

    if (sessionSteps.possible && sessionSteps.possible.length > 0) {
      return NextResponse.json(
        { error: "You are in the guessing fase. Wrong route" },
        { status: 400 }
      );
    }

    const steps = sessionSteps.steps.map((e) =>
      e.answer == null ? { ...e, answer } : e
    );

    const { weightedEntries, completed } = await calculateWeight(
      steps as { questionId: number; answer: string }[]
    );

    const followUp = await followUpQuestion(
      weightedEntries,
      steps.map((e) => e.questionId)
    );

    if (followUp == null || completed) {
      await prisma.session.update({
        where: {
          id: sessionId,
        },
        data: {
          steps: {
            steps,
            possible: [weightedEntries[0], weightedEntries[1]],
          },
        },
      });
      return NextResponse.json({
        grid: weightedEntries,
        question: "",
        guesses: [weightedEntries[0], weightedEntries[1]],
      });
    }

    const { question, id } = followUp;

    steps.push({ questionId: id, answer: null });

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

    return NextResponse.json({
      grid: weightedEntries.slice(0, 3),
      question: question,
    });
  } catch (err) {
    console.log(err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

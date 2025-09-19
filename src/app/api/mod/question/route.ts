import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import z from "zod";

const bodySchema = z.object({
  answers: z.array(
    z.object({
      id: z.uuid(),
      answer: z.union([z.boolean(), z.string()]),
    })
  ),
  question: z.string().min(1).max(150),
});

export async function POST(req: Request) {
  try {
    const body = bodySchema.safeParse(await req.json());

    if (body.error)
      return NextResponse.json({ error: "Invalid params" }, { status: 400 });

    const { answers, question } = body.data;

    const newQuestion = await prisma.questions.create({
      data: {
        question: question,
      },
    });

    await prisma.questionsEntries.createMany({
      data: answers
        .filter(({ answer }) => answer != "undef")
        .map((resposta) => ({
          yes: resposta.answer ? 100 : 1,
          no: resposta.answer ? 1 : 100,
          questionsId: newQuestion.id,
          entriesId: resposta.id,
        })),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.log(err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

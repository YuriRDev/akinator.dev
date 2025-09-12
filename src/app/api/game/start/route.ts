import { initialQuestion } from "@/lib/game/getQuestion";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const question = await initialQuestion();
    const entries = (
      await prisma.entries.findMany({
        select: {
          id: true,
          name: true,
          photo: true,
          description: true,
        },
      })
    ).map((e) => ({ ...e, weight: 0 }));

    const session = await prisma.session.create({
      data: {
        steps: {
          steps: [{ questionId: question.id, answer: null }],
        },
      },
    });

    return NextResponse.json({
      question: question.question,
      sessionId: session.id,
      grid: entries.slice(0, 3),
    });
  } catch (err) {
    console.log(err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

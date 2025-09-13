import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const entry = await prisma.entries.create({
      data: {
        photo: body.photo,
        name: body.name as string,
        description: body.description as string,
      },
    });

    await prisma.questionsEntries.createMany({
      data: body.respostas
        .filter(
          ({ answer }: { answer: boolean | "undef" }) => answer !== "undef"
        )
        .map((resposta: any) => ({
          yes: resposta.answer ? 100 : 1,
          no: resposta.answer ? 1 : 100,
          questionsId: resposta.question.id,
          entriesId: entry.id,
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

import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.question) {
      return NextResponse.json(
        { error: "Pergunta é obrigatória." },
        { status: 400 }
      );
    }

    await prisma.questions.create({
      data: {
        question: body.question as string,
      },
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

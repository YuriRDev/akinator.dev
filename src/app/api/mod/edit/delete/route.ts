import z from "zod";

import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

const zBody = z.object({
  entryId: z.uuid(),
  questionId: z.number(),
});

export async function POST(req: Request) {
  try {
    const body = zBody.safeParse(await req.json());
    if (body.error)
      return NextResponse.json(
        { error: "Parâmetros inválidos" },
        { status: 400 }
      );

    const { entryId, questionId } = body.data;

    await prisma.questionsEntries.deleteMany({
      where: {
        entriesId: entryId,
        questionsId: questionId,
      },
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

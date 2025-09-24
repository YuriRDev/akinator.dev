import z from "zod";

import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

const zBody = z.object({
  entryId: z.uuid(),
  questionId: z.number(),
  yes: z.number().min(0),
  no: z.number().min(0),
});

export async function POST(req: Request) {
  try {
    const body = zBody.safeParse(await req.json());
    if (body.error)
      return NextResponse.json(
        { error: "Parâmetros inválidos" },
        { status: 400 }
      );

    const { entryId, questionId, yes, no } = body.data;

    await prisma.questionsEntries.upsert({
      where: {
        entriesId_questionsId: {
          entriesId: entryId,
          questionsId: questionId,
        },
      },
      update: {
        yes,
        no,
      },
      create: {
        entriesId: entryId,
        questionsId: questionId,
        yes,
        no,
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

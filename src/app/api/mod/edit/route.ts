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

    const exists = await prisma.questionsEntries.findFirst({
      where: {
        entriesId: entryId,
        questionsId: questionId,
      },
    });

    if (!exists) {
      await prisma.questionsEntries.create({
        data: {
          entriesId: entryId,
          questionsId: questionId,
          yes,
          no,
        },
      });
    } else {
      await prisma.questionsEntries.update({
        where: {
          id: exists.id,
        },
        data: {
          yes,
          no,
        },
      });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.log(err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

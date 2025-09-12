import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

import z from "zod";

const zBody = z.object({
  sessionId: z.uuid(),
  index: z.number().int().min(0).max(1).optional(),
  answer: z.string().min(1).max(100).optional(),
});

export async function POST(req: Request) {
  try {
    const body = zBody.safeParse(await req.json());
    if (body.error)
      return NextResponse.json({ error: "Invalid Params" }, { status: 400 });

    const { sessionId, answer, index } = body.data;

    if (index == null && answer == null) {
      return NextResponse.json({ error: "Invalid Params" }, { status: 400 });
    }

    const session = await prisma.session.findFirst({
      where: {
        id: sessionId,
        status: "INPROGRESS",
      },
    });
    if (!session)
      return NextResponse.json({ error: "Invalid session" }, { status: 400 });

    // @TODO: Add weights into the user.

    if (!answer) {
      await prisma.session.delete({
        where: {
          id: sessionId,
        },
      });
    } else {
      await prisma.session.update({
        where: {
          id: sessionId,
        },
        data: {
          status: "FAILED",
          newEntry: answer,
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

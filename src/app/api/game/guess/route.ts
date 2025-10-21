import { isSimilar } from "@/lib/game/checkSimiliarity";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

import z from "zod";

const zBody = z.object({
  sessionId: z.uuid(),
  index: z.number().int().min(0).max(1).optional(),
  answer: z.string().min(1).max(100).optional(),
  id: z.string().optional(),
});

// HAHA LOL, Don't tell anyone, but this route is
// 100% vulnerable for race condition. But who cares?
// i, i fixed it >.<
export async function POST(req: Request) {
  try {
    const body = zBody.safeParse(await req.json());
    if (body.error) {
      return NextResponse.json({ error: "Invalid Params" }, { status: 400 });
    }

    const { sessionId, answer, index, id } = body.data;

    if (index == null && answer == null && id == null) {
      return NextResponse.json({ error: "Invalid Params" }, { status: 400 });
    }

    return await prisma.$transaction(async (tx) => {
      const session = await tx.session.findFirst({
        where: {
          id: sessionId,
          status: "INPROGRESS",
        },
      });
    if (!session)
      return NextResponse.json({ error: "Invalid session" }, { status: 400 });

    // If `answer` is provided, it means the user is adding a new entry.
    if (answer) {
      await tx.session.update({
        where: {
          id: sessionId,
        },
        data: {
          status: "FAILED",
          newEntry: answer,
        },
      });

      return NextResponse.json({ ok: true });
    }

    const sessionSteps = session.steps as {
      steps: { questionId: number; answer: string | null }[];
      possible: { id: string }[];
    };

    // Instead of checking for `id` and `index` to separate the actions,
    // we simply get the "general" entryId and to the verifications
    // all together.
    const entryId = id ? id : sessionSteps.possible[index!].id;
    const entry = await tx.entries.findUnique({
      where: {
        id: entryId,
      },
    });

    // None of the next steps need the session anymore,
    // if we want to add some analytics, this should be usefull,
    // but not right now...
    await tx.session.delete({
      where: {
        id: sessionId,
      },
    });

    // User is trying to be smart and send malicious data, just ignore it.
    if (!entry) {
      return NextResponse.json(
        { error: "Registro não encontrado" },
        { status: 400 }
      );
    }

    const entryQuestions = await tx.questionsEntries.findMany({
      where: {
        entriesId: entry.id,
      },
    });

    if (!isSimilar(entryQuestions, sessionSteps.steps))
      return NextResponse.json({ ok: true });

    // Adjust weights.
    await Promise.all(
  sessionSteps.steps
    .filter(({ answer }) => answer == "yes" || answer == "no")
    .map(({ answer, questionId }) => 
      tx.questionsEntries.upsert({
        where: {
          entriesId_questionsId: {
            entriesId: entry.id,
            questionsId: questionId,
          },
        },
        update: {
          yes: {
            increment: answer == "yes" ? 1 : 0,
          },
          no: {
            increment: answer == "no" ? 1 : 0,
          },
        },
        create: {
          entriesId: entry.id,
          questionsId: questionId,
          yes: answer == "yes" ? 2 : 1,
          no: answer == "no" ? 2 : 1,
        },
      })
    )
);

    return NextResponse.json({ ok: true });
    });  
  } catch (err) {  
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

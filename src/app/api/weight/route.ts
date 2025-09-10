import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

import z from "zod";

const zBody = z.object({
  hash: z.uuid(),
  yes: z.number(),
  no: z.number(),
});

export async function POST(req: Request) {
  try {
    const body = zBody.safeParse(await req.json());
    if (body.error)
      return NextResponse.json({ error: "Invalid Params" }, { status: 400 });

    const { hash, yes, no } = body.data;
    const entry = hash.split(":")[0];
    const id = hash.split(":")[1];
  } catch (err) {
    console.log(err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

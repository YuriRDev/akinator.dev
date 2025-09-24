import z from "zod";
import bcrypt from "bcrypt";

import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

const zBody = z.object({
  username: z.string().min(1).max(50),
  password: z.string().max(100),
});

// During prod, this route should be disabled. Obviously.
export async function POST(req: Request) {
  return NextResponse.json(
    { error: "Mod creation is disabled." },
    { status: 403 }
  );
  // try {
  //   const body = zBody.safeParse(await req.json());
  //   if (body.error)
  //     return NextResponse.json(
  //       { error: "Parâmetros inválidos" },
  //       { status: 400 }
  //     );

  //   await prisma.mods.create({
  //     data: {
  //       username: body.data.username,
  //       hash: bcrypt.hashSync(body.data.password, 5),
  //     },
  //   });

  //   return NextResponse.json({ ok: true });
  // } catch (err) {
  //   console.log(err);
  //   return NextResponse.json(
  //     { error: "Internal Server Error" },
  //     { status: 500 }
  //   );
  // }
}

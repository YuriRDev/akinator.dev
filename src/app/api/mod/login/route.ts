import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

import z from "zod";
import bcrypt from "bcrypt";
import { cookies } from "next/headers";
import { SignJWT } from "jose/jwt/sign";

const zBody = z.object({
  username: z.string().min(1).max(50),
  password: z.string().max(100),
});

export async function POST(req: Request) {
  try {
    const body = zBody.safeParse(await req.json());

    if (body.error) {
      return NextResponse.json({ error: "Invalid Params" }, { status: 400 });
    }

    const mod = await prisma.mods.findFirst({
      where: {
        username: {
          equals: body.data.username,
          mode: "insensitive",
        },
      },
    });

    if (!mod)
      return NextResponse.json(
        { error: "Usuário e senha não coincidem" },
        { status: 401 }
      );

    if (!bcrypt.compareSync(body.data.password, mod.hash))
      return NextResponse.json(
        { error: "Usuário e senha não coincidem" },
        { status: 401 }
      );

    const cookieStore = await cookies();

    const token = await new SignJWT({ id: mod.id })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("1h")
      .sign(new TextEncoder().encode(process.env.JWT_SECRET!));

    cookieStore.set("session", token, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60,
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

import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    await prisma.entries.create({
      data: {
        photo: "OFFLINE",
        name: body.name as string,
        description: body.description as string,
        //@ts-ignore
        respostas: JSON.stringify(body.respostas),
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

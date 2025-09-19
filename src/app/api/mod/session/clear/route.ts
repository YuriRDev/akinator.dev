import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  await prisma.session.deleteMany({
    where: {
      status: {
        not: "FAILED",
      },
      startedAt: {
        lt: new Date(Date.now() - 5 * 60 * 60 * 1000),
      },
    },
  });

  return NextResponse.json({ ok: true });
}

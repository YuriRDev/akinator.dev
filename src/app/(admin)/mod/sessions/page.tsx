import { prisma } from "@/lib/prisma";
import React from "react";
import DeleteOld from "./deleteOld";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

async function Page() {
  const count = await prisma.session.count();

  const sessions = await prisma.session.findMany({
    take: 50,
    orderBy: {
      startedAt: "desc",
    },
  });

  return (
    <div className="flex items-center h-full justify-center min-h-screen">
      <div className="border-8 border-black max-w-2xl w-full rounded-2xl relative">
        <div className="bg-[#d3000b] flex items-center justify-center flex-col border-t-12 border-t-[#d04e55] p-4 py-8 md:pb-4 border-b-12 border-b-[#990008] rounded-2xl">
          <header className="w-full flex items-center justify-between mb-6">
            <div className="flex flex-col items-center justify-start w-full">
              <p className="w-full text-4xl font-bold">Sessões - {count}</p>

              <p className="text-base text-neutral-800 w-full mt-1">
                Últimas 50 sessões
              </p>
            </div>

            <DeleteOld />
          </header>

          <div className="mt-4 w-full grid grid-cols-3 gap-3">
            {sessions.map(({ id, status, startedAt }) => (
              <div
                key={id}
                className="border-[#990008] border-3 bg-black/15 rounded-xs p-1 text-xs"
              >
                <p
                  className={
                    status == "FAILED" ? "text-amber-300" : "text-emerald-300"
                  }
                >
                  {status}
                </p>
                <p className="text-sm">{id.slice(0, 8)}</p>
                <p className="text-xs text-black">
                  {Intl.DateTimeFormat("pt-BR", {
                    dateStyle: "short",
                    timeStyle: "short",
                  }).format(startedAt)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;

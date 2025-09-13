import { prisma } from "@/lib/prisma";
import React from "react";
import Delete from "./delete";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

async function Page() {
  const count = await prisma.entries.count();

  const entries = await prisma.entries.findMany({});

  const requests = await prisma.session.findMany({
    where: {
      status: "FAILED",
    },
    select: {
      newEntry: true,
      id: true,
    },
  });

  return (
    <div className="flex items-center h-full justify-center min-h-screen">
      <div className="border-8 border-black max-w-2xl w-full rounded-2xl relative">
        <div className="bg-[#d3000b] flex items-center justify-center flex-col border-t-12 border-t-[#d04e55] p-4 py-8 md:pb-4 border-b-12 border-b-[#990008] rounded-2xl">
          <header className="w-full flex items-center justify-between mb-6">
            <div className="flex flex-col items-center justify-start w-full">
              <p className="w-full text-4xl font-bold">Entries - {count}</p>
            </div>
          </header>

          <p className="text-base font-semibold text-black w-full mt-1">
            Pedidos{" "}
            <span className="text-xs text-black/50 font-sans">
              (clique para deletar)
            </span>
          </p>
          <div className="grid grid-cols-3 w-full gap-3">
            {requests.map(({ id, newEntry }) => (
              <div
                key={id}
                className="border-[#990008] border-3 cursor-pointer hover:opacity-80 hover:scale-105 transition-all bg-black/15 rounded-sm p-2 text-base flex w-full flex-col items-start"
              >
                <p className="text-sm">{newEntry}</p>
              </div>
            ))}
          </div>

          <p className="text-base font-semibold text-black w-full mt-1">
            Todas as Entries
          </p>
          <div className="w-full grid grid-cols-3 gap-3">
            {entries.map(({ id, name, description }) => (
              <div
                key={id}
                className="border-[#990008] border-3 bg-black/15 rounded-sm p-2 text-base flex w-full flex-col items-start "
              >
                <p className="font-semibold">{name}</p>
                <p className="text-xs text-black/60">{description}</p>
                <Delete id={id} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;

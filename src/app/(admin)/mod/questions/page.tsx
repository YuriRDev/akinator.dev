import { prisma } from "@/lib/prisma";
import React from "react";
import Delete from "./delete";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

async function Page() {
  const count = await prisma.questions.count();

  const questions = await prisma.questions.findMany({});

  return (
    <div className="flex items-center h-full justify-center min-h-screen">
      <div className="border-8 border-black max-w-2xl w-full rounded-2xl relative">
        <div className="bg-[#d3000b] flex items-center justify-center flex-col border-t-12 border-t-[#d04e55] p-4 py-8 md:pb-4 border-b-12 border-b-[#990008] rounded-2xl">
          <header className="w-full flex items-center justify-between mb-6">
            <div className="flex flex-col items-center justify-start w-full">
              <p className="w-full text-4xl font-bold">Perguntas - {count}</p>
            </div>
          </header>

          <p className="text-base font-semibold text-black w-full mt-1">
            Todas as Perguntas
          </p>
          <div className="w-full grid grid-cols-2 gap-3">
            {questions.map(({ id, question }) => (
              <div
                key={id}
                className="border-[#990008] border-3 bg-black/15 rounded-sm p-2 text-base flex w-full flex-col items-start "
              >
                <p className="font-semibold">{question}</p>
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

import { prisma } from "@/lib/prisma";
import React from "react";
import Chart from "./components/chart";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

async function Page() {
  const entries = await prisma.entries.findMany({
    include: {
      QuestionsEntries: true,
    },
  });

  const questions = await prisma.questions.findMany();

  return (
    <div className="flex items-center h-full justify-center min-h-screen">
      <div className="border-8 border-black max-w-6xl w-full rounded-2xl relative">
        <div className="bg-[#d3000b] flex items-center justify-center flex-col border-t-12 border-t-[#d04e55] p-4 py-8 md:pb-4 border-b-12 border-b-[#990008] rounded-2xl">
          <header className="flex flex-col items-center justify-start w-full">
            <p className="w-full text-4xl font-bold">Grid</p>

            <p className="text-base text-neutral-800 w-full mt-1">
              Relações personagem/pergunta.
            </p>
          </header>

          <div className="w-full mt-6">
            <Chart entries={entries} questions={questions} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;

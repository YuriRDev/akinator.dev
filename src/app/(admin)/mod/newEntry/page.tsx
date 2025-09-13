import { prisma } from "@/lib/prisma";
import React from "react";
import Form from "./form";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

async function Page() {
  const questions = await prisma.questions.findMany({
    select: {
      id: true,
      question: true,
    },
  });

  return (
    <div className="flex items-center h-full justify-center min-h-screen">
      <div className="border-8 border-black max-w-2xl w-full rounded-2xl relative">
        <div className="bg-[#d3000b] flex items-center justify-center flex-col border-t-12 border-t-[#d04e55] p-4 py-8 md:pb-4 border-b-12 border-b-[#990008] rounded-2xl">
          <header className="w-full flex items-center justify-between mb-6">
            <div className="flex flex-col items-center justify-start w-full">
              <p className="w-full text-4xl text-center font-bold">Adicionar Registro</p>
            </div>
          </header>

          <Form questions={questions} />
        </div>
      </div>
    </div>
  );
}

export default Page;

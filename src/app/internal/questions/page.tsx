import { prisma } from "@/lib/prisma";
import React from "react";
import Form from "./form";
import Delete from "./delete";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store"; 

async function Page() {
  const questions = await prisma.questions.findMany({});

  return (
    <div>
      <header>
        <h1 className="font-medium text-lg">
          Total de {questions.length} perguntas
        </h1>
        <Form />
      </header>
      <div className="flex flex-col gap-1">
        {questions.map(({ id, question }) => (
          <div key={id} className="border p-2">
            <div className="mb-1">
              <h2 className="text-xs">{id}</h2>
              <h2 className="font-semibold">{question}</h2>
            </div>
            <Delete id={id} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Page;

import { prisma } from "@/lib/prisma";
import React, { useState } from "react";
import Form from "./form";
export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store"; 
async function Page() {
  const questions = await prisma.questions.findMany({
    orderBy: {
      id: "asc",
    },
  });

  if (questions.length == 0) {
    return <p>Precisa adicionar pergunta antes...</p>;
  }

  return (
    <div>
      <h1>Adicionar novo usuario</h1>
      <Form questions={questions} />
    </div>
  );
}

export default Page;

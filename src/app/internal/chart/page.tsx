import React from "react";
import Chart from "./chart";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

async function Page() {
  const entries = await prisma.entries.findMany({
    include: {
      QuestionsEntries: true,
    },
  });

  const questions = await prisma.questions.findMany();

  return <Chart entries={entries} questions={questions} />;
}

export default Page;

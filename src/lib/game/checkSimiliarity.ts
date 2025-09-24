import { QuestionsEntries } from "@/generated/prisma";

// If the similiarity is above 70% consider it similar.
export const isSimilar = (
  questions: QuestionsEntries[],
  steps: { questionId: number; answer: string | null }[]
) => {
  const questionids = steps
    .filter(({ answer }) => answer == "yes" || answer == "no")
    .map(({ questionId }) => questionId);

  // A minimum number of questions to be able to check the similiarity.
  if (questionids.length < 4) return false;

  const uniqueQuestions = Array.from(
    new Map(questions.map((q) => [q.questionsId, q])).values()
  );

  const filtered = uniqueQuestions.filter((p) =>
    questionids.includes(p.questionsId)
  );

  const correctAnswer = filtered.filter((q) => {
    const step = steps.find((s) => s.questionId === q.questionsId);

    if (step?.answer == "yes") {
      return q.yes >= q.no;
    } else {
      return q.no >= q.yes;
    }
  });

  console.log({
    uniqueQuestions,
    filtered,
    correctAnswer,
    questionids,
    ratio: correctAnswer.length / questionids.length,
  });

  return correctAnswer.length / questionids.length >= 0.7;
};

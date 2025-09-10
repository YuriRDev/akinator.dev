import { prisma } from "../prisma";

export const initialQuestion = async () => {
  const questions = await prisma.questions.findMany({
    include: {
      QuestionsEntries: true,
    },
  });

  const gain = questions
    .map(({ question, id, QuestionsEntries }) => {
      const yes = QuestionsEntries.filter(({ yes, no }) => yes > no).length;
      const no = QuestionsEntries.filter(({ yes, no }) => no > yes).length;

      const gain = Math.abs(yes - no) / (yes + no);

      return { question, id, gain };
    })
    .sort((a, b) => a.gain - b.gain);

  return gain[0];
};

/**
 * Given previous steps, calculate the weight of each entry
 * @param steps Previous steps taken in the session
 * @returns Entries sorted by weight
 */
export const calculateWeight = async (
  steps: {
    questionId: number;
    answer: string;
  }[]
) => {
  const entries = (
    await prisma.entries.findMany({
      include: {
        QuestionsEntries: true,
      },
    })
  ).map((e) => ({ ...e, weight: 0 }));

  const weightedEntries = entries
    .map((e) => {
      // Since we do not have the previous grid
      // we need to recalculate all the weights.
      // (Honestly, that's not very efficient, but whatever)
      for (const step of steps) {
        if (step.answer) {
          const found = e.QuestionsEntries.find(
            ({ questionsId }) => questionsId == step.questionId
          );
          if (!found) continue;

          const total = found.yes + found.no;

          if (step.answer === "yes") e.weight += found.yes / total;
          if (step.answer === "no") e.weight += found.no / total;
        }
      }
      return { id: e.id, weight: e.weight, name: e.name };
    })
    .sort((a, b) => b.weight - a.weight);

  return weightedEntries;
};

/**
 * Get the follow-up question based on the user's answers
 * @param unsortedEntries Entries with their weights
 */
export const followUpQuestion = async (
  unsortedEntries: {
    id: string;
    weight: number;
  }[],
  previousQuestions: number[]
) => {
  const entries = unsortedEntries.sort((a, b) => b.weight - a.weight);

  // Relative Threshold to choose the next questions.
  // that sucks tbh.
  let current = entries[0].weight;
  let i = 0;
  for (const e of entries) {
    if (e.weight < current * 0.4) {
      console.log(`${e.weight} < ${current * 0.4}`);
      break;
    } else {
      console.log(`${e.weight} > ${current * 0.4}`);
      i++;
      current = e.weight;
    }
  }

  const topEntries = entries.slice(0, i).map((e) => e.id);
  console.log(`From ${entries.length} to ${topEntries.length} entries`);

  const questions = (
    await prisma.questions.findMany({
      include: {
        QuestionsEntries: true,
      },
      where: {
        id: {
          notIn: previousQuestions,
        },
      },
    })
  ).map((e) => {
    // Delete all the questionEntries that do not have any of the top entries
    return {
      ...e,
      QuestionsEntries: e.QuestionsEntries.filter(({ entriesId }) => {
        return topEntries.includes(entriesId);
      }),
    };
  });

  const gain = questions
    .map(({ question, id, QuestionsEntries }) => {
      const yes = QuestionsEntries.filter(({ yes, no }) => yes > no).length;
      const no = QuestionsEntries.filter(({ yes, no }) => no > yes).length;

      const gain = Math.abs(yes - no) / (yes + no);

      return { question, id, gain, yes, no, total: yes + no };
    })
    .sort((a, b) => a.gain - b.gain);

  return gain[0];
};

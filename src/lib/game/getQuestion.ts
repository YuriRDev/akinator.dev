import { prisma } from "../prisma";

// Notes:
// Previously, all the information gain were based on the questions that DO HAVE ANWERS.
// For instance "is male" has 14 questions, and a distribution of 50%. (7 yes, 7 no)
// but "is PL" has 30 questions and a distribuition of 40% (12 yes, 18 no).
// clearly the second question is better, but the first one has more information gain.

// How do we calculate that?....
// WEIGHTED INFORMATION GAIN!!!!
// We calculate the information gain and multiply by the number of "used" entries.

// thinking:
// a * b = c | A is the information gain, b is the ratio entries, c is the final weighted gain.
// b = 1 <-> all entries are used.
// a = 0.5 <-> maximum information gain.

// 0.5 * 1 = 0.5
// 0.6 * 20/30 = 0.4
// clearly the first one is better.

export const initialQuestion = async () => {
  const questions = await prisma.questions.findMany({
    include: {
      QuestionsEntries: true,
    },
  });

  const totalQuestions = questions.length;

  const gain = questions
    .map(({ question, id, QuestionsEntries }) => {
      const yes = QuestionsEntries.filter(({ yes, no }) => yes > no).length;
      const no = QuestionsEntries.filter(({ yes, no }) => no > yes).length;

      const totalAnswers = yes + no;

      const gain =
        (Math.abs(yes - no) / totalAnswers) * (totalAnswers / totalQuestions);

      return { question, id, gain };
    })
    .sort((a, b) => b.gain - a.gain);

  console.log(gain);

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

  // Relative Threshold to the first entry.
  // Tried dynamically based on "previous entries" but didn't work lol.
  let threshold = entries[0].weight;
  const topEntries = entries
    .filter((e) => e.weight >= threshold * 0.7)
    .map((e) => e.id);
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

  const totalQuestions = questions.length;

  const gain = questions
    .map(({ question, id, QuestionsEntries }) => {
      const yes = QuestionsEntries.filter(({ yes, no }) => yes > no).length;
      const no = QuestionsEntries.filter(({ yes, no }) => no > yes).length;
      const totalAnswers = yes + no;

      const gain =
        (Math.abs(yes - no) / (yes + no)) * (totalAnswers / totalQuestions);

      return { question, id, gain, yes, no, total: yes + no };
    })
    .filter(({ gain }) => !isNaN(gain))
    .sort((a, b) => a.gain - b.gain);

  console.log(gain);

  return gain[0];
};

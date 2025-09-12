"use client";
import React, { useState } from "react";
import StartGame from "./start";
import Question from "./question";
import Guess from "./guess";

export interface GridWeighted {
  weight: number;
  name: string;
  photo: string,
  description: string
}

export default function Game() {
  const [step, setStep] = useState<"start" | "question" | "guess">("start");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [question, setQuestion] = useState<string | null>(null);

  const [grid, setGrid] = useState<GridWeighted[]>([]);
  const [guesses, setGuesses] = useState<GridWeighted[]>([]);

  if (step === "start")
    return (
      <StartGame
        onStart={(id, question, g) => {
          setStep("question");
          setSessionId(id);
          setGrid(g);
          setQuestion(question);
        }}
      />
    );

  if (step == "question") {
    return (
      <Question
        grid={grid}
        sessionId={sessionId!}
        question={question!}
        onGuess={(g) => {
          setGuesses(g);
          setStep("guess");
        }}
        onAnswer={(e, g) => {
          setQuestion(e);
          setGrid(g);
        }}
      />
    );
  }

  if(step == "guess") {
    return (
      <Guess sessionId={sessionId!} guesses={guesses} />
    )
  }
}

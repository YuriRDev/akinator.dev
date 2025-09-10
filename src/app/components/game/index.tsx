"use client";
import React, { useState } from "react";
import StartGame from "./start";
import Question from "./question";
import GridWeight from "./gridWeigth";

export interface GridWeighted {
  weight: number;
  name: string;
}

export default function Game() {
  const [step, setStep] = useState<"start" | "question" | "guess">("start");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [question, setQuestion] = useState<string | null>(null);

  const [grid, setGrid] = useState<GridWeighted[]>([]);

  if (step === "start")
    return (
      <StartGame
        onStart={(id, question, g) => {
          setStep("question");
          setSessionId(id);
          setGrid(g);
          console.log(g);
          setQuestion(question);
        }}
      />
    );

  if (step == "question") {
    return (
      <>
        <Question
          sessionId={sessionId!}
          question={question!}
          onAnswer={(e, g) => {
            setQuestion(e);
            console.log(g);
            setGrid(g);
          }}
        />
        <GridWeight grid={grid} />
      </>
    );
  }
}

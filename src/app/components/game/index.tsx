"use client";
import React, { useState } from "react";
import StartGame from "./start";
import Question from "./question";

export default function Game() {
  const [step, setStep] = useState<"start" | "question" | "guess">("start");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [question, setQuestion] = useState<string | null>(null);

  if (step === "start")
    return (
      <StartGame
        onStart={(id, question) => {
          setStep("question");
          setSessionId(id);
          setQuestion(question);
        }}
      />
    );

  if (step == "question") {
    return (
      <Question
        sessionId={sessionId!}
        question={question!}
        onAnswer={setQuestion}
      />
    );
  }
}

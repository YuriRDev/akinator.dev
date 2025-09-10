"use client";

import { Button } from "@/components/ui/button";
import axios from "axios";
import React from "react";
import { GridWeighted } from ".";

function Question({
  sessionId,
  question,
  onAnswer,
}: {
  sessionId: string;
  question: string;
  onAnswer: (question: string, grid: GridWeighted[]) => void;
}) {
  const handleAnswer = async (answer: string) => {
    await axios
      .post("/api/game/answer", {
        sessionId,
        answer,
      })
      .then((data) => {
        onAnswer(data.data.question, data.data.grid);
      })
      .catch(() => {
        alert("Erro durante o envio da resposta, olha o console");
      });
  };

  return (
    <div>
      <h1>
        Question <span className="text-xs">{sessionId}</span>
      </h1>
      <p>{question}</p>
      <div className="flex gap-2 mt-3">
        <Button onClick={() => handleAnswer("yes")}>Sim</Button>
        <Button onClick={() => handleAnswer("idk")}>Não sei</Button>
        <Button onClick={() => handleAnswer("no")}>Não</Button>
      </div>
    </div>
  );
}

export default Question;

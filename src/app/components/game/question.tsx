"use client";

import { Button } from "@/components/ui/button";
import axios from "axios";
import React, { useState } from "react";
import { GridWeighted } from ".";
import Image from "next/image";

function Question({
  sessionId,
  question,
  onAnswer,
  grid,
  onGuess,
}: {
  sessionId: string;
  question: string;
  grid: GridWeighted[];
  onAnswer: (question: string, grid: GridWeighted[]) => void;
  onGuess: (guesses: GridWeighted[]) => void;
}) {
  const [loading, setLoading] = useState(false);

  const [showGrid, setShowGrid] = useState(false);

  const handleAnswer = async (answer: string) => {
    setLoading(true);
    await axios
      .post("/api/game/answer", {
        sessionId,
        answer,
      })
      .then((data) => {
        if (data.data.guesses) {
          onGuess(data.data.guesses);
        }
        onAnswer(data.data.question, data.data.grid);
      })
      .catch(() => {
        alert("Erro durante o envio da resposta, olha o console");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="border-8 border-black max-w-2xl w-full rounded-2xl relative">
      <Image
        className="h-48 w-36 absolute -top-25 -left-15 object-fill"
        src="/pixel/akinator.png"
        alt="Logo"
        width={200}
        height={200}
      />

      <div className="bg-[#D3009B] border-t-12 border-t-[#F866E9] p-4 py-8 md:py-16 pb-8 border-b-12 border-b-[#80015B] rounded-2xl">
        <p className="text-center text-2xl font-semibold text-black">
          {question}
        </p>

        <div className="flex w-full gap-4 items-center mt-8 justify-center">
          <div
            onClick={() => handleAnswer("yes")}
            className={`bg-[#2e2e2e] text-white w-full max-w-64 text-center text-xl font-semibold py-2 cursor-pointer ${
              loading ? "bg-[#545454]" : "hover:scale-105"
            } transition-all`}
            style={{
              boxShadow:
                "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
            }}
          >
            Sim
          </div>
          <div
            onClick={() => handleAnswer("idk")}
            className={`bg-[#2e2e2e] text-white text-xl w-full max-w-64 text-center font-semibold py-2 cursor-pointer ${
              loading ? "bg-[#545454]" : "hover:scale-105"
            } transition-all`}
            style={{
              boxShadow:
                "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
            }}
          >
            Não Sei
          </div>
          <div
            onClick={() => handleAnswer("no")}
            className={`bg-[#2e2e2e] text-white text-xl w-full max-w-64 text-center font-semibold py-2 cursor-pointer ${
              loading ? "bg-[#545454]" : "hover:scale-105"
            } transition-all`}
            style={{
              boxShadow:
                "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
            }}
          >
            Não
          </div>
        </div>

        <div className="mt-12">
          <p
            onClick={() => setShowGrid((p) => !p)}
            className="font-semibold underline cursor-pointer"
          >
            {showGrid ? "Esconder Candidatos" : "Mostrar Candidatos"}
          </p>
          {showGrid && (
            <div className="grid grid-cols-3 gap-4">
              {grid.slice(0, 3).map(({ name, weight }) => (
                <div className="bg-black/10 rounded-lg p-2" key={name}>
                  <p className="font-semibold">{name}</p>
                  <p className="text-sm">{weight.toFixed(3)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Question;

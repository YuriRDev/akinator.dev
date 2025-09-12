"use client";

import Image from "next/image";
import React, { useState } from "react";
import { GridWeighted } from ".";
import axios from "axios";

function Guess({
  guesses,
  sessionId,
}: {
  sessionId: string;
  guesses: GridWeighted[];
}) {
  const [current, setCurrent] = useState<0 | 1>(0);

  const [newGuess, setNewGuess] = useState(false);
  const [guess, setGuess] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (loading) return;
    setLoading(true);
    const payload = newGuess ? { answer: guess } : { index: current };

    await axios
      .post("/api/game/guess", {
        sessionId,
        ...payload,
      })
      .then(() => {
        location.href = "/";
      })
      .catch((err) => {
        alert("Erro ao enviar resposta.");
        console.log("Errr: " + err);
      });
  };

  if (!newGuess)
    return (
      <div className="border-8 border-black max-w-xl w-full rounded-2xl relative">
        <Image
          className="h-48 w-36 absolute -top-25 -left-15 object-fill"
          src="/pixel/akinator.png"
          alt="Logo"
          width={200}
          height={200}
        />

        <div className="bg-[#D3009B] border-t-12 border-t-[#F866E9] p-4 py-8 pb-8 border-b-12 border-b-[#80015B] rounded-2xl flex flex-col items-center">
          <p className="text-center text-lg text-black">
            Você está pensando em
          </p>

          <p className="text-center text-2xl mt-4 font-semibold text-black">
            {guesses[current].name}
          </p>
          <img src={guesses[current].photo} className="size-48 bg-[#80015B] object-contain p-4 rounded-sm mt-2" />
          <p className="text-center text-lg text-black">
            {guesses[current].description}
          </p>

          <div className="flex w-full gap-4 items-center mt-8 justify-center">
            <div
              onClick={handleSubmit}
              className={`bg-[#2e2e2e] text-white text-xl font-semibold w-full text-center py-2 cursor-pointer ${
                loading ? "bg-[#545454]" : "hover:scale-105"
              } transition-all`}
              style={{
                boxShadow:
                  "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
              }}
            >
              Acertou!
            </div>
            <div
              onClick={() => {
                if (current >= 1) setNewGuess(true);
                else setCurrent(1);
              }}
              className={`bg-[#2e2e2e] text-white text-xl font-semibold w-full text-center py-2 cursor-pointer ${
                loading ? "bg-[#545454]" : "hover:scale-105"
              } transition-all`}
              style={{
                boxShadow:
                  "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
              }}
            >
              Errou
            </div>
          </div>
        </div>
      </div>
    );

  return (
    <div className="border-8 border-black max-w-xl w-full rounded-2xl relative">
      <Image
        className="h-48 w-36 absolute -top-25 -left-15 object-fill"
        src="/pixel/akinator.png"
        alt="Logo"
        width={200}
        height={200}
      />

      <div className="bg-[#D3009B] border-t-12 border-t-[#F866E9] p-4 py-8 md:py-16 pb-8 border-b-12 border-b-[#80015B] rounded-2xl flex flex-col items-center">
        <p className="text-center text-2xl font-semibold text-black">
          Não consegui adivinhar {`:[`}
        </p>
        <p className="text-center text-lg text-black">
          Em que/quem você estava pensando?
        </p>

        <input
          className="bg-white w-full max-w-64 outline-none mt-4 py-1 px-3"
          style={{
            boxShadow:
              "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
          }}
          type="text"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          placeholder="Digite o nome"
        />

        <div className="flex w-full gap-4 items-center mt-4 justify-center">
          <div
            onClick={handleSubmit}
            className={`bg-[#2e2e2e] text-white text-xl font-semibold w-full max-w-64 text-center py-2 cursor-pointer ${
              loading ? "bg-[#545454]" : "hover:scale-105"
            } transition-all`}
            style={{
              boxShadow:
                "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
            }}
          >
            Enviar
          </div>
        </div>
      </div>
    </div>
  );
}

export default Guess;

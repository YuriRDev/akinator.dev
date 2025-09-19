"use client";
import { Card } from "@/components/ui/card";
import axios from "axios";
import React, { useState } from "react";

interface FormProps {
  entries: {
    id: string;
    name: string;
  }[];
}
function Form({ entries }: FormProps) {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const [respostas, setRespostas] = useState<
    { id: string; answer: boolean | "undef" }[]
  >([]);
  const [atual, setAtual] = useState(0);

  const handleAnswer = async (answer: boolean | "undef") => {
    setRespostas((e) => [...e, { id: entries[atual].id, answer }]);

    if (atual == entries.length - 1) {
      if (loading) return;
      setLoading(true);
      await axios
        .post("/api/mod/question", {
          question,
          answers: [...respostas, { id: entries[atual].id, answer }],
        })
        .then(() => {
          alert("Salvo com sucesso");
          setQuestion("");
          setRespostas([]);
          setAtual(0);
        })
        .catch(() => {
          alert("Erro ao salvar");
        })
        .finally(() => setLoading(false));
    } else {
      setAtual(atual + 1);
    }
  };

  return (
    <div className="mt-4">
      <div className="flex flex-row gap-4">
        <input
          className="bg-white w-full max-w-72 outline-none text-lg py-1 px-3"
          style={{
            boxShadow:
              "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
          }}
          type="text"
          placeholder="Nome"
          value={question}
          onChange={(e) => {
            setQuestion(e.target.value);
          }}
        />
      </div>

      <Card className="mt-4 flex  flex-col items-center p-2 rounded-md border-4 text-white border-black bg-black/30">
        <p className="font-sans">
          {atual + 1}/{entries.length}
        </p>
        <h1 className="text-lg font-sans font-bold text-center mb-4">
          {entries[atual].name}
        </h1>

        <div className="grid grid-cols-3 gap-4 w-full">
          <div
            onClick={() => handleAnswer(true)}
            className={`bg-[#2e2e2e] text-white mt-2 py-2 text-center text-base font-semibold flex items-center justify-center hover:scale-105 cursor-pointer transition-all `}
            style={{
              boxShadow:
                "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
            }}
          >
            <p>Sim</p>
          </div>
          <div
            onClick={() => handleAnswer(false)}
            className={`bg-[#2e2e2e] text-white mt-2 py-2 text-center text-base font-semibold flex items-center justify-center hover:scale-105 cursor-pointer transition-all `}
            style={{
              boxShadow:
                "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
            }}
          >
            <p>Não</p>
          </div>
          <div
            onClick={() => handleAnswer("undef")}
            className={`bg-[#2e2e2e] text-white mt-2 py-2 text-center text-base font-semibold flex items-center justify-center hover:scale-105 cursor-pointer transition-all `}
            style={{
              boxShadow:
                "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
            }}
          >
            <p>Não Aplica</p>
          </div>
        </div>

        {atual > 0 && (
          <div
            onClick={() => {
              setAtual(atual - 1);
              setRespostas(respostas.slice(0, -1));
            }}
            className={`bg-[#2e2e2e] text-white mt-2 px-8 py-2 text-center text-base font-semibold flex items-center justify-center hover:scale-105 cursor-pointer transition-all `}
            style={{
              boxShadow:
                "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
            }}
          >
            <p>Voltar</p>
          </div>
        )}
      </Card>
    </div>
  );
}

export default Form;

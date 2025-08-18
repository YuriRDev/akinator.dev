"use client";
import axios from "axios";
import React, { useState } from "react";

interface FormProps {
  questions: {
    id: number;
    question: string;
  }[];
}
function Form({ questions }: FormProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const [respostas, setRespostas] = useState<
    {
      question: { id: number; question: string };
      answer: boolean;
    }[]
  >([]);
  const [atual, setAtual] = useState(0);

  const handleAnswer = async (answer: boolean) => {
    setRespostas([...respostas, { question: questions[atual], answer }]);

    if (atual == questions.length - 1) {
      // FIM!!
      await axios
        .post("/api/entry", {
          name,
          description,
          respostas,
        })
        .then(() => {
          alert("Salvo com sucesso");
        })
        .catch(() => {
          alert("Erro ao salvar");
        });
    } else {
      setAtual(atual + 1);
    }
  };

  return (
    <div className="mt-4">
      <div className="flex flex-col gap-2">
        <input
          className="bg-neutral-700 p-2 w-full rounded-lg"
          type="text"
          placeholder="Nome da pessoa"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="bg-neutral-700 p-2 w-full rounded-lg"
          type="text"
          placeholder="Descrição"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="mt-4 bg-neutral-800 rounded-lg flex flex-col items-center p-2">
        <p>
          {atual + 1}/{questions.length}
        </p>
        <h1 className="text-lg font-bold text-center mb-4">
          {questions[atual].question}
        </h1>

        <div className="grid grid-cols-2 gap-4 w-full">
          <div
            className="bg-red-600 rounded-lg text-center py-2 font-bold mt-1"
            onClick={() => handleAnswer(false)}
          >
            NÃO
          </div>
          <div
            className="bg-emerald-600 rounded-lg text-center py-2 font-bold mt-1"
            onClick={() => handleAnswer(true)}
          >
            SIM
          </div>
        </div>
      </div>
    </div>
  );
}

export default Form;

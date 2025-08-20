"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";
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
          respostas: [...respostas, { question: questions[atual], answer }],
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
        <Label>Nome da pessoa</Label>
        <Input
          type="text"
          placeholder="Nome da pessoa"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Label>Descrição</Label>
        <Input
          type="text"
          placeholder="Descrição"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <Card className="mt-4 flex flex-col items-center p-2">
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

        {atual > 0 && (
          <Button
            onClick={() => {
              setAtual(atual - 1);
              setRespostas(respostas.slice(0, -1));
            }}
          >
            Voltar
          </Button>
        )}
      </Card>
    </div>
  );
}

export default Form;

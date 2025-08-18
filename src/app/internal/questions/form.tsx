"use client";
import axios from "axios";
import React, { useState } from "react";

function Form() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    await axios
      .post("/api/question", { question })
      .then(() => {
        alert("Pergunta adicionada com sucesso!");
        setLoading(false);
      })
      .catch(() => {
        alert("Erro ao adicionar pergunta.");
        setLoading(false);
      });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
      }}
    >
      <input
        className="bg-neutral-800 p-2 rounded-lg"
        type="text"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Digite sua pergunta"
      />
      <button
        type="submit"
        className="bg-cyan-600 p-2 rounded-lg ml-1"
        disabled={loading}
      >
        {loading ? "Carregando..." : "Adicionar"}
      </button>
    </form>
  );
}

export default Form;

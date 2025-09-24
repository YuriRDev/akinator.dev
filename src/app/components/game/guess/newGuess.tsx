import axios from "axios";
import React, { useState } from "react";

function NewGuess({
  sessionId,
  setFinds,
}: {
  sessionId: string;
  setFinds: (e: any) => void;
}) {
  const [guess, setGuess] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const handleSubmit = async () => {
    if (loading) return;
    setLoading(true);

    await axios
      .post("/api/entries", {
        name: guess,
      })
      .then(async (data) => {
        if (data.data.length == 0) {
          await axios
            .post("/api/game/answer", {
              sessionId,
              answer: guess,
            })
            .then(() => {
              location.href = "/";
            })
            .catch((err) => {
              setErr(err.response.data.error);
            });
          return;
        }
        setFinds(data.data);
      })
      .catch((err) => {
        alert("Erro ao enviar resposta.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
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
      {err && <p className="text-red-300 mt-4">{err}</p>}
    </div>
  );
}

export default NewGuess;

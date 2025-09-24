import React, { useState } from "react";
import { GridWeighted } from "..";
import axios from "axios";

function List({
  guesses,
  sessionId,
  handleNewGuess,
}: {
  sessionId: string;
  guesses: GridWeighted[];
  handleNewGuess: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [current, setCurrent] = useState<0 | 1>(0);
  const [err, setErr] = useState("");

  const handleSubmit = async () => {
    if (loading) return;
    setLoading(true);
    await axios
      .post("/api/game/guess", {
        sessionId,
        index: current,
      })
      .then(() => {
        location.href = "/";
      })
      .catch((err) => setErr(err.response.data.error))
      .finally(() => setLoading(false));
  };

  return (
    <div className="bg-[#D3009B] border-t-12 border-t-[#F866E9] p-4 py-8 pb-8 border-b-12 border-b-[#80015B] rounded-2xl flex flex-col items-center">
      <p className="text-center text-lg text-black">Você está pensando em</p>

      <p className="text-center text-2xl mt-4 font-semibold text-black">
        {guesses[current].name}
      </p>
      <img
        src={guesses[current].photo}
        className="size-48 bg-[#80015B] object-contain p-4 rounded-sm mt-2"
      />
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
            if (current >= 1) handleNewGuess();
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
      {err && <p className="text-red-300 mt-4">{err}</p>}
    </div>
  );
}

export default List;

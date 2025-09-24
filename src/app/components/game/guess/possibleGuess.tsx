import axios from "axios";
import React, { useState } from "react";

function PossibleGuess({
  finds,
  sessionId,
}: {
  sessionId: string;
  finds: { id: string; name: string; description: string }[];
}) {
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const handleNewEntry = async () => {
    if (loading) return;
    setLoading(true);
  };

  const handleSelection = async (id: string) => {
    if (loading) return;
    setLoading(true);
    await axios
      .post("/api/game/guess", {
        sessionId,
        id,
      })
      .then(() => {
        location.href = "/";
      })
      .catch((err) => {
        setErr(err.response.data.error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="bg-[#D3009B] border-t-12 border-t-[#F866E9] p-4 py-8 md:py-16 pb-8 border-b-12 border-b-[#80015B] rounded-2xl flex flex-col items-center">
      <p className="text-center text-2xl font-semibold text-black">
        Em quem você tava pensando?
      </p>
      <p className="text-center text-lg text-black">
        Essa pessoa aparece nessa lista?
      </p>

      <div
        className={`bg-white text-dark text-xl flex flex-col gap-0.5 font-semibold w-full max-w-80 text-center mt-4`}
        style={{
          boxShadow:
            "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
        }}
      >
        {finds.map(({ id, description, name }) => (
          <div
            onClick={() => handleSelection(id)}
            key={id}
            className="bg-neutral-100 rounded-md cursor-pointer hover:scale-105 transition-all p-1 text-base flex items-start flex-col justify-start"
          >
            <p className="text-lg">{name}</p>
            <p className="text-xs">{description}</p>
          </div>
        ))}
      </div>
      <div
        onClick={handleNewEntry}
        className={`bg-[#2e2e2e] mt-6 text-white text-lg font-semibold w-full max-w-80 text-center py-2 cursor-pointer ${
          loading ? "bg-[#545454]" : "hover:scale-105"
        } transition-all`}
        style={{
          boxShadow:
            "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
        }}
      >
        A pessoa não está nessa lista
      </div>
      {err && <p className="text-red-300 mt-4">{err}</p>}
    </div>
  );
}

export default PossibleGuess;

"use client";

import axios from "axios";
import { GridWeighted } from ".";
import Image from "next/image";
import { useState } from "react";
import { GitHubIcon, TwitterIcon, YoutubeIcon } from "@/lib/icons";

function StartGame({
  onStart,
}: {
  onStart: (session: string, question: string, grid: GridWeighted[]) => void;
}) {
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(false);

  const handleStart = async () => {
    setLoading(true);
    setErr(false);
    await axios
      .post("/api/game/start")
      .then((data) => {
        onStart(data.data.sessionId, data.data.question, data.data.grid);
      })
      .catch(() => {
        setErr(true);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <>
      <div className="absolute top-12 left-0 right-0 bottom-0 bg-[url('/clouds.png')] bg-repeat-x opacity-90" />

      <div className="border-8 border-black max-w-3xl w-full rounded-2xl relative">
        <div className="bg-[#D3009B] border-t-12 border-t-[#F866E9] p-4 py-8 md:py-12 md:pb-4 border-b-12 border-b-[#80015B] rounded-2xl">
          <p className="w-full text-center text-5xl md:text-7xl font-bold">
            AKINATOR DEV
          </p>

          <p className="text-center text-base md:text-lg text-neutral-800 mt-1">
            Pense em algo/alguem relacionado a Bolha Dev e vou tentar adivinhar
          </p>

          <div className="flex w-full items-center mt-8 justify-center flex-col">
            <div
              onClick={handleStart}
              className={`bg-[#2e2e2e] text-white text-xl font-semibold px-18 py-2 cursor-pointer ${
                loading ? "bg-[#545454]" : "hover:scale-105"
              } transition-all`}
              style={{
                boxShadow:
                  "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
              }}
            >
              JOGAR
            </div>
            {err && (
              <p className="mt-2 text-red-300 font-semibold">
                Erro ao iniciar o jogo...
              </p>
            )}
          </div>

          <div className="flex items-center justify-center w-full gap-3 mt-6">
            <a href="https://github.com/YuriRDev/akinator.dev" target="_blank" className="hover:scale-110 transition-all">
              <GitHubIcon className="size-7" />
            </a>
            <a href="https://www.youtube.com/@YuriRDev" target="_blank" className="hover:scale-110 transition-all">
              <YoutubeIcon className="size-8 text-black" />
            </a>
            <a href="https://www.twitter.com/YuriRDev" target="_blank" className="hover:scale-110 transition-all">
              <TwitterIcon className="size-7 text-black" />
            </a>
          </div>

          <Image
            className="h-48 w-36 absolute -top-25 -left-15 object-fill"
            src="/pixel/akinator.png"
            alt="Logo"
            width={200}
            height={200}
          />

          <Image
            className="h-30 w-22 absolute -bottom-10 -right-10 object-fill"
            src="/pixel/turing.png"
            alt="Logo"
            width={200}
            height={200}
          />

          <Image
            className="h-27 w-27 absolute -top-15 -right-8 object-fill"
            src="/pixel/dev.png"
            alt="Logo"
            width={200}
            height={200}
          />

          <Image
            className="h-30 w-28 absolute -bottom-15 -left-13 object-fill"
            src="/pixel/deyvin.png"
            alt="Logo"
            width={200}
            height={200}
          />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full">
        <div>
          <div className="bg-[url('/footer.png')] bg-repeat-x opacity-90 w-full h-24" />
        </div>
      </div>
    </>
  );
}

export default StartGame;

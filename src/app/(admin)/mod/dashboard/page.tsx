import Link from "next/link";
import React from "react";

const pages = [
  {
    href: "/mod/sessions",
    name: "Sessões",
  },
  {
    href: "/mod/grid",
    name: "Grid",
  },
  {
    href: "/mod/entries",
    name: "Personagens",
  },
  {
    href: "/mod/newEntry",
    name: "Novo Personagem",
  },
  {
    href: "/mod/questions",
    name: "Perguntas",
  },
  {
    href: "/mod/newQuestion",
    name: "Nova Pergunta",
  },
];

function Page() {
  return (
    <div className="flex items-center h-full justify-center min-h-screen">
      <div className="border-8 border-black max-w-xl w-full rounded-2xl relative">
        <div className="bg-[#d3000b] flex items-center justify-center flex-col border-t-12 border-t-[#d04e55] p-4 py-4 border-b-12 border-b-[#990008] rounded-2xl">
          <p className="w-full text-center text-4xl font-bold">Moderação</p>

          <div className="grid grid-cols-2 gap-4 w-full mt-4">
            {pages.map(({ href, name }) => (
              <Link
                key={href}
                href={href}
                className={`bg-[#2e2e2e] text-white text-center text-lg px-4 font-semibold py-1.5 hover:scale-105 hover:opacity-85 cursor-pointer transition-all `}
                style={{
                  boxShadow:
                    "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
                }}
              >
                {name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;

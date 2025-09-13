import React from "react";
import Login from "./components/login";

function Page() {
  return (
    <div className="flex items-center h-full justify-center min-h-screen">
      <div className="border-8 border-black max-w-xl w-full rounded-2xl relative">
        <div className="bg-[#d3000b] flex items-center justify-center flex-col border-t-12 border-t-[#d04e55] p-4 py-8 md:pb-4 border-b-12 border-b-[#990008] rounded-2xl">
          <p className="w-full text-center text-5xl font-bold">Moderação</p>

          <p className="text-center text-base text-neutral-800 mt-1 mb-6">
            Entre em sua conta com usuário/senha.
          </p>

          <div className="w-full max-w-64">
            <Login />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;

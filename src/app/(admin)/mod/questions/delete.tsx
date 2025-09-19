"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import React from "react";

function Delete({ id }: { id: number }) {
  const router = useRouter();

  const [loading, setLoading] = React.useState(false);

  const handleDelete = async () => {
    if (loading) return;
    if (!confirm("Essa ação não pode ser desfeita")) return;

    setLoading(true);
    await axios
      .delete(`/api/mod/question/${id}`)
      .then(() => {
        alert("Deletado com sucesso");
        router.refresh();
      })
      .catch(() => {
        alert("Erro ao deletar");
      })
      .finally(() => setLoading(false));
  };
  return (
    <div
      onClick={handleDelete}
      className={`bg-[#2e2e2e] text-white mt-2 text-center text-sm px-2 font-semibold py-0 ${
        loading
          ? "bg-[#545454]"
          : "hover:scale-105 hover:opacity-85 cursor-pointer"
      } transition-all `}
      style={{
        boxShadow:
          "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
      }}
    >
      Deletar
    </div>
  );
}
export default Delete;

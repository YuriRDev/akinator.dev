"use client";

import axios from "axios";
import React from "react";

function Delete({ id }: { id: string }) {
  const handleDelete = async () => {
    await axios
      .delete(`/api/entry/${id}`)
      .then(() => {
        alert("Deletado com sucesso");
      })
      .catch(() => {
        alert("Erro ao deletar");
      });
  };

  return (
    <div className="flex">
      <div
        className="text-white bg-red-600 rounded-md px-2 py-0.5 cursor-pointer"
        onClick={handleDelete}
      >
        Deletar
      </div>
    </div>
  );
}

export default Delete;

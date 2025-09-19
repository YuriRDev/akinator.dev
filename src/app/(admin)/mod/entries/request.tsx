"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

function Request({ id, name = "lorem" }: { id: string; name: string | null }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (loading) return;
    setLoading(true);
    await axios
      .delete(`/api/mod/session/${id}`)
      .then(() => {
        router.refresh();
      })
      .catch((err) => {
        console.log(err.response.data.error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div
      onClick={handleDelete}
      key={id}
      className={`border-[#990008] border-3 ${
        loading ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      } hover:opacity-80 hover:scale-105 transition-all bg-black/15 rounded-sm p-2 text-base flex w-full flex-col items-start`}
    >
      <p className="text-sm">{name}</p>
    </div>
  );
}

export default Request;

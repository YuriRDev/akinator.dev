"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import React from "react";

function DeleteOld() {
  const router = useRouter();

  const [loading, setLoading] = React.useState(false);

  const handleClear = async () => {
    if (loading) return;
    await axios.get("/api/mod/session/clear").then(() => {
      router.refresh();
    }).catch((err) => {
      alert(err.response.data.error)
    }).finally(() => {
      setLoading(true);
    })
  };
  
  return (
    <div
      onClick={handleClear}
      className={`bg-[#2e2e2e] text-white text-center text-base px-4 font-semibold py-1 ${
        loading ? "bg-[#545454]" : "hover:scale-105 hover:opacity-85 cursor-pointer"
      } transition-all `}
      style={{
        boxShadow:
          "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
      }}
    >
      Limpar
    </div>
  );
}
export default DeleteOld;

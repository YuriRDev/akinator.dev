"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

function Login() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (loading) return;
    setLoading(true);
    setErr("");

    await axios
      .post("/api/mod/login", { username, password })
      .then(() => {
        router.push("/mod/dashboard");
      })
      .catch((err) => {
        setErr(err.response.data.error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="w-full gap-4 flex flex-col">
      <input
        className="bg-white w-full max-w-64 outline-none py-1 text-lg px-3"
        style={{
          boxShadow:
            "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
        }}
        type="text"
        placeholder="Nome de Usuário"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        className="bg-white w-full max-w-64 outline-none text-lg py-1 px-3"
        style={{
          boxShadow:
            "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
        }}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        type="password"
        placeholder="Senha"
      />

      <div
        onClick={handleLogin}
        className={`bg-[#2e2e2e] text-white text-center text-xl font-semibold py-2 cursor-pointer ${
          loading ? "bg-[#545454]" : "hover:scale-105"
        } transition-all`}
        style={{
          boxShadow:
            "0px 5px black, 0px -5px black, 5px 0px black, -5px 0px black, 0px 10px #00000038, 5px 5px #00000038, -5px 5px #00000038, inset 0px 5px #ffffff1f, inset 0px -5px #00000030",
        }}
      >
        Iniciar Sessão
      </div>

      <p className="text-white text-center">{err}</p>
    </div>
  );
}

export default Login;

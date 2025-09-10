"use client";

import { Button } from "@/components/ui/button";
import axios from "axios";

function StartGame({
  onStart,
}: {
  onStart: (session: string, question: string) => void;
}) {
  const handleStart = async () => {
    await axios
      .post("/api/game/start")
      .then((data) => {
        onStart(data.data.sessionId, data.data.question);
      })
      .catch((err) => {
        alert("error ao iniciar o jogo, olha o console");
        console.log(err.response.data.error);
      });
  };

  return <Button onClick={handleStart}>Iniciar Jogo</Button>;
}

export default StartGame;

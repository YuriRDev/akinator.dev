"use client";

import Image from "next/image";
import React, { useState } from "react";
import { GridWeighted } from "..";
import List from "./list";
import NewGuess from "./newGuess";
import PossibleGuess from "./possibleGuess";

function Guess({
  guesses,
  sessionId,
}: {
  sessionId: string;
  guesses: GridWeighted[];
}) {
  const [newGuess, setNewGuess] = useState(false);
  const [finds, setFinds] = useState<
    { id: string; name: string; description: string }[]
  >([]);

  if (!newGuess)
    return (
      <div className="border-8 border-black max-w-xl w-full rounded-2xl relative">
        <Image
          className="h-48 w-36 absolute -top-25 -left-15 object-fill"
          src="/pixel/akinator.png"
          alt="Logo"
          width={200}
          height={200}
        />

        <List
          sessionId={sessionId}
          guesses={guesses}
          handleNewGuess={() => {
            setNewGuess(true);
          }}
        />
      </div>
    );

  if (finds.length > 0)
    return (
      <div className="border-8 border-black max-w-xl w-full rounded-2xl relative">
        <Image
          className="h-48 w-36 absolute -top-25 -left-15 object-fill"
          src="/pixel/akinator.png"
          alt="Logo"
          width={200}
          height={200}
        />

        <PossibleGuess sessionId={sessionId} finds={finds} />
      </div>
    );

  return (
    <div className="border-8 border-black max-w-xl w-full rounded-2xl relative">
      <Image
        className="h-48 w-36 absolute -top-25 -left-15 object-fill"
        src="/pixel/akinator.png"
        alt="Logo"
        width={200}
        height={200}
      />
      <NewGuess sessionId={sessionId} setFinds={setFinds} />
    </div>
  );
}

export default Guess;

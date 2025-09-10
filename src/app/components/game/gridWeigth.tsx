import React from "react";
import { GridWeighted } from ".";

function GridWeight({ grid }: { grid: GridWeighted[] }) {
  if (grid.length === 0) return <></>;
  return (
    <div>
      <h2>Possibilidades</h2>
      <div className="grid grid-cols-4 gap-2">
        {grid.map(({ name, weight }) => (
          <div key={name} className="border p-2 rounded">
            <p className="font-bold">{name}</p>
            <p>Peso: {weight.toFixed(2)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GridWeight;

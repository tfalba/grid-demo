import { useState } from "react";
import { getLinePoints, type Point } from "./tools";

type Grid = boolean[][];

function createGrid(rows: number, cols: number): Grid {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => false),
  );
}

const COLS = 160;
const ROWS = 100;

export default function App() {
  const [grid, setGrid] = useState(() => createGrid(ROWS, COLS));
  const [pendingPoint, setPendingPoint] = useState<Point | null>(null);

  function handleCellClick(row: number, col: number) {
    if (!pendingPoint) {
      setPendingPoint([row, col]);
      return;
    }

    const [r1, c1] = pendingPoint;
    const points = getLinePoints(r1, c1, row, col);

    setGrid((prev) => {
      const next = prev.map((r) => [...r]);
      for (const [r, c] of points) {
        next[r][c] = true;
      }

      return next;
    });

    setPendingPoint(null);
  }

  function clearGrid() {
    setGrid(createGrid(ROWS, COLS));
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        onClick={clearGrid}
        className="px-4 py-2 rounded bg-neutral-600 text-white hover:bg-neutral-500"
      >
        Clear
      </button>

      <div
        className="grid border border-neutral-400"
        style={{
          gridTemplateColumns: `repeat(${COLS}, 1fr)`,
          width: "min(96vw, 1200px)",
          aspectRatio: "8 / 5",
        }}
      >
        {grid.map((row, r) =>
          row.map((isOn, c) => {
            const isPending =
              pendingPoint?.[0] === r && pendingPoint?.[1] === c;

            return (
              <button
                key={`${r}-${c}`}
                type="button"
                onClick={() => handleCellClick(r, c)}
                className={`aspect-square border border-white/10 ${
                  isPending ? "bg-gray" : isOn ? "bg-blue-500" : "bg-black"
                }`}
              />
            );
          }),
        )}
      </div>
    </div>
  );
}

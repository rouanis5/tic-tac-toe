import { useState } from "react";
import { useStore } from "./store";

export default function App() {
  const { size, board, reset, place, winner, turn } = useStore();
  const [hoveredCell, setHoveredCell] = useState<{
    r: number;
    c: number;
  } | null>(null);

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center gap-6 font-mono">
      {/* Title */}
      <h1 className="text-4xl font-black tracking-widest text-purple-400 uppercase">
        Tic Tac Toe
      </h1>

      {/* Winner / Turn status */}
      <div className="text-sm tracking-widest text-yellow-400 h-6">
        {winner
          ? winner && `🏆 PLAYER ${winner.toUpperCase()} WINS`
          : `TURN: ${turn.toUpperCase()}`}
      </div>

      {/* Board */}
      <div
        className="grid border border-purple-800"
        style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
      >
        {board.map((row, r) =>
          row.map((cell, c) => {
            const empty = !cell;
            const hovered = hoveredCell?.r === r && hoveredCell?.c === c;
            const showGhost = empty && hovered && !winner;

            return (
              <button
                key={`${r}-${c}`}
                onClick={() => place(r, c)}
                onMouseEnter={() =>
                  empty && !winner && setHoveredCell({ r, c })
                }
                onMouseLeave={() => setHoveredCell(null)}
                className={[
                  "w-16 h-16 border border-purple-800 flex items-center justify-center text-2xl font-black transition-colors duration-100",
                  empty && !winner
                    ? "cursor-pointer hover:bg-purple-950"
                    : "cursor-default",
                ].join(" ")}
              >
                {cell === "x" && <span className="text-purple-400">X</span>}
                {cell === "o" && <span className="text-yellow-400">O</span>}
                {showGhost && (
                  <span
                    className={`opacity-25 ${turn === "x" ? "text-purple-400" : "text-yellow-400"}`}
                  >
                    {turn.toUpperCase()}
                  </span>
                )}
              </button>
            );
          }),
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3 text-sm">
        <button
          onClick={() => reset(Math.max(size - 1, 3))}
          className="w-8 h-8 border border-purple-700 text-purple-400 hover:bg-purple-900 transition-colors"
        >
          −
        </button>
        <span className="text-purple-300 w-12 text-center">
          {size} × {size}
        </span>
        <button
          onClick={() => reset(Math.min(size + 1, 10))}
          className="w-8 h-8 border border-purple-700 text-purple-400 hover:bg-purple-900 transition-colors"
        >
          +
        </button>
        <button
          onClick={() => reset(size)}
          className="px-4 h-8 border border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-gray-950 transition-colors font-bold tracking-widest"
        >
          RESET
        </button>
      </div>

      {/* Legend */}
      <div className="flex gap-6 text-xs tracking-widest">
        <span
          className={`transition-opacity ${!winner && turn === "x" ? "opacity-100 text-purple-400" : "opacity-30 text-purple-400"}`}
        >
          X · PLAYER 1
        </span>
        <span
          className={`transition-opacity ${!winner && turn === "o" ? "opacity-100 text-yellow-400" : "opacity-30 text-yellow-400"}`}
        >
          O · PLAYER 2
        </span>
      </div>
    </div>
  );
}

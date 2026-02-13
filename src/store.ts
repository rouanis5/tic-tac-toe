import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

type Player = "x" | "o";
type Count = {
  x: number;
  o: number;
};

interface TicTacToeState {
  size: number;
  board: Player[][];
  turn: Player;
  winner: Player | null;
  rowCount: Count[];
  colCount: Count[];
  diagCount: [Count, Count];
}

interface TicTacToeActions {
  reset: (size: number) => void;
  place: (row: number, col: number) => void;
}

const createEmptyBoard = (size: number): Player[][] =>
  Array.from({ length: size }, () => Array(size).fill(null));

const createEmptyCount = (size: number): Count[] =>
  Array.from({ length: size }, () => ({ x: 0, o: 0 }));

export const useStore = create<TicTacToeState & TicTacToeActions>()(
  immer((set) => ({
    size: 3,
    board: createEmptyBoard(3),
    turn: "x",
    winner: null,
    rowCount: createEmptyCount(3),
    colCount: createEmptyCount(3),
    diagCount: [
      { x: 0, o: 0 },
      { x: 0, o: 0 },
    ],

    reset: (size: number) =>
      set((draft) => {
        draft.size = size;
        draft.board = createEmptyBoard(size);
        draft.turn = "x";
        draft.winner = null;
        draft.rowCount = createEmptyCount(size);
        draft.colCount = createEmptyCount(size);
        draft.diagCount = [
          { x: 0, o: 0 },
          { x: 0, o: 0 },
        ];
      }),

    place: (row: number, col: number) =>
      set((draft) => {
        const size = draft.size;
        if (draft.winner || draft.board[row][col] !== null) return;

        const player = draft.turn;
        draft.board[row][col] = player;

        draft.rowCount[row][player] += 1;

        draft.colCount[col][player] += 1;

        if (row === col) {
          draft.diagCount[0][player]++;
        }

        if (draft.size - row - 1 === col) {
          draft.diagCount[1][player]++;
        }

        if (
          draft.rowCount[row][player] === size ||
          draft.colCount[col][player] === size ||
          draft.diagCount[0][player] === size ||
          draft.diagCount[1][player] === size
        ) {
          draft.winner = player;
          return;
        }

        draft.turn = player === "o" ? "x" : "o";
      }),
  })),
);

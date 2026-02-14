# Tic Tac Toe — N×N

A scalable Tic Tac Toe game built with **React**, **Zustand**, and **Immer**. Supports any board size from 3×3 up to 10×10.

## Live Demo

[https://rouanis5.github.io/tic-tac-toe/](https://rouanis5.github.io/tic-tac-toe/)

## Tech Stack

- **React** — UI and component rendering
- **Zustand** — lightweight global state management
- **Immer** — safe, mutation-style state updates inside Zustand
- **Tailwind CSS** — utility-first styling

## Algorithm

Win detection uses an **O(1) per move** counter approach — no board scanning after each turn.

The store maintains four counter arrays, each bucket holding separate counts for `x` and `o`:

```
rowCount[N]      — one counter per row
colCount[N]      — one counter per column
diagCount[0]     — main diagonal  (row === col)
diagCount[1]     — anti-diagonal  (row + col === N - 1)
```

On every `place(row, col)`:

1. Write the player's piece to `board[row][col]`
2. Increment `rowCount[row][player]`
3. Increment `colCount[col][player]`
4. If `row === col` → increment `diagCount[0][player]`
5. If `row + col === N - 1` → increment `diagCount[1][player]`
6. If **any** of the four updated counters hits `N` → that player wins

```ts
// actual check from the store
if (
  rowCount[row][player] === size ||
  colCount[col][player] === size ||
  diagCount[0][player] === size ||
  diagCount[1][player] === size
) {
  draft.winner = player;
}
```

**Complexity:** O(1) time per move, O(N) extra space — independent of board size.

## Features

- Adjustable board size (3×3 to 10×10) at runtime
- Ghost preview on hover showing the current player's symbol
- Turn indicator that dims the waiting player
- Instant win and draw detection
- One-click reset

## Getting Started

```bash
npm install
npm run dev
```

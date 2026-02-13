import { useStore } from "./store";

function App() {
  const { size, board, reset, place, winner } = useStore();
  return (
    <>
      <div>winner: {winner}</div>
      <div>size: {size}</div>
      <button onClick={() => reset(Math.min(size + 1, 10))}>+</button>
      <button onClick={() => reset(Math.max(size - 1, 3))}>-</button>
      <button onClick={() => reset(size)}>reset</button>
      <br />
      <table>
        <tbody>
          {board.map((row, rowIdx) => (
            <tr key={rowIdx}>
              {row.map((cell, colIdx) => (
                <td
                  key={colIdx}
                  style={{
                    width: 30,
                    height: 30,
                    textAlign: "center",
                    border: "1px solid black",
                  }}
                  onClick={() => place(rowIdx, colIdx)}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default App;

import { useState } from "react";
import "./App.css";

function App() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // Check button aur Enter key dono chalenge
    const input = value.trim();
    const num = Number(input);

    if (input === "" || !Number.isInteger(num)) {
      setResult("Not a valid number!");
    } else if (num % 2 === 0) {
      setResult(`The number ${input} is even!`);
    } else {
      setResult(`Oops, ${input} is odd!`);
    }
  };

  return (
    <main className="card">
      <h1>Even or Odd Checker</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="number"
          aria-label="Number"
          placeholder="Enter a number"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setResult("");
          }}
        />
        <button type="submit">Check</button>
      </form>
      {result && <p className="result">{result}</p>}
    </main>
  );
}

export default App;
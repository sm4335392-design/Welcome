import { useState } from "react";

function EvenOdd() {
  const [num, setNum] = useState("");
  const [result, setResult] = useState("");

  const checkNumber = () => {
    if (num === "") {
      setResult("Please enter a number");
    } else if (num < 0) {
      setResult("Negative numbers not allowed");
    } else if (num % 2 === 0) {
      setResult("Even Number");
    } else {
      setResult("Odd Number");
    }
  };

  return (
    <div>
      <h2>Even Odd Checker</h2>

      <input
        type="number"
        placeholder="Enter number"
        onChange={(e) => setNum(e.target.value)}
      />

      <br /><br />

      <button onClick={checkNumber}>Check</button>

      <h3>{result}</h3>
    </div>
  );
}

export default EvenOdd;
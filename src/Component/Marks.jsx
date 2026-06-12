import { useState } from "react";

function Marks() {
  const [marks, setMarks] = useState("");

  return (
    <div>
      <input
        type="number"
        placeholder="Enter marks..."
        onChange={(e) => setMarks(e.target.value)}
      />

      <h2>Your Marks: {marks}</h2>
    </div>
  );
}

export default Marks;
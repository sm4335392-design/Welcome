import { useState } from "react";

function LoginCheck() {
  const [ value, setValue ] = useState(""); // for user role input
  const [ result, setResult ] = useState("");

  const checkLogin = () => {
    if (value === "") {
      setResult("Please enter role (user/admin)");
    } else if (value.toLowerCase() === "admin") {
      setResult("Welcome Admin Dashboard");
    } else if (value.toLowerCase() === "user") {
      setResult("Welcome User");
    } else {
      setResult("Invalid role");
    }
  };

  return (
    <div>
      <h2>Login Check</h2>
      <input
        type="text"
        placeholder="Enter role (user/admin)"
        onChange={(e) => setValue(e.target.value)}
      />
      <br />
      <br />
      <button onClick={checkLogin}>Check</button>
      <h2>{result}</h2>
    </div>
  );
}

export default LoginCheck;
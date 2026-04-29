import { useState } from "react";
import axios from "axios";

function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const signup = async () => {
    if (!username || !password) {
      alert("Fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/signup", {
        username,
        password,
      });

      alert("Signup successful");
      setUsername("");
      setPassword("");
    } catch (err) {
      console.log(err);
      alert("Signup failed");
    }
  };

  return (
    <div className="page">
      <h1>Signup</h1>

      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={signup}>Signup</button>
    </div>
  );
}

export default Signup;
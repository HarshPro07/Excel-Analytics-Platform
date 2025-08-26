import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/signup", {
        email,
        password,
      });
      setMsg(res.data.message);
      navigate("/"); // Redirect to login
    } catch (err) {
      setMsg("Signup failed!");
    }
  };

  return (
    <div className="login-container">
      <h2 className="title">Signup</h2>
      <form onSubmit={handleSignup} className="login-form">
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Signup</button>
        <p>{msg}</p>
      </form>
    </div>
  );
}

export default Signup;

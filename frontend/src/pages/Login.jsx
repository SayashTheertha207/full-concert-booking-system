// Login page
import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = async(e)=>{
    e.preventDefault();

    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      {email,password}
    );

    localStorage.setItem("token",res.data.token);
    alert("Login Success");
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          className="form-control mb-3"
          placeholder="Email"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button className="btn btn-primary">
          Login
        </button>
      </form>
    </div>
  );
}
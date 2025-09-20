// src/components/Login.js
import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  async function handle(e) {
    e.preventDefault();
    await login(email, pw);
    // redirect
  }
  return (
    <form onSubmit={handle}>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" />
      <input value={pw} onChange={e=>setPw(e.target.value)} placeholder="password" type="password" />
      <button>Login</button>
    </form>
  );
}

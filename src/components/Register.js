// src/components/Register.js
import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  async function handle(e) {
    e.preventDefault();
    await register(email, pw, { name: "New User" });
    // redirect to profile or homepage
  }
  return (
    <form onSubmit={handle}>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" />
      <input value={pw} onChange={e=>setPw(e.target.value)} placeholder="password" type="password" />
      <button>Register</button>
    </form>
  );
}

import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export default function AuthTest() {
  const { register, login, logout, currentUser } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // Register user
  async function handleRegister() {
    try {
      await register(email, password); // no extra object for now
      setMessage("✅ Registered successfully!");
    } catch (err) {
      setMessage("❌ " + err.message);
    }
  }

  // Login user
  async function handleLogin() {
    try {
      await login(email, password);
      setMessage("✅ Logged in successfully!");
    } catch (err) {
      setMessage("❌ " + err.message);
    }
  }

  // Logout user
  async function handleLogout() {
    try {
      await logout();
      setMessage("✅ Logged out successfully!");
    } catch (err) {
      setMessage("❌ " + err.message);
    }
  }

  return (
    <div style={{ border: "1px solid gray", padding: "1rem", margin: "1rem" }}>
      <h2>Auth Test</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      /><br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      /><br />
      <button onClick={handleRegister}>Register</button>
      <button onClick={handleLogin}>Login</button>
      <button onClick={handleLogout}>Logout</button>
      <p>{message}</p>
      <p>Current user: {currentUser ? currentUser.email : "None"}</p>
    </div>
  );
}

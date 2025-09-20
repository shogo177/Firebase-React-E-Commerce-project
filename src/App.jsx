// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import CartPage from "./pages/Cart.jsx"; // your existing Cart page
import OrderHistory from "./pages/OrderHistory.jsx";
import AuthTest from "./components/AuthTest.jsx";

function App() {
  return (
    <Router>
      <div style={{ padding: "1rem" }}>
        <h1>My E-Commerce App</h1>

        {/* Navigation */}
        <nav style={{ marginBottom: "1rem" }}>
          <Link to="/" style={{ marginRight: "1rem" }}>Home</Link>
          <Link to="/cart" style={{ marginRight: "1rem" }}>Cart</Link>
          <Link to="/orders">Order History</Link>
        </nav>

        {/* Auth test section (optional, for development) */}
        <AuthTest />

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/orders" element={<OrderHistory />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

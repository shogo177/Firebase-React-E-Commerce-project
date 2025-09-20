// src/pages/CartPage.jsx
import React, { useState } from "react";
import { useCart } from "../contexts/CartContext.jsx";

export default function Cart() {
  const { cartItems, removeFromCart, clearCart, placeOrder } = useCart();
  const [orderId, setOrderId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Handle order placement
  async function handlePlaceOrder() {
    setLoading(true);
    setError("");
    try {
      const id = await placeOrder();
      setOrderId(id);
    } catch (err) {
      setError("Failed to place order: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  if (cartItems.length === 0) return <p>Your cart is empty.</p>;

  return (
    <div>
      <h1>My Cart</h1>

      {cartItems.map((item) => (
        <div key={item.id} style={{ border: "1px solid gray", padding: "1rem", marginBottom: "1rem" }}>
          <img src={item.image} alt={item.name} style={{ width: "100px", height: "100px", objectFit: "cover" }} />
          <h3>{item.name}</h3>
          <p>Price: ${item.price}</p>
          <p>Quantity: {item.quantity}</p>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}

      <h2>Total: ${total.toFixed(2)}</h2>

      <button onClick={handlePlaceOrder} disabled={loading}>
        {loading ? "Placing Order..." : "Place Order"}
      </button>

      {orderId && <p style={{ color: "green" }}>✅ Order placed! ID: {orderId}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <button onClick={clearCart} style={{ marginTop: "1rem" }}>Clear Cart</button>
    </div>
  );
}

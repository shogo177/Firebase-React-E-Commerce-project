// src/pages/OrderHistory.jsx
import React, { useEffect, useState } from "react";
import { useCart } from "../contexts/CartContext";

export default function OrderHistory() {
  const { fetchOrders } = useCart();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Fetch user orders on mount
  useEffect(() => {
    async function getOrders() {
      const data = await fetchOrders();
      setOrders(data);
      setLoading(false);
    }
    getOrders();
  }, [fetchOrders]);

  if (loading) return <p>Loading your orders...</p>;

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Your Order History</h1>
      {orders.length === 0 ? (
        <p>You have no past orders.</p>
      ) : (
        <div>
          {orders.map((order) => (
            <div
              key={order.id}
              style={{
                border: "1px solid gray",
                padding: "1rem",
                marginBottom: "1rem",
                cursor: "pointer",
              }}
              onClick={() =>
                setSelectedOrder(selectedOrder?.id === order.id ? null : order)
              }
            >
              <p><strong>Order ID:</strong> {order.id}</p>
              <p><strong>Date:</strong> {order.createdAt?.toDate().toLocaleString()}</p>
              <p><strong>Total:</strong> ${order.total.toFixed(2)}</p>

              {/* Show order details if selected */}
              {selectedOrder?.id === order.id && (
                <div style={{ marginTop: "1rem" }}>
                  <h4>Products:</h4>
                  {order.items.map((item, index) => (
                    <div key={index} style={{ marginBottom: "0.5rem" }}>
                      <p>{item.name} - ${item.price}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

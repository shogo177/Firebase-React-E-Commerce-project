// src/contexts/CartContext.jsx
import React, { createContext, useState, useContext } from "react";
import { db } from "../firebase";
import { collection, addDoc, Timestamp, query, where, getDocs } from "firebase/firestore";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const { currentUser } = useAuth();

  // Add item to cart with quantity
  function addToCart(product) {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  }

  // Remove item from cart completely
  function removeFromCart(productId) {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  }

  // Clear cart
  function clearCart() {
    setCartItems([]);
  }

  // Place order in Firestore
  async function placeOrder() {
    if (!currentUser || cartItems.length === 0) return;

    const orderData = {
      userId: currentUser.uid,
      items: cartItems,
      total: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
      createdAt: Timestamp.now(),
    };

    const ordersCol = collection(db, "orders");
    const docRef = await addDoc(ordersCol, orderData);

    clearCart(); // clear cart after placing order
    return docRef.id;
  }

  // Fetch current user's orders
  async function fetchOrders() {
    if (!currentUser) return [];

    const ordersCol = collection(db, "orders");
    const q = query(ordersCol, where("userId", "==", currentUser.uid));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, placeOrder, fetchOrders }}>
      {children}
    </CartContext.Provider>
  );
}

// Hook to use cart context
export function useCart() {
  return useContext(CartContext);
}

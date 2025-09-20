// src/services/Checkout.js
import { useAuth } from "../contexts/AuthContext";   // for currentUser
import { useSelector } from "react-redux";           // for cartItems
import { createOrder } from "./orderService";        // make sure this exists

function Checkout() {
  const { currentUser } = useAuth();
  const cartItems = useSelector((state) => state.cart.items);

  const handleCheckout = async () => {
    if (!currentUser) {
      alert("You must be logged in to checkout.");
      return;
    }
    await createOrder(currentUser.uid, cartItems);
  };

  return (
    <div>
      <h2>Checkout</h2>
      <button onClick={handleCheckout}>Place Order</button>
    </div>
  );
}

export default Checkout;

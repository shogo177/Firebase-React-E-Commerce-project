import React, { useState } from "react";
import { useCart } from "../contexts/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [imgError, setImgError] = useState(false);

  return (
    <div className="product-card">
      <img
        src={imgError ? "https://via.placeholder.com/150" : product.image}
        alt={product.title}
        onError={() => setImgError(true)}
        width="150"
      />
      <h3>{product.title}</h3>
      <p>Category: {product.category}</p>
      <p>${product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;

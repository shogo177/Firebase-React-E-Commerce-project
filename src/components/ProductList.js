// src/components/ProductList.js
import React, { useEffect, useState } from "react";
import { fetchProducts, deleteProduct } from "../services/productService";
import { useAuth } from "../contexts/AuthContext";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const { currentUser } = useAuth();

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  return (
    <div>
      <h2>Products</h2>
      {products.map(p => (
        <div key={p.id}>
          <h3>{p.title}</h3>
          <p>${p.price}</p>
          <button onClick={()=>{/* view product */}}>View</button>
          {currentUser && currentUser.isAdmin && (
            <>
              <button onClick={()=>{/* edit */}}>Edit</button>
              <button onClick={async ()=>{await deleteProduct(p.id); setProducts(await fetchProducts());}}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

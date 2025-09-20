// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setProducts,
  addProduct,
  removeProduct,
  updateProduct,
} from "../redux/productSlice";
import { collection, getDocs, addDoc, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useCart } from "../contexts/CartContext.jsx"; // ✅ import cart

export default function Home() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);
  const { addToCart } = useCart(); // ✅ use cart

  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newImage, setNewImage] = useState("");

  // FETCH PRODUCTS
  useEffect(() => {
    async function fetchProducts() {
      const productsCol = collection(db, "products");
      const snapshot = await getDocs(productsCol);
      const productList = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      dispatch(setProducts(productList));
    }
    fetchProducts();
  }, [dispatch]);

  // CREATE
  async function handleAddProduct() {
    if (!newName || !newPrice || !newImage) return;

    const docRef = await addDoc(collection(db, "products"), {
      name: newName,
      price: parseFloat(newPrice),
      image: newImage,
    });

    dispatch(
      addProduct({
        id: docRef.id,
        name: newName,
        price: parseFloat(newPrice),
        image: newImage,
      })
    );

    setNewName("");
    setNewPrice("");
    setNewImage("");
  }

  // DELETE
  async function handleDeleteProduct(id) {
    await deleteDoc(doc(db, "products", id));
    dispatch(removeProduct(id));
  }

  // UPDATE
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editImage, setEditImage] = useState("");

  async function handleUpdateProduct(id) {
    const product = products.find((p) => p.id === id);
    setEditId(id);
    setEditName(product.name);
    setEditPrice(product.price);
    setEditImage(product.image);
  }

  async function saveEdit() {
    const productRef = doc(db, "products", editId);
    await updateDoc(productRef, {
      name: editName,
      price: parseFloat(editPrice),
      image: editImage,
    });
    dispatch(
      updateProduct({
        id: editId,
        name: editName,
        price: parseFloat(editPrice),
        image: editImage,
      })
    );
    setEditId(null);
  }

  return (
    <div>
      <h1>Products</h1>

      {/* Add Product */}
      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          value={newPrice}
          onChange={(e) => setNewPrice(e.target.value)}
        />
        <input
          type="text"
          placeholder="Image URL"
          value={newImage}
          onChange={(e) => setNewImage(e.target.value)}
        />
        <button onClick={handleAddProduct}>Add Product</button>
      </div>

      {/* Edit Product Form */}
      {editId && (
        <div style={{ marginBottom: "1rem", border: "1px solid blue", padding: "1rem" }}>
          <h3>Edit Product</h3>
          <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} />
          <input type="number" value={editPrice} onChange={(e) => setEditPrice(e.target.value)} />
          <input type="text" value={editImage} onChange={(e) => setEditImage(e.target.value)} />
          <button onClick={saveEdit}>Save</button>
        </div>
      )}

      {/* Product List */}
      {products.length === 0 ? (
        <p>Loading products...</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
          {products.map((product) => (
            <div
              key={product.id}
              style={{ border: "1px solid gray", padding: "1rem", width: "200px" }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{ width: "100%", height: "150px", objectFit: "cover" }}
              />
              <h3>{product.name}</h3>
              <p>Price: ${product.price}</p>

              {/* Admin Buttons */}
              <button onClick={() => handleUpdateProduct(product.id)}>Edit</button>
              <button onClick={() => handleDeleteProduct(product.id)}>Delete</button>

              {/* Add to Cart Button for users */}
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

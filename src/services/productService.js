// src/services/productService.js
import { db } from "../firebase";
import { collection, addDoc, getDocs, doc, getDoc, updateDoc, deleteDoc, query, orderBy } from "firebase/firestore";

const productsCol = collection(db, "products");

export const fetchProducts = async () => {
  const q = query(productsCol, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const getProduct = async (id) => {
  const d = doc(db, "products", id);
  const snap = await getDoc(d);
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
};

export const createProduct = async (product) => {
  product.createdAt = Date.now();
  const ref = await addDoc(productsCol, product);
  return ref.id;
};

export const updateProduct = async (id, data) => {
  const d = doc(db, "products", id);
  await updateDoc(d, data);
};

export const deleteProduct = async (id) => {
  const d = doc(db, "products", id);
  await deleteDoc(d);
};

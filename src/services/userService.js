// src/services/userService.js
import { db } from "../firebase";
import { doc, getDoc, setDoc, updateDoc, deleteDoc } from "firebase/firestore";

// ✅ Create user document (for new registrations)
export const createUser = async (uid, data) => {
  const ref = doc(db, "users", uid);
  await setDoc(ref, { ...data, createdAt: Date.now() });
};

// ✅ Get user data
export const getUser = async (uid) => {
  const ref = doc(db, "users", uid);
  const snap = await getDoc(ref);
  return snap.exists() ? snap.data() : null;
};

// ✅ Update existing user
export const updateUser = async (uid, data) => {
  const ref = doc(db, "users", uid);
  await updateDoc(ref, data);
};

// ✅ Delete user document
export const deleteUser = async (uid) => {
  const ref = doc(db, "users", uid);
  await deleteDoc(ref);
  // NOTE: to fully delete user from Firebase Auth,
  // call auth.currentUser.delete() on client or Admin SDK on server.
};

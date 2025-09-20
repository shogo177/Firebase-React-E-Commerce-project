// src/contexts/AuthContext.jsx
import React, { useEffect, useState, useContext } from "react";
import { auth, db } from "../firebase"; // make sure db is exported in firebase.js
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";
import { doc, setDoc, getDoc, updateDoc, deleteDoc } from "firebase/firestore";

const AuthContext = React.createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Register user and store name in Firestore
  async function register(email, password, extraData = {}) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Add user info to Firestore
      await setDoc(doc(db, "users", user.uid), {
        email,
        ...extraData
      });

      return user;
    } catch (err) {
      throw err;
    }
  }

  // Login user
  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  // Logout user
  function logout() {
    return signOut(auth);
  }

  // Get user profile data from Firestore
  async function getUserData(uid) {
    const docSnap = await getDoc(doc(db, "users", uid));
    return docSnap.exists() ? docSnap.data() : null;
  }

  // Update user profile data
  async function updateUserData(uid, newData) {
    await updateDoc(doc(db, "users", uid), newData);
  }

  // Delete user profile and Auth account
  async function deleteUser(uid) {
    await deleteDoc(doc(db, "users", uid)); // delete Firestore data
    if (auth.currentUser) {
      await auth.currentUser.delete(); // delete Auth account
    }
  }

  // Listen for auth changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const value = { 
    currentUser, 
    register, 
    login, 
    logout, 
    getUserData, 
    updateUserData, 
    deleteUser 
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

// Custom hook to access auth anywhere
export function useAuth() {
  return useContext(AuthContext);
}

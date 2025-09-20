// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAYZPTj5p_v9nUodDUadwJ9BExNAT1hCxs",
  authDomain: "cod-prog.firebaseapp.com",
  projectId: "cod-prog",
  storageBucket: "cod-prog.firebasestorage.app",
  messagingSenderId: "864473085781",
  appId: "1:864473085781:web:042cf6fe81b89fb40861dc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCgGX4ZH4oyYOmUxIV75ct9WNBuHBngQnE",
  authDomain: "tugas1firebase-ed261.firebaseapp.com",
  projectId: "tugas1firebase-ed261",
  storageBucket: "tugas1firebase-ed261.firebasestorage.app",
  messagingSenderId: "301883274240",
  appId: "1:301883274240:web:42d4dd849678e9ef7bd4e5",
  measurementId: "G-326J58MSR2",
};

// Init app
const app = initializeApp(firebaseConfig);

// ✅ Auth biasa (web & native)
export const auth = getAuth(app);

// ✅ Firestore
export const db = getFirestore(app);

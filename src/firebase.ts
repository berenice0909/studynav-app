// src/firebase.ts

// CHANGE: Import only what we need to initialize Firebase
import { initializeApp } from "firebase/app";

// CHANGE: Firebase configuration copied from Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyDIN-fW6VqMDUTkuP9CopwoTu22ZpmdJ8",
  authDomain: "studynav-2025.firebaseapp.com",
  projectId: "studynav-2025",
  storageBucket: "studynav-2025.firebasestorage.app",
  messagingSenderId: "237888595472",
  appId: "1:237888595472:web:1e5a79ab7da0bcf2a10c95",
};

// CHANGE: Initialize Firebase exactly once
export const app = initializeApp(firebaseConfig);

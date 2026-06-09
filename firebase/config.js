// firebase/config.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // ✅ add this
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCqOAEWs-lfx7BXY61eFTd-O1Tglg--kVg",
  authDomain: "authfirebaseapp-b08ae.firebaseapp.com",
  projectId: "authfirebaseapp-b08ae",
  storageBucket: "authfirebaseapp-b08ae.firebasestorage.app",
  messagingSenderId: "297216982493",
  appId: "1:297216982493:web:5701bf919ce66cc3c20a34",
  measurementId: "G-HGSF79YTJV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ CREATE AUTH
export const auth = getAuth(app);

export const db = getFirestore(app);
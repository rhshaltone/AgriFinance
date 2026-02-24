// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBW_t12Ne1Geqf6TxQzl7VpTFCLvyDE3EU",
  authDomain: "agrifinance-533cc.firebaseapp.com",
  projectId: "agrifinance-533cc",
  storageBucket: "agrifinance-533cc.firebasestorage.app",
  messagingSenderId: "101690935585",
  appId: "1:101690935585:web:27e95a53160415bac25660",
  measurementId: "G-SMG1FVVDFV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;

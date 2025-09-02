// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDk5luW0082yDBoTyfnzHNSavlP0sNlvTw",
  authDomain: "invoiceapp-117de.firebaseapp.com",
  projectId: "invoiceapp-117de",
  storageBucket: "invoiceapp-117de.appspot.com",
  messagingSenderId: "625023349562",
  appId: "1:625023349562:web:ec59fcdeb1509f419b5603",
  measurementId: "G-2JW6TJFTTT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

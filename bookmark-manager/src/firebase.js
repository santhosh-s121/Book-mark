// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Replace these with your Firebase project config
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDyksN1iW_C9srFLVFXd_EstqZUw7vLfCA",
  authDomain: "bookmarkmanagerapp-1d5c6.firebaseapp.com",
  projectId: "bookmarkmanagerapp-1d5c6",
  storageBucket: "bookmarkmanagerapp-1d5c6.firebasestorage.app",
  messagingSenderId: "902986476696",
  appId: "1:902986476696:web:a73d5e7e0a4b55406f34ed",
  measurementId: "G-K21QTWPN29"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Services
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);

// Export them
export { auth, provider, db };

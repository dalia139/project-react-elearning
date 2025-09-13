// src/services/firebase.js
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC8MnClNsyAIlY5WLpSCWzHMQ04-fzfpm0",
  authDomain: "react-project-g1.firebaseapp.com",
  projectId: "react-project-g1",
  storageBucket: "react-project-g1.firebasestorage.app",
  messagingSenderId: "849348945324",
  appId: "1:849348945324:web:14a9a09d433e21a99d4609",
};

// Initialize (guard against re-init in Vite/Hot Reload)
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Useful exports
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
export default app;

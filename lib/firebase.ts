import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider, FacebookAuthProvider } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBM_L6RrWOp_h_jMhzy8qF9mEVNtOPzwoA",
  authDomain: "echelonix-62abe.firebaseapp.com",
  projectId: "echelonix-62abe",
  storageBucket: "echelonix-62abe.firebasestorage.app",
  messagingSenderId: "661851901633",
  appId: "1:661851901633:web:fc99191e519fa8c7344e40"
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();
export const facebookProvider = new FacebookAuthProvider();
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Configuration extracted directly from NearNest mobile app's google-services.json
export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDgKGqDrpbpn2LnVSEfYkHJSig7fSm4R10",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "nearnest-e14be.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "nearnest-e14be",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "nearnest-e14be.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "430927722357",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:430927722357:web:nearnest-portal"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;

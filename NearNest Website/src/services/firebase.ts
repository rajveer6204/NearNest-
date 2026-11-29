import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const getEnvOrFallback = (val: string | undefined, fallback: string) => {
  if (!val || val.trim() === '' || val.startsWith('your_')) return fallback;
  return val;
};

// Official NearNest Firebase Configuration (Firebase Web App)
export const firebaseConfig = {
  apiKey: getEnvOrFallback(
    import.meta.env.VITE_FIREBASE_API_KEY,
    "AIzaSyCJJi6LZ1XY7j1kfStKmV3WPWH4ymeR1a0"
  ),
  authDomain: getEnvOrFallback(
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    "nearnest-e14be.firebaseapp.com"
  ),
  projectId: getEnvOrFallback(
    import.meta.env.VITE_FIREBASE_PROJECT_ID,
    "nearnest-e14be"
  ),
  storageBucket: getEnvOrFallback(
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    "nearnest-e14be.firebasestorage.app"
  ),
  messagingSenderId: getEnvOrFallback(
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    "430927722357"
  ),
  appId: getEnvOrFallback(
    import.meta.env.VITE_FIREBASE_APP_ID,
    "1:430927722357:web:7cb7c5fefae488adcb853c"
  ),
  measurementId: getEnvOrFallback(
    import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
    "G-8M9FF3G6N0"
  )
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;

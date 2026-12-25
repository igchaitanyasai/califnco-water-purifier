import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCZJpfRE3CnFBm2RsCOGrGVJoWVtDvXnbQ",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "aquapure-califnco-c0d55.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "aquapure-califnco-c0d55",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "aquapure-califnco-c0d55.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "343333945962",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:343333945962:web:2ea093c59f8127eb198013"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;

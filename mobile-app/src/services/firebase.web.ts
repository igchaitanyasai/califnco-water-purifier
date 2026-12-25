import { initializeApp } from 'firebase/app';
import { initializeAuth, browserLocalPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCZJpfRE3CnFBm2RsCOGrGVJoWVtDvXnbQ",
  authDomain: "aquapure-califnco-c0d55.firebaseapp.com",
  projectId: "aquapure-califnco-c0d55",
  storageBucket: "aquapure-califnco-c0d55.firebasestorage.app",
  messagingSenderId: "343333945962",
  appId: "1:343333945962:web:2ea093c59f8127eb198013"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: browserLocalPersistence,
});

export const db = getFirestore(app);
export default app;

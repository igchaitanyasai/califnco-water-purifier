import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);
export default app;

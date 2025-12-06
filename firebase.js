// src/Config/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import {
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";


const firebaseConfig = {
  apiKey: "AIzaSyBUcbMFpgwE5RaLR4qIxt-iYUAp6oxLT2E",
  authDomain: "firabase-74d50.firebaseapp.com",
  databaseURL: "https://firabase-74d50-default-rtdb.firebaseio.com",
  projectId: "firabase-74d50",
  storageBucket: "firabase-74d50.firebasestorage.app",
  messagingSenderId: "137129326225",
  appId: "1:137129326225:web:49d2b3eefd0ebf474d7130"
};

// Inicializa o app
const app = initializeApp(firebaseConfig);

// Exporta o Firestore
export const db = getFirestore(app);
//Exporta o Firebase auth
//export const auth = getAuth(app);
// Inicializa o Auth com persistência
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export { auth };

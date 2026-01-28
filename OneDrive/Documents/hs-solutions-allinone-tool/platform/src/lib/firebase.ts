import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyCeaYmGtZshhijS9_M9deTuYbtxQUXygVg",
    authDomain: "hs-solutions-v2-696969.firebaseapp.com",
    projectId: "hs-solutions-v2-696969",
    storageBucket: "hs-solutions-v2-696969.firebasestorage.app",
    messagingSenderId: "569813579093",
    appId: "1:569813579093:web:bcc49b71523006ddf26bdc"
};

// Initialize Firebase for SSR (Next.js)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };

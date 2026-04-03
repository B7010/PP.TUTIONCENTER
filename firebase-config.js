// firebase-config.js — Single source of truth for Firebase across all pages
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBQnWl_OAeJZH6Pyz45tFdIQONIXo6steM",
    authDomain: "tution-1881b.firebaseapp.com",
    databaseURL: "https://tution-1881b-default-rtdb.firebaseio.com",
    projectId: "tution-1881b",
    storageBucket: "tution-1881b.firebasestorage.app",
    messagingSenderId: "842710800011",
    appId: "1:842710800011:web:a4e6eb4d8eb84009f3268e",
    measurementId: "G-8E8QN984W7"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

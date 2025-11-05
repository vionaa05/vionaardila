// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBIqvoCskFRNaYcg_pFU27MuCdyMZQvh3w",
  authDomain: "input-nilai-mahasiswa-2ee2a.firebaseapp.com",
  projectId: "input-nilai-mahasiswa-2ee2a",
  storageBucket: "input-nilai-mahasiswa-2ee2a.appspot.com",
  messagingSenderId: "787675848653",
  appId: "1:787675848653:web:eb1c36a1898d09bb4fee84",
  measurementId: "G-G9L8WGFXJV"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

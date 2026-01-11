import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "disney-plus-clone-1-66442.firebaseapp.com",
  projectId: "disney-plus-clone-1-66442",
  storageBucket: "disney-plus-clone-1-66442.firebasestorage.app",
  messagingSenderId: "461728501297",
  appId: "1:461728501297:web:4c964e378e5001452a0f10",
  measurementId: "G-7EN8XX1ZHL",
};

const firebaseApp = initializeApp(firebaseConfig);

export default firebaseApp;

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDC7BMITzYvcCsBa9v_FXesS6auWNqZQjM",
  authDomain: "todolist-17de5.firebaseapp.com",
  projectId: "todolist-17de5",
  storageBucket: "todolist-17de5.firebasestorage.app",
  messagingSenderId: "320398267502",
  appId: "1:320398267502:web:845534c02f8c641911c27f"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

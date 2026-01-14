import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD--vrrpPh1_iYplf601HHoxwT-XM3QvAA",
  authDomain: "smart-issue-board-4838b.firebaseapp.com",
  projectId: "smart-issue-board-4838b",
  storageBucket:  "smart-issue-board-4838b.firebasestorage.app",
  messagingSenderId: "982784459470",
  appId: "1:982784459470:web:b8f9dac806b07ba540469f"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

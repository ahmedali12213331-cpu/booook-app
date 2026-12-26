import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBEjr2b0I77LsFXC26X5X_JlzlOhtSlJa4",
  authDomain: "booook-14efe.firebaseapp.com",
  projectId: "booook-14efe",
  storageBucket: "booook-14efe.firebasestorage.app",
  messagingSenderId: "328729053283",
  appId: "1:328729053283:web:6566aea94c01be29f49056",
  measurementId: "G-V7C2LLVRER"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

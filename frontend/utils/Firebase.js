import { initializeApp } from "firebase/app";
import { getAuth,GoogleAuthProvider } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyAaRcq2RiYmwLD81GJDpDWaZuw8R4gOMdQ" || process.env.VITE_FIREBASE_APIKEY,
  authDomain: "loginonecart-9f6b2.firebaseapp.com",
  projectId: "loginonecart-9f6b2",
  storageBucket: "loginonecart-9f6b2.firebasestorage.app",
  messagingSenderId: "987633620215",
  appId: "1:987633620215:web:7e7aef8ea146796d75aff2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);  
const auth = getAuth(app); // You can export other Firebase services as needed
const provider = new GoogleAuthProvider();

export { auth, provider };
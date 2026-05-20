import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider} from "firebase/auth";
import { getFirestore } from "firebase/firestore";



const firebaseConfig = {
    apiKey: "AIzaSyBJ0T4kjgD0CBJYBzaZmjnRxhLODNN8mLY",
  authDomain: "ai-project-d0210.firebaseapp.com",
  databaseURL: "https://ai-project-d0210-default-rtdb.firebaseio.com",
  projectId: "ai-project-d0210",
  storageBucket: "ai-project-d0210.firebasestorage.app",
  messagingSenderId: "159118928499",
  appId: "1:159118928499:web:07a2d0905257e4d4cad806",
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app); 
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();









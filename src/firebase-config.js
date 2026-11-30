// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {
    getAuth,
    GoogleAuthProvider
} from "firebase/auth"
import {
    getFirestore
} from "firebase/firestore"

const firebaseConfig = {
    apiKey: "AIzaSyBjzlVd5zOX0svSelAjPJNhPuWLNJX8BRQ",
    authDomain: "chat-practice-c6651.firebaseapp.com",
    projectId: "chat-practice-c6651",
    storageBucket: "chat-practice-c6651.firebasestorage.app",
    messagingSenderId: "768620584730",
    appId: "1:768620584730:web:5a788133b134baeea856a3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)
export const provider = new GoogleAuthProvider()

export const db = getFirestore(app)
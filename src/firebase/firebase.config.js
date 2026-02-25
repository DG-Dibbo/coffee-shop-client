// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDgfVqCgjJFRRpH0wu-HgbbBUiwHP2uYxc",
  authDomain: "coffeeshop-52d1c.firebaseapp.com",
  projectId: "coffeeshop-52d1c",
  storageBucket: "coffeeshop-52d1c.firebasestorage.app",
  messagingSenderId: "1020694377014",
  appId: "1:1020694377014:web:d05d599e7f65586b31de97"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export  const auth = getAuth(app);
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAr0NX1t4XL2iwVvd-LQWIzdM7qcm2kU-I",
  authDomain: "netfligpt-5b5cf.firebaseapp.com",
  projectId: "netfligpt-5b5cf",
  storageBucket: "netfligpt-5b5cf.firebasestorage.app",
  messagingSenderId: "625899232559",
  appId: "1:625899232559:web:27e98ad353801d7d5ad5da",
  measurementId: "G-TE1M9QXSX6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const analytics = getAnalytics(app);

export {auth, provider};
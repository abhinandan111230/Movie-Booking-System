// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDNNPRhJSiuAWfNX-W_mnG1dAqSV4RqzmM",
  authDomain: "movie-booking-system-ed5e8.firebaseapp.com",
  projectId: "movie-booking-system-ed5e8",
  storageBucket: "movie-booking-system-ed5e8.firebasestorage.app",
  messagingSenderId: "441560327322",
  appId: "1:441560327322:web:06a71dbbfc144fc95ceb23",
  measurementId: "G-1MXHQ2GX9F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;

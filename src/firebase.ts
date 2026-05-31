// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCOaaVNFi6-ZMkw8kNEbe0xHr4VYNoe5fQ",
  authDomain: "successr-97273.firebaseapp.com",
  projectId: "successr-97273",
  storageBucket: "successr-97273.firebasestorage.app",
  messagingSenderId: "487161436346",
  appId: "1:487161436346:web:29dccd905aa44f3763ca83",
  measurementId: "G-5RFHVGCQS6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };

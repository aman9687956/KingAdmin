import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCF_SYYlSmfeObY_OZFzmEFJntlGgTnbMI",
  authDomain: "ankie-ff-2025.firebaseapp.com",
  databaseURL: "https://ankie-ff-2025-default-rtdb.firebaseio.com",
  projectId: "ankie-ff-2025",
  storageBucket: "ankie-ff-2025.firebasestorage.app",
  messagingSenderId: "655852681059",
  appId: "1:655852681059:web:b29854af95675973bb4556",
  measurementId: "G-6PWBC00MJ6"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };
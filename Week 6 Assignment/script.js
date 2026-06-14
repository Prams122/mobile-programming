import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  doc,
  updateDoc,
  Timestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// 🔥 YOUR FIREBASE CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyD-NBAXiIcuDqLJAhMjw4kBFHDv7ugI7aE",
  authDomain: "mobile-program-e15f1.firebaseapp.com",
  projectId: "mobile-program-e15f1",
  storageBucket: "mobile-program-e15f1.firebasestorage.app",
  messagingSenderId: "794196531605",
  appId: "1:794196531605:web:e45b3855071a34edc7fe9c"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Store last ID for update
let selectedDocId = "";

document.addEventListener("DOMContentLoaded", () => {

  // ================= SUBMIT =================
  document.getElementById("contactForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    try {
      const docRef = await addDoc(collection(db, "contactMessages"), {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        message: document.getElementById("message").value,
        time: Timestamp.now()
      });

      selectedDocId = docRef.id;

      alert("Data Saved Successfully!");
      document.getElementById("contactForm").reset();

    } catch (error) {
      console.log("Submit Error:", error);
      alert(error.message);
    }
  });

  // ================= UPDATE =================
  document.getElementById("updateBtn").addEventListener("click", async () => {

    if (!selectedDocId) {
      alert("Please submit first before updating!");
      return;
    }

    try {
      const ref = doc(db, "contactMessages", selectedDocId);

      await updateDoc(ref, {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        message: document.getElementById("message").value,
        time: Timestamp.now()
      });

      alert("Updated Successfully!");
      document.getElementById("contactForm").reset();

    } catch (error) {
      console.log("Update Error:", error);
      alert(error.message);
    }
  });

});
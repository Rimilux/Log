import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import { firebaseConfig } from "./firebaseConfig.js";

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Show current user (if logged in)
onAuthStateChanged(auth, (user) => {
  const info = document.getElementById("user-info");
  if (user && info) {
    info.innerText = `Logged in as: ${user.email || user.displayName}`;
  } else if (info) {
    info.innerText = "";
  }
});

// ✅ Login function
window.login = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      window.location.href = "dashboard.html"; // Redirect to dashboard
    })
    .catch((error) => {
      document.getElementById("error").innerText = error.message;
    });
};

// ✅ Sign up function
window.signup = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Account created successfully!");
    })
    .catch((error) => {
      document.getElementById("error").innerText = error.message;
    });
};

// ✅ Reset password function
window.resetPassword = function () {
  const email = document.getElementById("email").value;

  sendPasswordResetEmail(auth, email)
    .then(() => {
      alert("Password reset email sent!");
    })
    .catch((error) => {
      document.getElementById("error").innerText = error.message;
    });
};

// ✅ Google login function
window.googleLogin = function () {
  signInWithPopup(auth, provider)
    .then(() => {
      window.location.href = "dashboard.html"; // Redirect to dashboard
    })
    .catch((error) => {
      document.getElementById("error").innerText = error.message;
    });
};

// ✅ Logout function
window.logout = function () {
  signOut(auth)
    .then(() => {
      window.location.href = "index.html"; // Redirect to login
    })
    .catch((error) => {
      document.getElementById("error").innerText = error.message;
    });
};
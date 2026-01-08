import { auth } from "./firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

// --- DOM ---
const signinTab = document.getElementById("signin-tab");
const signupTab = document.getElementById("signup-tab");
const signinForm = document.getElementById("signin-form");
const signupForm = document.getElementById("signup-form");

signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;

  try {
    await createUserWithEmailAndPassword(auth, email, password);
    window.location.href = "dash.html";
  } catch (error) {
    alert(error.message);
  }
});

signinForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("signin-email").value;
  const password = document.getElementById("signin-password").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "dash.html";
  } catch (error) {
    alert(error.message);
  }
});

// --- FORM TOGGLE ---
const activeTab = ["bg-indigo-600", "text-white"];
const inactiveTab = ["text-gray-500", "hover:bg-gray-200"];

function setActiveTab(type) {
  const isSignin = type === "signin";

  // Remove all classes from both tabs
  signinTab.classList.remove(...activeTab, ...inactiveTab);
  signupTab.classList.remove(...activeTab, ...inactiveTab);

  // Apply active/inactive classes
  if (isSignin) {
    signinTab.classList.add(...activeTab);
    signupTab.classList.add(...inactiveTab);
    signinForm.classList.remove("hidden");
    signupForm.classList.add("hidden");
  } else {
    signupTab.classList.add(...activeTab);
    signinTab.classList.add(...inactiveTab);
    signupForm.classList.remove("hidden");
    signinForm.classList.add("hidden");
  }
}

function initTabs() {
  signinTab.addEventListener("click", () => setActiveTab("signin"));
  signupTab.addEventListener("click", () => setActiveTab("signup"));
}

// --- INIT ---
document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  setActiveTab("signin");
});

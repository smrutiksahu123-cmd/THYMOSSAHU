import { initializeApp } from "firebase/app";
import { sendEmailVerification } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  User
} from "firebase/auth";

// Firebase configuration
// Belai - for Member Pages
// const firebaseConfig = {
//   apiKey: "AIzaSyB8zPT_PNef7Ih5eFSFqz9qurF88jJbkXk",
//   authDomain: "belai-website.firebaseapp.com",
//   projectId: "belai-website",
//   storageBucket: "belai-website.firebasestorage.app",
//   messagingSenderId: "619619078026",
//   appId: "1:619619078026:web:1c09c68c1bd899a5584273",
// };

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCulxe746JiAUni8dfVdDeucQfa6jW7LNU",
  authDomain: "thymos-webapp.firebaseapp.com",
  projectId: "thymos-webapp",
  storageBucket: "thymos-webapp.firebasestorage.app",
  messagingSenderId: "1050188262416",
  appId: "1:1050188262416:web:0e48ebc1b0166ea7c96e95",
  measurementId: "G-NTRSKCFEB5"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export const db = getFirestore(app);

// Function to sign in a user
export const signIn = async (
  email: string,
  password: string,
  rememberMe: boolean
): Promise<User> => {
  try {
    await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    if (!user.emailVerified) {
      throw new Error("Please verify your email before signing in.");
    }

    localStorage.setItem("authToken", await user.getIdToken());
    return user;
  } catch (error: unknown) {
    if (error instanceof Error) throw new Error(error.message);
    throw new Error("An unknown error occurred during sign-in.");
  }
};

// Function to sign up a user and send verification email
export const signUp = async (
  email: string,
  password: string,
  firstName: string,
  lastName: string
): Promise<User> => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await updateProfile(user, {
      displayName: `${firstName} ${lastName}`,
    });

    await sendEmailVerification(user);
    return user;
  } catch (error: unknown) {
    if (error instanceof Error) throw new Error(error.message);
    throw new Error("An unknown error occurred during sign-up.");
  }
};

// Function to sign out a user
export const signOutUser = async (): Promise<void> => {
  try {
    await signOut(auth);
    localStorage.removeItem("authToken");
  } catch (error: unknown) {
    if (error instanceof Error) throw new Error(error.message);
    throw new Error("An unknown error occurred during sign-out.");
  }
};

// Auth state listener
export const onAuthStateChangedListener = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback);
};

// Password reset function
export const resetPassword = async (email: string): Promise<void> => {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error: unknown) {
    if (error instanceof Error) throw new Error(error.message);
    throw new Error("An unknown error occurred while sending reset email.");
  }
};

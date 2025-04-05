import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
//   createUserWithEmailAndPassword, 
  onAuthStateChanged, 
  signOut, 
  User 
} from "firebase/auth";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB8zPT_PNef7Ih5eFSFqz9qurF88jJbkXk",
  authDomain: "belai-website.firebaseapp.com",
  projectId: "belai-website",
  storageBucket: "belai-website.firebasestorage.app",
  messagingSenderId: "619619078026",
  appId: "1:619619078026:web:1c09c68c1bd899a5584273",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Function to sign in a user
export const signIn = async (email: string, password: string): Promise<User> => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    console.log("User signed in:", user);
    localStorage.setItem("authToken", await user.getIdToken());
    return user;
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error("Login failed:", error.message);
      throw new Error(error.message);
    }
    throw new Error("An unknown error occurred during sign-in.");
  }
};

// Function to sign out a user
export const signOutUser = async (): Promise<void> => {
  try {
    await signOut(auth);
    localStorage.removeItem("authToken");
    console.log("User signed out successfully.");
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error("Sign out failed:", error.message);
      throw new Error(error.message);
    }
    throw new Error("An unknown error occurred during sign-out.");
  }
};

// Function to listen for authentication state changes
export const onAuthStateChangedListener = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback);
};

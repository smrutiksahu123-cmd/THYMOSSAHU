// src/utils/firebaseUtilAdmin.ts

import { initializeApp, applicationDefault, App } from "firebase-admin/app";
import { getFirestore, Firestore } from "firebase-admin/firestore";

// Initialize Firebase Admin SDK using default credentials
const adminApp: App = initializeApp({
  credential: applicationDefault(),
});

const db: Firestore = getFirestore(adminApp);

export { db };

const { initializeApp, applicationDefault } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

// Initialize Firebase Admin SDK (requires `gcloud auth application-default login`)
initializeApp({
  credential: applicationDefault(),
});

const db = getFirestore();

module.exports = { db };

// src/firebase/generateLandingPage.js

const { db } = require("../utils/firebaseUtilJS.cjs");
const { Timestamp } = require("firebase-admin/firestore");

const slug = "thyroid-support";

const pageData = {
  slug, // add slug to document data
  title: "Thyroid Support",
  status: "active", // or "inactive" initially
  draft: false,     // set to true if not published yet
  createdAt: Timestamp.now(),
  updatedAt: Timestamp.now(),
  blocks: [
    {
      type: "hero",
      headline: "Thyroid Support That Understands You",
      subheadline:
        "Personalized care plans for autoimmune-related thyroid conditions.",
      ctaText: "Get Started",
      ctaLink: "/schedule",
      backgroundImage: "/img/thyroid-hero.jpg",
      overlay: true,
    },
    {
      type: "text-image",
      heading: "Expert Care at Your Fingertips",
      body:
        "Our team of clinicians and coaches specialize in conditions like Hashimoto’s and hypothyroidism. We combine labs, symptoms, and AI-assisted insights to create your care plan.",
      imageUrl: "/img/thyroid-clinic.jpg",
      alignment: "right",
      ctaText: "See How It Works",
      ctaLink: "/about-us",
    },
    {
      type: "text-image",
      heading: "You’re Not Alone in This",
      body:
        "Many patients struggle for years without answers. We aim to change that. Our care team walks with you, listens, and helps you reclaim your energy, sleep, and confidence.",
      imageUrl: "/img/thyroid-support.jpg",
      alignment: "left",
    },
  ],
};

async function uploadLandingPage() {
  try {
    await db.collection("pages").doc(slug).set(pageData, { merge: true });
    console.log(`✅ Page '${slug}' uploaded successfully.`);
  } catch (error) {
    console.error("❌ Failed to upload landing page:", error);
  }
}

uploadLandingPage();

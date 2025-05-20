import { doc, getDoc } from "firebase/firestore";
import { db } from "../utils/firebaseUtil";

export const fetchLandingPageConfig = async (slug: string) => {
  const ref = doc(db, "pages", slug);
  const snap = await getDoc(ref);

  if (!snap.exists()) throw new Error("Landing page not found");

  return snap.data();
};

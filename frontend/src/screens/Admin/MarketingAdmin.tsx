// src/screens/Admin/MarketingAdmin.tsx

import { useEffect, useState } from "react";
import { db } from "../../utils/firebaseUtil";
import {
  collection,
  getDocs,
  query,
  orderBy,
  Timestamp,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { Link } from "react-router-dom";
import { Navbar } from "../../components/Navbar/Navbar";
import { Footer } from "../../components/Footer/Footer";
import "./MarketingAdmin.css";

interface PageEntry {
  title: string;
  slug: string;
  status: "active" | "inactive";
  draft: boolean;
  createdAt: Timestamp;
}

const MarketingAdmin = (): React.JSX.Element => {
  const [pages, setPages] = useState<PageEntry[]>([]);

  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = async () => {
    const pagesRef = collection(db, "pages");
    const q = query(pagesRef, orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);

    const result: PageEntry[] = snapshot.docs.map((doc) => ({
      ...(doc.data() as PageEntry),
    }));

    setPages(result);
  };

  const handleDelete = async (slug: string) => {
    const confirmed = window.confirm(`Are you sure you want to delete "${slug}"?`);
    if (!confirmed) return;

    try {
      await deleteDoc(doc(db, "pages", slug));
      setPages((prev) => prev.filter((page) => page.slug !== slug));
    } catch (error) {
      console.error("Error deleting page:", error);
      alert("Failed to delete the page. Please try again.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="marketing-admin-container">
        <h1>Marketing Pages</h1>
        <Link to="/admin/marketing/new" className="btn btn-primary">
          + Create New Page
        </Link>

        <table className="marketing-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Slug</th>
              <th>Status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pages.map((page) => (
              <tr key={page.slug}>
                <td className="ellipsis-cell">{page.title}</td>
                <td className="ellipsis-cell">{page.slug}</td>
                <td>{page.status}</td>
                <td>{page.createdAt.toDate().toLocaleDateString()}</td>
                <td>
                  <Link to={`/admin/marketing/edit/${page.slug}`}>Edit</Link> |{" "}
                  <a
                    href={`/page/${page.slug}?preview=true`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Preview
                  </a>{" "}
                  |{" "}
                  <button
                    onClick={() => handleDelete(page.slug)}
                    className="delete-link"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Footer />
    </>
  );
};

export default MarketingAdmin;

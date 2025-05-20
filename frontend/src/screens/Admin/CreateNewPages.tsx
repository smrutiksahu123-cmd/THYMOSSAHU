import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Navbar } from "../../components/Navbar/Navbar";
import { Footer } from "../../components/Footer/Footer";
import { HeroImageBlock, HeroImageBlockProps } from "../../components/Blocks/HeroImageBlock";
import { CTABlock, CTABlockProps } from "../../components/Blocks/CTABlock";
import { db } from "../../utils/firebaseUtil";
import { doc, getDoc, setDoc, Timestamp } from "firebase/firestore";
import "./CreateNewPages.css";

const DEFAULT_HERO_IMAGE = "https://storage.googleapis.com/thymos-assets/landing-images/marketing_placeholder.png";

const CreateNewPages = (): React.JSX.Element => {
  const navigate = useNavigate();
  const { slug: paramSlug } = useParams<{ slug?: string }>();
  const isEditing = Boolean(paramSlug);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const [heroProps, setHeroProps] = useState<HeroImageBlockProps>({
    backgroundImage: DEFAULT_HERO_IMAGE,
  });

  const [ctaProps, setCtaProps] = useState<CTABlockProps>({
    headline: "Welcome",
    subheadline: "Join us today",
    ctaText: "Get Started",
    ctaLink: "/schedule",
    alignment: "center",
    headlineColor: "#000",
    subheadlineColor: "#444",
    ctaColor: "#ea6047",
    fontSizeHeadline: "2rem",
    fontSizeSubheadline: "1.25rem",
    fontSizeCTA: "1rem"
  });

  const autoGenerateSlug = (text: string) =>
    text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    setSlug(autoGenerateSlug(newTitle));
  };

  useEffect(() => {
    const loadPage = async () => {
      if (!paramSlug) return;

      try {
        const ref = doc(db, "pages", paramSlug);
        const snapshot = await getDoc(ref);
        if (!snapshot.exists()) return;

        const data = snapshot.data();
        if (!data || !Array.isArray(data.blocks)) return;

        setTitle(data.title || "");
        setSlug(data.slug || "");

        for (const block of data.blocks) {
          if (block.type === "hero-image") {
            setHeroProps(block.props as HeroImageBlockProps);
          } else if (block.type === "cta") {
            setCtaProps(block.props as CTABlockProps);
          }
        }
      } catch (err) {
        console.error("Error loading page for editing", err);
        setError("Failed to load page for editing.");
      }
    };

    loadPage();
  }, [paramSlug]);

  const handleFileUpload = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("slug", slug || "uploaded");
  
    const uploadUrl = import.meta.env.PROD
      ? "https://thymos-backend-1050188262416.us-west1.run.app/api/upload"
      : "/api/upload"; // Local proxy via Vite during development
  
    try {
      setUploading(true);
      const response = await fetch(uploadUrl, {
        method: "POST",
        body: formData,
      });
  
      const data = await response.json();
  
      if (response.ok && data.url) {
        setHeroProps((prev) => ({
          ...prev,
          backgroundImage: data.url,
        }));
      } else {
        setError(data.error || "Upload failed.");
      }
    } catch (err) {
      console.error("Upload failed:", err);
      setError("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };
  
  const savePage = async () => {
    if (!title || !slug) {
      setError("Title and slug are required.");
      return;
    }

    setSaving(true);
    const ref = doc(db, "pages", slug);

    if (!isEditing) {
      const existing = await getDoc(ref);
      if (existing.exists()) {
        setError("A page with this slug already exists.");
        setSaving(false);
        return;
      }
    }

    await setDoc(ref, {
      title,
      slug,
      blocks: [
        { id: "hero", type: "hero-image", props: heroProps },
        { id: "cta", type: "cta", props: ctaProps },
      ],
      status: "active",
      createdAt: isEditing ? Timestamp.fromDate(new Date()) : Timestamp.now(),
      updatedAt: Timestamp.now(),
    });

    navigate("/admin/marketing");
  };

  return (
    <>
      <Navbar />
      <div className="admin-container">
        <div className="editor-layout">
          <div className="editor-form">
            <h1>{isEditing ? "Edit Page" : "Create Page"}</h1>

            <label>Page Title</label>
            <input type="text" value={title} onChange={handleTitleChange} placeholder="Page Title" />

            <label>Slug</label>
            <input type="text" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="Slug" />

            <label>Hero Image URL</label>
            <input
              type="text"
              value={heroProps.backgroundImage}
              onChange={(e) =>
                setHeroProps({ ...heroProps, backgroundImage: e.target.value })
              }
              placeholder="https://your-image-url"
            />

            <label>Or Upload Hero Image</label>
            <label className="btn btn-secondary" style={{ display: 'inline-block', marginTop: '8px', cursor: 'pointer' }}>
              Upload Image
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.avif"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileUpload(file);
                }}
                style={{ display: 'none' }}
              />
            </label>
            {uploading && <p>Uploading...</p>}

            <label>CTA Headline</label>
            <div className="text-with-color">
              <input
                type="text"
                value={ctaProps.headline}
                onChange={(e) => setCtaProps({ ...ctaProps, headline: e.target.value })}
              />
              <input
                type="color"
                value={ctaProps.headlineColor}
                onChange={(e) => setCtaProps({ ...ctaProps, headlineColor: e.target.value })}
                className="color-swatch"
              />
            </div>

            <label>Headline Font Size</label>
            <select
              value={ctaProps.fontSizeHeadline || "2rem"}
              onChange={(e) => setCtaProps({ ...ctaProps, fontSizeHeadline: e.target.value })}
            >
              <option value="1.5rem">Small</option>
              <option value="2rem">Medium</option>
              <option value="3rem">Large</option>
            </select>

            <label>CTA Subheadline</label>
            <div className="text-with-color">
              <textarea
                value={ctaProps.subheadline}
                onChange={(e) => setCtaProps({ ...ctaProps, subheadline: e.target.value })}
              />
              <input
                type="color"
                value={ctaProps.subheadlineColor}
                onChange={(e) => setCtaProps({ ...ctaProps, subheadlineColor: e.target.value })}
                className="color-swatch"
              />
            </div>

            <label>Subheadline Font Size</label>
            <select
              value={ctaProps.fontSizeSubheadline || "1.25rem"}
              onChange={(e) => setCtaProps({ ...ctaProps, fontSizeSubheadline: e.target.value })}
            >
              <option value="1rem">Small</option>
              <option value="1.25rem">Medium</option>
              <option value="1.5rem">Large</option>
            </select>

            <label>CTA Text</label>
            <div className="text-with-color">
              <input
                type="text"
                value={ctaProps.ctaText}
                onChange={(e) => setCtaProps({ ...ctaProps, ctaText: e.target.value })}
              />
              <input
                type="color"
                value={ctaProps.ctaColor}
                onChange={(e) => setCtaProps({ ...ctaProps, ctaColor: e.target.value })}
                className="color-swatch"
              />
            </div>

            <label>CTA Font Size</label>
            <select
              value={ctaProps.fontSizeCTA || "1rem"}
              onChange={(e) => setCtaProps({ ...ctaProps, fontSizeCTA: e.target.value })}
            >
              <option value="0.8rem">Small</option>
              <option value="1rem">Medium</option>
              <option value="1.25rem">Large</option>
            </select>

            <label>CTA Link</label>
            <input
              type="text"
              value={ctaProps.ctaLink}
              onChange={(e) => setCtaProps({ ...ctaProps, ctaLink: e.target.value })}
              placeholder="/link-url"
            />

            <label>Text Alignment</label>
            <select
              value={ctaProps.alignment || "center"}
              onChange={(e) => setCtaProps({ ...ctaProps, alignment: e.target.value as "left" | "center" | "right" })}
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>

            <div className="button-row">
              <button onClick={savePage} disabled={saving} className="primary-button">
                {saving ? "Saving..." : isEditing ? "Update Page" : "Publish Page"}
              </button>
            </div>

            {error && <p className="error-message">{error}</p>}
          </div>

          <div className="preview-pane">
            <h3>Live Preview</h3>
            <div className="hero-preview-stack">
              <HeroImageBlock {...heroProps} />
              <div className="cta-overlay">
                <CTABlock {...ctaProps} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CreateNewPages;

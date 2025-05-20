// src/screens/Admin/CreateNewPage.tsx
import { useState } from "react";
import { Navbar } from "../../components/Navbar/Navbar";
import { Footer } from "../../components/Footer/Footer";
import { HeroBlock, HeroBlockProps } from "../../components/Blocks/HeroBlock";
import { TextBlock, TextBlockProps } from "../../components/Blocks/TextBlock";
import { ImageBlockProps } from "../../components/Blocks/ImageBlock";
import { Link, useNavigate } from "react-router-dom";
import { db } from "../../utils/firebaseUtil";
import { doc, getDoc, setDoc, Timestamp } from "firebase/firestore";
import "./CreateNewPage.css";

const CreateNewPage = (): React.JSX.Element => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [heroBlock, setHeroBlock] = useState<HeroBlockProps>({
    type: "hero",
    headline: "Welcome Headline",
    subheadline: "Supporting text here",
    ctaText: "Get Started",
    ctaLink: "/schedule",
    backgroundImage: "",
    headlineColor: "#000000",
    subheadlineColor: "#333333",
    ctaColor: "#ea6047",
    alignmentMode: "center",
    fontSizeHeadline: "2rem",
    fontSizeSubheadline: "1.25rem",
    fontSizeCTA: "1rem",
  });

  const [textBlock, setTextBlock] = useState<TextBlockProps>({
    heading: "About Our Practice",
    text: "We help people heal at the root level through holistic approaches.",
  });

  const [imageBlock, setImageBlock] = useState<ImageBlockProps>({
    imageUrl: "/img/marketing_placeholder.png",
    caption: "Thymos Health",
  });

  const autoGenerateSlug = (text: string) =>
    text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    setSlug(autoGenerateSlug(newTitle));
  };

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSlug(e.target.value);
  };

  const saveToFirestore = async (isDraft: boolean) => {
    if (!title || !slug) {
      setError("Title and slug are required.");
      return;
    }

    setSaving(true);
    setError(null);

    const pageRef = doc(db, "pages", slug);
    const existing = await getDoc(pageRef);

    if (existing.exists()) {
      setError("A page with this slug already exists.");
      setSaving(false);
      return;
    }

    try {
      const blocks = [
        { ...heroBlock, backgroundImage: imageBlock.imageUrl },
        textBlock,
      ];

      await setDoc(pageRef, {
        title,
        slug,
        blocks,
        status: isDraft ? "inactive" : "active",
        draft: isDraft,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });

      navigate("/admin/marketing");
    } catch (err) {
      setError("Error saving page. Please try again.");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="admin-container">
        <h1>Create New Landing Page</h1>
        <div className="editor-layout">
          <div className="editor-form">
            <label>Page Title</label>
            <input type="text" value={title} onChange={handleTitleChange} />

            <label>Slug</label>
            <input type="text" value={slug} onChange={handleSlugChange} />

            <h3>Hero Block</h3>

            <label>Headline</label>
            <div className="text-with-color">
              <input
                type="text"
                value={heroBlock.headline}
                onChange={(e) =>
                  setHeroBlock({ ...heroBlock, headline: e.target.value })
                }
              />
              <input
                type="color"
                value={heroBlock.headlineColor || "#000000"}
                onChange={(e) =>
                  setHeroBlock({ ...heroBlock, headlineColor: e.target.value })
                }
                className="color-swatch"
                
              />
            </div>
            <label>Headline Font Size</label>
            <select
              value={heroBlock.fontSizeHeadline || "2rem"}
              onChange={(e) =>
                setHeroBlock({ ...heroBlock, fontSizeHeadline: e.target.value })
              }
            >
              <option value="1.25rem">Small</option>
              <option value="2rem">Medium</option>
              <option value="3rem">Large</option>
            </select>

            <label>Subheadline</label>
            <div className="text-with-color">
              <input
                type="text"
                value={heroBlock.subheadline}
                onChange={(e) =>
                  setHeroBlock({ ...heroBlock, subheadline: e.target.value })
                }
              />
              <input
                type="color"
                value={heroBlock.subheadlineColor || "#333333"}
                onChange={(e) =>
                  setHeroBlock({ ...heroBlock, subheadlineColor: e.target.value })
                }
                className="color-swatch"
              />
            </div>
            <label>Subheadline Font Size</label>
            <select
              value={heroBlock.fontSizeSubheadline || "1.25rem"}
              onChange={(e) =>
                setHeroBlock({ ...heroBlock, fontSizeSubheadline: e.target.value })
              }
            >
              <option value="1rem">Small</option>
              <option value="1.25rem">Medium</option>
              <option value="1.5rem">Large</option>
            </select>

            <label>CTA Text</label>
            <div className="text-with-color">
              <input
                type="text"
                value={heroBlock.ctaText}
                onChange={(e) =>
                  setHeroBlock({ ...heroBlock, ctaText: e.target.value })
                }
              />
              <input
                type="color"
                value={heroBlock.ctaColor || "#ea6047"}
                onChange={(e) =>
                  setHeroBlock({ ...heroBlock, ctaColor: e.target.value })
                }
                className="color-swatch"
              />
            </div>
            <label>CTA Font Size</label>
            <select
              value={heroBlock.fontSizeCTA || "1rem"}
              onChange={(e) =>
                setHeroBlock({ ...heroBlock, fontSizeCTA: e.target.value })
              }
            >
              <option value="0.8rem">Small</option>
              <option value="1rem">Medium</option>
              <option value="1.25rem">Large</option>
            </select>

            <label>CTA Link</label>
            <input
              type="text"
              value={heroBlock.ctaLink}
              onChange={(e) =>
                setHeroBlock({ ...heroBlock, ctaLink: e.target.value })
              }
            />

            <label>Text Alignment</label>
            <select
              value={heroBlock.alignmentMode || "center"}
              onChange={(e) =>
                setHeroBlock({
                  ...heroBlock,
                  alignmentMode: e.target.value as "left" | "center" | "right",
                })
              }
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>

            <h3>Hero Background Image</h3>
            <label>Image URL</label>
            <input
              type="text"
              value={imageBlock.imageUrl}
              onChange={(e) =>
                setImageBlock({ ...imageBlock, imageUrl: e.target.value })
              }
            />
            <label>Caption</label>
            <input
              type="text"
              value={imageBlock.caption || ""}
              onChange={(e) =>
                setImageBlock({ ...imageBlock, caption: e.target.value })
              }
            />

            <h3>Text Block</h3>
            <label>Heading</label>
            <input
              type="text"
              value={textBlock.heading}
              onChange={(e) =>
                setTextBlock({ ...textBlock, heading: e.target.value })
              }
            />
            <label>Text</label>
            <textarea
              value={textBlock.text}
              onChange={(e) =>
                setTextBlock({ ...textBlock, text: e.target.value })
              }
            />

            <div className="button-row">
            <button
                className="btn btn-secondary"
                onClick={() => saveToFirestore(true)}
                disabled={saving}
            >
<button className="btn btn-secondary">
  <span style={{ fontSize: "1rem", marginRight: "0.5rem" }}>💾</span> Save Draft
</button>            </button>
            <button
                className="btn btn-primary"
                onClick={() => saveToFirestore(false)}
                disabled={saving}
            >
                🚀 Publish
            </button>
            </div>

            {error && <p style={{ color: "red" }}>{error}</p>}
          </div>

          <div className="preview-pane">
            <h3>Live Preview</h3>
            <div className="page-preview-wrapper">
                <HeroBlock
                {...{
                    ...heroBlock,
                    backgroundImage: imageBlock.imageUrl,
                }}
                />
                <TextBlock {...textBlock} />
            </div>
            </div>
        </div>
        <Link to="/admin/marketing">← Back to Admin</Link>
      </div>
      <Footer />
    </>
  );
};

export default CreateNewPage;

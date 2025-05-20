import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../utils/firebaseUtil";
import { Navbar } from "../../components/Navbar/Navbar";
import { Footer } from "../../components/Footer/Footer";
import { HeroImageBlock } from "../../components/Blocks/HeroImageBlock";
import { CTABlock } from "../../components/Blocks/CTABlock";
import "./DynamicLandingPage.css";

interface HeroImageBlockProps {
  backgroundImage: string;
}

interface CTABlockProps {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaLink: string;
  alignment: "left" | "center" | "right";
  headlineColor: string;
  subheadlineColor: string;
  ctaColor: string;
}

type BlockData =
  | { id: string; type: "hero-image"; props: HeroImageBlockProps }
  | { id: string; type: "cta"; props: CTABlockProps };

const DynamicLandingPage = (): React.JSX.Element => {
  const { slug } = useParams<{ slug: string }>();
  const [blocks, setBlocks] = useState<BlockData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPage = async () => {
      try {
        if (!slug) return;
        const ref = doc(db, "pages", slug);
        const snapshot = await getDoc(ref);

        if (!snapshot.exists()) {
          setError("Page not found");
          return;
        }

        const data = snapshot.data();
        if (!data.blocks || !Array.isArray(data.blocks)) {
          setError("Invalid page structure");
          return;
        }

        setBlocks(data.blocks as BlockData[]);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to load page";
        console.error("Error loading page:", err);
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    loadPage();
  }, [slug]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="error-message">{error}</div>;

  const heroBlock = blocks.find(b => b.type === "hero-image") as BlockData & { type: "hero-image" };
  const ctaBlock = blocks.find(b => b.type === "cta") as BlockData & { type: "cta" };

  return (
    <>
      <Navbar />
      <div  className="dynamic-landing-container">
        <div className="hero-preview-stack">
            {heroBlock && <HeroImageBlock {...heroBlock.props} />}
            {ctaBlock && (
            <div className="cta-overlay">
                <CTABlock {...ctaBlock.props} />
            </div>
            )}
        </div>
        </div>
      <Footer />
    </>
  );
};

export default DynamicLandingPage;

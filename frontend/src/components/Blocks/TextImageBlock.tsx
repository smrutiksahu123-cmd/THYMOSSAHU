// src/components/Blocks/TextImageBlock.tsx

import "./TextImageBlock.css";

interface TextImageBlockProps {
  heading: string;
  body: string;
  imageUrl?: string;
  alignment?: "left" | "right";
  ctaText?: string;
  ctaLink?: string;
}

export const TextImageBlock = ({
  heading,
  body,
  imageUrl,
  alignment = "left",
  ctaText,
  ctaLink,
}: TextImageBlockProps): React.JSX.Element => {
  const isLeftAligned = alignment === "left";

  return (
    <section className={`text-image-block ${isLeftAligned ? "left" : "right"}`}>
      {imageUrl && (
        <div className="image-container">
          <img src={imageUrl} alt={heading} />
        </div>
      )}
      <div className="text-container">
        <h2>{heading}</h2>
        <p>{body}</p>
        {ctaText && ctaLink && (
          <a href={ctaLink} className="cta-button">
            {ctaText}
          </a>
        )}
      </div>
    </section>
  );
};

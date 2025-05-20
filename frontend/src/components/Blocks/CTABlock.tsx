// src/components/Blocks/CTABlock.tsx

export interface CTABlockProps {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaLink: string;
  alignment: "left" | "center" | "right";
  headlineColor?: string;
  subheadlineColor?: string;
  ctaColor?: string;
  fontSizeHeadline?: string;
  fontSizeSubheadline?: string;
  fontSizeCTA?: string;
}

export const CTABlock = ({
  headline,
  subheadline,
  ctaText,
  ctaLink,
  alignment,
  headlineColor = "#000",
  subheadlineColor = "#444",
  ctaColor = "#ea6047",
  fontSizeHeadline = "2rem",
  fontSizeSubheadline = "1.25rem",
  fontSizeCTA = "1rem",
}: CTABlockProps) => {
  return (
    <div className={`cta-block ${alignment}`} style={{ textAlign: alignment }}>
      <h1
        style={{
          color: headlineColor,
          fontSize: fontSizeHeadline,
          marginBottom: "0.5rem",
          whiteSpace: "pre-line",
        }}
      >
        {headline}
      </h1>
      <p
        style={{
          color: subheadlineColor,
          fontSize: fontSizeSubheadline,
          marginBottom: "1rem",
          whiteSpace: "pre-line",
        }}
      >
        {subheadline}
      </p>
      <a
        href={ctaLink}
        style={{
          backgroundColor: ctaColor,
          fontSize: fontSizeCTA,
          padding: "10px 20px",
          color: "#fff",
          textDecoration: "none",
          borderRadius: "6px",
          fontWeight: "bold",
          display: "inline-block",
        }}
      >
        {ctaText}
      </a>
    </div>
  );
};

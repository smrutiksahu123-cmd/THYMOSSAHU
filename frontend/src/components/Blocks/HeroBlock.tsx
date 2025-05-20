// src/components/Blocks/HeroBlock.tsx
import React from "react";
import "./HeroBlock.css";

export interface HeroBlockProps {
  type: "hero";
  headline: string;
  subheadline?: string;
  ctaText?: string;
  ctaLink?: string;
  backgroundImage?: string;
  headlineColor?: string;
  subheadlineColor?: string;
  ctaColor?: string;
  alignmentMode?: "left" | "center" | "right";
  fontSizeHeadline?: string;
  fontSizeSubheadline?: string;
  fontSizeCTA?: string;
  isPreview?: boolean; // Optional: tells us whether we're in the preview pane
}

export const HeroBlock = ({
  headline,
  subheadline,
  ctaText,
  ctaLink,
  backgroundImage,
  headlineColor = "#000000",
  subheadlineColor = "#333333",
  ctaColor = "#ea6047",
  alignmentMode = "center",
  fontSizeHeadline = "2rem",
  fontSizeSubheadline = "1.25rem",
  fontSizeCTA = "1rem",
  isPreview = false,
}: HeroBlockProps): React.JSX.Element => {
  return (
    <div
      className={`hero-block ${alignmentMode}`}
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height: isPreview ? "100%" : "100vh", // Key difference
        minHeight: isPreview ? "unset" : "100vh", // Prevent overriding preview
      }}
          >
      <div className="hero-content">
        <div className="hero-text">
          <h1 style={{ color: headlineColor, fontSize: fontSizeHeadline }}>
            {headline}
          </h1>
          {subheadline && (
            <p
              className="subheadline"
              style={{ color: subheadlineColor, fontSize: fontSizeSubheadline }}
            >
              {subheadline}
            </p>
          )}
        </div>
        {ctaText && ctaLink && (
          <a
            href={ctaLink}
            className="cta-button"
            style={{
              backgroundColor: ctaColor,
              fontSize: fontSizeCTA,
              padding: "10px 20px",
            }}
          >
            {ctaText}
          </a>
        )}
      </div>
    </div>
  );
};

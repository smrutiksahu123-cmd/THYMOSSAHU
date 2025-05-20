// src/components/Blocks/HeroImageBlock.tsx

export interface HeroImageBlockProps {
    backgroundImage: string;
  }
  
  export const HeroImageBlock = ({ backgroundImage }: HeroImageBlockProps) => {
    return (
      <div
        className="hero-image-block"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          width: "100%",
          aspectRatio: "16 / 9", // <-- Key change
          borderTopLeftRadius: "8px",
          borderTopRightRadius: "8px",
        }}
      />
    );
  };
  
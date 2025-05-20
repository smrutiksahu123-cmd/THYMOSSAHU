
export type ImageBlockProps = {
  imageUrl: string;
  caption?: string;
};

export const ImageBlock = ({ imageUrl, caption }: ImageBlockProps) => (
  <div className="image-block">
    <img src={imageUrl} alt={caption || "Image"} style={{ maxWidth: "100%" }} />
    {caption && <p className="caption">{caption}</p>}
  </div>
);

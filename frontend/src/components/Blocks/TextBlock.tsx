
export type TextBlockProps = {
  heading: string;
  text: string;
};

export const TextBlock = ({ heading, text }: TextBlockProps) => (
  <div className="text-block">
    <h2>{heading}</h2>
    <p>{text}</p>
  </div>
);

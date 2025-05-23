// screens/Diseases/DiseaseDetail.tsx
import React, {useState} from 'react';
import { Navbar } from "../../components/Navbar/Navbar";
import { Footer } from "../../components/Footer/Footer";
import './DiseaseDetail.css'; // Optional: for styling

type ResearchLink = {
  title: string;
  url: string;
  year: string;
};

type DiseaseDetailProps = {
  name: string;
  description: string;
  image: string;
  details: { [section: string]: string };
  researchLinks?: ResearchLink[];
};



const DiseaseDetail: React.FC<DiseaseDetailProps> = ({
  name,
  description,
  image,
  details,
  researchLinks = [],
}) => {
  const [imageError, setImageError] = useState(false);

  function toTitleCase(str: string): string {
    return str
      .toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase());
  }
  
  

  return (
    <div className="disease-detail-page">
      <Navbar />
      <main className="disease-detail-main">
        <section className="disease-hero">
        <h1>{toTitleCase(name)}</h1>
        {image && !imageError && (
            <img
                src={image}
                alt={name}
                className="disease-image"
                loading = "lazy"
                onError={() => setImageError(true)}
            />
            )}
          
            <p className="disease-description">{description}</p>
        </section>

        {Object.entries(details).map(([section, content]) => (
          <article key={section} className="disease-section">
            <h2>{section}</h2>
            <p>{content}</p>
          </article>
        ))}

        {researchLinks.length > 0 && (
          <section className="disease-research">
            <h2>Recent Research</h2>
            <ul>
              {researchLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.title} ({link.year})
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default React.memo(DiseaseDetail);


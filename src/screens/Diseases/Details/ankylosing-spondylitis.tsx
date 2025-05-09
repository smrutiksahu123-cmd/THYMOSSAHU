import React , { useState }from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const AnkylosingSpondylitis: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "Ankylosing spondylitis";
  const image = "/img/diseases/ankylosing-spondylitis.png";
  const description =
    "A chronic form of arthritis that causes inflammation of the joints and over time can cause some of the vertebrae of the spine to fuse.";

  const details = {
    "Common Symptoms":
      "Inflammation, pain, and stiffness in the shoulders, hips, ribs, heels, and small joints of the hands and feet, pain, stiffness, and inflammation in other joints, difficulty taking deep breaths if the joints connecting the ribs are affected, feeling fatigued, loss of appetite and weight loss, skin rashes, and abdominal pain and loose bowel movements. In rare cases, swelling or irritation of the eye and vision changes can occur, and in even more rare cases, the lungs and heart can be affected.",
    "Coexisting Diseases and Conditions":
      "Psoriasis, osteoporosis, Crohn’s disease, and ulcerative colitis.",
    "Risk Factors and Prevalence":
      "If you have family members with AS, you are at a higher risk of having AS, too. Age, sex, and coexisting autoimmune diseases can also play a role in increasing risk. Symptoms of AS have typically been shown to develop before the age of 45 and affect males more often than females. In addition, people who have psoriasis, Crohn’s disease, and ulcerative colitis may be more likely to develop the disease.",
    "Read More":
      "Justin’s Story: Braving the Sacrifices That Come with Chronic Illness. Living with an autoimmune disease is difficult, even when you have a strong support system. This autoimmune story is shared from the perspective of Justin’s mother, Katrina, who has been caring for her son since his ankylosing spondylitis diagnosis. Guided by faith and a mother’s love, Katrina continues to advocate for her son. Here, she reflects on Justin’s battle with debilitating illness, his eventual diagnosis, and the many sacrifices made along the way.",
  };

  const research = [
    {
      title:
        "Role of the microbiome and its metabolites in ankylosing spondylitis",
      link: "https://pubmed.ncbi.nlm.nih.gov/36311749/",
      year: "2022",
    },
    {
      title:
        "Prevalence of sleep disturbance in patients with ankylosing spondylitis: a systematic review and meta-analysis",
      link: "https://pubmed.ncbi.nlm.nih.gov/37468951/",
      year: "2023",
    },
    {
      title:
        "Differentially expressed protein-coding genes in ankylosing spondylitis: Emerging insights into pathogenesis and therapeutic approaches",
      link: "https://pubmed.ncbi.nlm.nih.gov/37403943/",
      year: "2023",
    },
    {
      title:
        "Frontiers of ankylosing spondylitis research: an analysis from the top 100 most influential articles in the field",
      link: "https://pubmed.ncbi.nlm.nih.gov/37278932/",
      year: "2023",
    },
  ];

  return (
    <div className="disease-detail-page">
      <Navbar />
      <main className="disease-detail-main">
        <section className="disease-hero">
          <h1>{name}</h1>
          {image && !imageError && (
            <img
                src={image}
                alt={name}
                className="disease-image"
                onError={() => setImageError(true)}
            />
            )}

          <p className="disease-description">{description}</p>
        </section>

        {Object.entries(details).map(([heading, content]) => (
          <section className="disease-section" key={heading}>
            <h2>{heading}</h2>
            <p>{content}</p>
          </section>
        ))}

        <section className="disease-section disease-research">
          <h2>Recent Research</h2>
          <ul>
            {research.map(({ title, link, year }) => (
              <li key={link}>
                <a href={link} target="_blank" rel="noopener noreferrer">
                  {title}
                </a>{" "}
                ({year})
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AnkylosingSpondylitis;

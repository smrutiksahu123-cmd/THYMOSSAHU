// generateDiseasePages.mjs
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Helpers for resolving paths
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Paths
const jsonPath = path.join(__dirname, "../../public/autoimmune_diseases.json");
const outputDir = path.join(__dirname, "../screens/Diseases/Details");

// Read and parse JSON
const data = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));

// Utility to convert slug to CamelCase file/component name
function toCamelCase(slug) {
  return slug
    .split("-")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");
}

// Loop through diseases
data.forEach(disease => {
  const { name, slug, description, image, details, research = [] } = disease;
  const componentName = toCamelCase(slug);
  const filename = `${componentName}.tsx`;
  const filePath = path.join(outputDir, filename);

  // Skip if file exists => to generate only specific new ones; 
  // Comment to regenerate all, but be careful to account for some changes that should be
  // incorporated post generation
  if (fs.existsSync(filePath)) {
    console.log(`Skipping existing file: ${filename}`);
    return;
  }

  const detailsBlock = Object.entries(details)
    .map(
      ([heading, content]) =>
        `<section className="disease-section" key="${heading}">
            <h2>${heading}</h2>
            <p>${content}</p>
        </section>`
    )
    .join("\n\n");

  const researchBlock =
    research.length > 0
      ? `
        <section className="disease-section disease-research">
            <h2>Recent Research</h2>
            <ul>
                ${research
                  .map(
                    ({ title, link, year }) =>
                      `<li><a href="${link}" target="_blank" rel="noopener noreferrer">${title}</a> (${year})</li>`
                  )
                  .join("\n")}
            </ul>
        </section>`
      : "";

  const content = `import React, { useState } from "react";
import { Navbar } from "../../../components/Navbar/Navbar";
import { Footer } from "../../../components/Footer/Footer";
import "../DiseaseDetail.css";

export const ${componentName}: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const name = "${name.replace(/"/g, '\\"')}";
  const image = "${image}";
  const description = \`${description.replace(/`/g, "\\`")}\`;

  return (
    <div className="disease-detail-page">
      <Navbar />
      <main className="disease-detail-main">
        <section className="disease-hero">
          <div className="back-link">
            <a href="/conditions" className="back-to-list">
              ← Back to Disease List
            </a>
          </div>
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

        ${detailsBlock}

        ${researchBlock}
      </main>
      <Footer />
    </div>
  );
};

export default ${componentName};
`;

  fs.writeFileSync(filePath, content.trim());
  console.log(`✅ Generated: ${filename}`);
});

console.log("🎉 Done generating disease detail pages.");

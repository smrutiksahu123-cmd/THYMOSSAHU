import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// === Setup paths ===
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.join(__dirname, "../../public/rare_chronic.json");
const outputDir = path.join(__dirname, "../screens/Diseases/Details/Chronic");

const json = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

// === Helper: format slug to PascalCase for React component ===
const formatComponentName = (slug) =>
  slug
    .replace(/[^a-zA-Z0-9]/g, " ")
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");

// === Helper: normalize bullets like *, •, – to "-" ===
const normalizeBullet = (line) =>
  line.replace(/^[\*\•‣➤●▪‒–]+/, "-").trim();

// === Renderer: convert content string to JSX-safe HTML ===
const renderContentBlock = (content) => {
  const seen = new Set();
  const lines = content
    .split("\n")
    .map((line) => normalizeBullet(line.trim()))
    .filter((line) => {
      const key = line.replace(/^-\s*/, ""); // normalize for comparison
      const isUnique = key && !seen.has(key);
      if (isUnique) seen.add(key);
      return isUnique;
    });

  const blocks = [];
  let currentList = [];

  for (const line of lines) {
    if (/^-\s+/.test(line)) {
      currentList.push(line.replace(/^-+\s*/, "").trim());
    } else {
      if (currentList.length > 0) {
        blocks.push(
          "<ul>" + currentList.map((li) => `<li>${li}</li>`).join("\n") + "</ul>"
        );
        currentList = [];
      }
      blocks.push(`<p>${line}</p>`);
    }
  }

  if (currentList.length > 0) {
    blocks.push(
      "<ul>" + currentList.map((li) => `<li>${li}</li>`).join("\n") + "</ul>"
    );
  }

  return blocks.join("\n");
};

// === Main Loop ===
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

json.forEach((entry) => {
  const { name, slug, details = {} } = entry;
  const ComponentName = formatComponentName(slug);
  const filename = path.join(outputDir, `${ComponentName}.tsx`);

  const renderedSections = Object.entries(details)
    .map(
      ([heading, content]) => `
        <section className="disease-section">
          <h2>${heading}</h2>
          ${renderContentBlock(content)}
        </section>
      `
    )
    .join("\n");

  const tsxContent = `import React from "react";
import { Navbar } from "../../../../components/Navbar/Navbar";
import { Footer } from "../../../../components/Footer/Footer";
import "../../ChronicDiseaseDetail.css";

export const ${ComponentName} = (): React.JSX.Element => {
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
          <h1>${name}</h1>
        </section>

        ${renderedSections || `<p>No information available.</p>`}
      </main>
      <Footer />
    </div>
  );
};

export default ${ComponentName};
`;

  fs.writeFileSync(filename, tsxContent.trim());
  console.log(`✅ Created ${filename}`);
});

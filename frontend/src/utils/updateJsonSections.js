import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Setup paths
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// === CONFIG: Change filename here ===
const inputFile = "all_diseases.json";
const inputPath = path.join(__dirname, "../../public", inputFile);

// Load JSON data
const json = JSON.parse(fs.readFileSync(inputPath, "utf-8"));

// Replacement string
const replacement = `To learn exactly what you need to do to prevent and reverse complications associated with your condition, work with Thymos Health, the nation’s leading experts in integrative functional medicine. We combine the best in Eastern and Western Medicine to understand the root causes of diseases and provide personalized treatment plans that drive quick and effective results. By caring for the whole person, rather than a series of isolated organ systems, we help you heal and improve your healthspan (quality of life) and lifespan (quantity of life).`;

// Replace sections except for slug === "gerd-acid-reflux"
json.forEach((entry) => {
  if (entry.slug === "gerd-acid-reflux") return;

  if (entry.details) {
    for (const key in entry.details) {
      const normalizedKey = key.trim().toLowerCase();
      if (
        normalizedKey === "make the change" ||
        normalizedKey === "guaranteed results"
      ) {
        entry.details[key] = replacement;
      }
    }
  }
});

// Save updated file
const outputPath = path.join(__dirname, "../../public", inputFile.replace(".json", ".updated.json"));
fs.writeFileSync(outputPath, JSON.stringify(json, null, 2));
console.log(`✅ Updated file written to: ${outputPath}`);

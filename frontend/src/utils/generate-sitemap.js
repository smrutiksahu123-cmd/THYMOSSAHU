import fs from "fs";
import path from "path";

// Load route sources
const autoJson = JSON.parse(fs.readFileSync("public/autoimmune_diseases.json", "utf-8"));
const chronicJson = JSON.parse(fs.readFileSync("public/rare_chronic.json", "utf-8"));

// Base domain
const BASE_URL = "https://thymoshealth.com";

// Static pages to include
const staticRoutes = [
  "/",
  "/about-us",
  "/how-we-work",
  "/our-approach",
  "/conditions",
  "/member"
];

// Generate XML entries
const routeToXml = (url) => `
  <url>
    <loc>${BASE_URL}${url}</loc>
  </url>`;

const allRoutes = [
  ...staticRoutes,
  ...autoJson.map(d => `/diseases/${d.slug}`),
  ...chronicJson.map(d => `/diseases/${d.slug}`)
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset 
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes.map(routeToXml).join("\n")}
</urlset>`;

// Write to public/sitemap.xml
fs.writeFileSync("public/sitemap.xml", xml.trim());
console.log("✅ sitemap.xml generated.");

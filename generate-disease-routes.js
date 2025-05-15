//use this to generate lazy disease routes from the json files
// update the jscon files to remove any routes you don't want to generate or add new routes
// jscon files were scraped using a python scraper in the karaoke app :+)

import fs from "fs";
import path from "path";

const autoimmunePath = path.resolve("public/autoimmune_diseases.json");
const chronicPath = path.resolve("public/rare_chronic.json");
const outputPath = path.resolve("src/routes/DiseaseRoutes.lazy.tsx");

const autoimmune = JSON.parse(fs.readFileSync(autoimmunePath, "utf-8"));
const chronic = JSON.parse(fs.readFileSync(chronicPath, "utf-8"));

const toPascalCase = (slug) =>
  slug
    .split("-")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");

// Header
const header = `
import React, { lazy, Suspense } from "react";
import { Route } from "react-router-dom";
`;

const imports = [];
const routes = [];

// Autoimmune diseases
autoimmune.forEach(({ name, slug }) => {
  const componentName = toPascalCase(slug);
  const importPath = `../screens/Diseases/Details/${componentName}`;

  imports.push(`const ${componentName} = lazy(() => import("${importPath}"));`);
  routes.push(`  <Route path="/diseases/${slug}" element={
    <Suspense fallback={<div>Loading ${name}...</div>}>
      <${componentName} />
    </Suspense>
  } />`);
});

// Chronic diseases
chronic.forEach(({ name, slug }) => {
  const componentName = toPascalCase(slug);
  const importPath = `../screens/Diseases/Details/Chronic/${componentName}`;

  imports.push(`const ${componentName} = lazy(() => import("${importPath}"));`);
  routes.push(`  <Route path="/diseases/${slug}" element={
    <Suspense fallback={<div>Loading ${name}...</div>}>
      <${componentName} />
    </Suspense>
  } />`);
});

// Final content
const fileContent = `${header}
${imports.join("\n")}

const diseaseRoutes = [
${routes.join(",\n")}
];

export default diseaseRoutes;
`;

fs.writeFileSync(outputPath, fileContent);
console.log(`✅ Lazy-loaded diseaseRoutes written to ${outputPath}`);

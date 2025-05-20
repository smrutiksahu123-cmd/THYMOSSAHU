// refactor-img-tags.js (AVIF + WebP srcSet support)
// after the images have been optimized to generate the compressed and smaller versions, this can be run
// node refactor-img-tags.js --dry-run for test run without changes
// node refactor-img-tags.js --apply to apply changes and generate bak files
// node refactor-img-tags.js --reverse changes from bak files
// node refactor-img-tags.js --cleanup to remove bak files once the changes are verified





import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MODE = process.argv.includes("--apply")
  ? "apply"
  : process.argv.includes("--reverse")
  ? "reverse"
  : process.argv.includes("--cleanup")
  ? "cleanup"
  : "dry-run";

const MANIFEST_FILE = path.join(__dirname, ".imgopt-manifest.json");
const ROOT = path.resolve("src");

if (!fs.existsSync(MANIFEST_FILE) && MODE !== "reverse" && MODE !== "cleanup") {
  console.error("❌ Missing .imgopt-manifest.json");
  process.exit(1);
}

if (MODE === "reverse") {
  console.log("♻️ Reversing .tsx files from backups...");
  const restoreBakFiles = (dir) => {
    fs.readdirSync(dir).forEach((file) => {
      const full = path.join(dir, file);
      if (fs.statSync(full).isDirectory()) return restoreBakFiles(full);
      if (file.endsWith(".tsx.bak")) {
        const original = full.replace(/\.bak$/, "");
        fs.copyFileSync(full, original);
        console.log(`↩ Restored: ${original}`);
      }
    });
  };
  restoreBakFiles(ROOT);
  console.log("✅ Reversal complete.");
  process.exit(0);
}

if (MODE === "cleanup") {
  console.log("🧹 Removing all .tsx.bak backup files...");
  const cleanupBakFiles = (dir) => {
    fs.readdirSync(dir).forEach((file) => {
      const full = path.join(dir, file);
      if (fs.statSync(full).isDirectory()) return cleanupBakFiles(full);
      if (file.endsWith(".tsx.bak")) {
        fs.unlinkSync(full);
        console.log(`🗑️ Deleted: ${full}`);
      }
    });
  };
  cleanupBakFiles(ROOT);
  console.log("✅ Cleanup complete.");
  process.exit(0);
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST_FILE));

console.log(`📦 Mode: ${MODE}\n`);

const processFile = (filePath) => {
  const content = fs.readFileSync(filePath, "utf-8");
  let modified = false;

  const updated = content.replace(
    /<img([^>]*?)src="(\/img\/[^".]+\.(png|jpg|jpeg))"([^>]*?)>/g,
    (match, beforeSrc, srcPath, _ext, afterSrc) => {
      const fileName = path.basename(srcPath);
      const entry = manifest[fileName];
      if (!entry || !entry.optimized || match.includes("srcSet=")) return match;

      const avif = entry.optimized.avif?.path?.replace('public', '') || null;
      const webp = entry.optimized.webp?.path?.replace('public', '') || null;
      if (!webp && !avif) return match;

      const srcSet = [
        avif ? `${avif} type=\"image/avif\"` : null,
        webp ? `${webp} type=\"image/webp\"` : null
      ].filter(Boolean);

      const fallback = `<img${beforeSrc}src=\"${srcPath}\"${afterSrc}>`;

      if (avif || webp) {
        const sources = [
          avif ? `<source srcSet=\"${avif}\" type=\"image/avif\" />` : '',
          webp ? `<source srcSet=\"${webp}\" type=\"image/webp\" />` : ''
        ].filter(Boolean).join('\n        ');

        const picture = `<picture>\n        ${sources}\n        ${fallback}\n      </picture>`;
        modified = true;
        console.log(`💡 ${filePath}\n   ↳ Replacing: ${srcPath}\n   ↳ With AVIF/WebP fallback block\n`);
        return picture;
      }
      return match;
    }
  );

  if (modified && MODE === "apply") {
    fs.copyFileSync(filePath, filePath + ".bak");
    fs.writeFileSync(filePath, updated);
    console.log(`   ✅ Applied + backup: ${filePath}.bak\n`);
  } else if (modified && MODE === "dry-run") {
    console.log("   💬 Dry-run only — no changes written\n");
  }
};

const scanFiles = (dir) => {
  fs.readdirSync(dir).forEach((file) => {
    const full = path.join(dir, file);
    if (fs.statSync(full).isDirectory()) {
      scanFiles(full);
    } else if (file.endsWith(".tsx")) {
      processFile(full);
    }
  });
};

scanFiles(ROOT);

if (MODE === "dry-run") {
  console.log("🧪 Dry run complete — no changes written.\n");
}

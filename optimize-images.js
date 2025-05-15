// optimize-images.js
// Use this utility to generate webp and avif images for any existing images in jpg or png formats
// the .imgopt-config.json can be used to customize the size reductions etc
// the .imgopt-manifest.json stores all the changes made and can be used to review what all conversions have been done
// node refactor-img-tags.js --dry-run command can be used to dry run all potential changes
// node refactor-img-tags.js makes all changes
// node refactor-img-tags.js --force runs even when the optimization was done before
// empty the manifest file to {} if needing to start with a clean slate

// then use the refactor-img-tags.js to refactor regular image tags into picture tags that have webp and avif fallbacks

import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CONFIG_FILE = path.join(__dirname, '.imgopt-config.json');
const MANIFEST_FILE = path.join(__dirname, '.imgopt-manifest.json');
const IMG_DIR = path.join(__dirname, 'public/img');
const DRY_RUN = process.argv.includes('--dry-run');
const FORCE = process.argv.includes('--force');

if (!fs.existsSync(CONFIG_FILE)) {
  console.error('❌ Missing config file: .imgopt-config.json');
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(CONFIG_FILE));
let manifest = fs.existsSync(MANIFEST_FILE) ? JSON.parse(fs.readFileSync(MANIFEST_FILE)) : {};

const getDimensions = async (file) => {
  try {
    const metadata = await sharp(file).metadata();
    return { width: metadata.width, height: metadata.height };
  } catch {
    return { width: 0, height: 0 };
  }
};

const getAllImages = (dir) => {
  return fs.readdirSync(dir).flatMap(file => {
    const full = path.join(dir, file);
    if (fs.statSync(full).isDirectory()) return getAllImages(full);
    if (!/\.(jpg|jpeg|png)$/i.test(file)) return [];
    return [full];
  });
};

const optimizeImage = async (file) => {
  const filename = path.basename(file);
  if (!manifest[filename]) manifest[filename] = {};

  const { width, height } = await getDimensions(file);
  const newWidth = width > config.maxWidth ? config.maxWidth : width;
  const resizeOptions = width > config.maxWidth ? { width: newWidth } : {};

  for (const format of config.formats) {
    const outFile = file.replace(/\.(jpg|jpeg|png)$/i, `.${format}`);
    const alreadyDone = manifest[filename].optimized?.[format]?.path && !FORCE;
    if (fs.existsSync(outFile) && alreadyDone) continue;

    if (DRY_RUN) {
      console.log(`💡 Would convert ${filename} to ${format.toUpperCase()} at ${newWidth}w`);
    } else {
      await sharp(file)
        .resize(resizeOptions)
        .toFormat(format, { quality: config.quality })
        .toFile(outFile);

      const newStats = fs.statSync(outFile);
      const oldStats = fs.statSync(file);

      manifest[filename].originalSize = oldStats.size;
      manifest[filename].originalDims = `${width}x${height}`;

      if (!manifest[filename].optimized) manifest[filename].optimized = {};

      manifest[filename].optimized[format] = {
        path: path.relative(__dirname, outFile).replace(/\\/g, '/'),
        size: newStats.size,
        dims: `${newWidth}x${Math.round((height * newWidth) / width)}`,
        date: new Date().toISOString()
      };

      console.log(`✅ Optimized ${filename} → ${path.basename(outFile)} (${format.toUpperCase()})`);
    }
  }
};

const run = async () => {
  const images = getAllImages(IMG_DIR);
  for (const img of images) {
    await optimizeImage(img);
  }

  if (!DRY_RUN) {
    fs.writeFileSync(MANIFEST_FILE, JSON.stringify(manifest, null, 2));
    console.log(`\n📦 Manifest updated: .imgopt-manifest.json`);
  } else {
    console.log(`\n🧪 Dry run complete — no files written.`);
  }
};

run();

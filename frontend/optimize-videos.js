// optimize-videos.js
// Converts video files (e.g., .mp4) into .webm using ffmpeg-static,
// and falls back to .compressed.mp4 if webm conversion fails.

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import ffmpegPath from 'ffmpeg-static';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const VIDEO_DIR = path.join(__dirname, 'public/img'); // Adjust as needed
const SUPPORTED_EXTENSIONS = ['.mp4', '.mov', '.avi', '.mkv'];

const getAllVideoFiles = (dir) => {
  return fs.readdirSync(dir).flatMap(file => {
    const full = path.join(dir, file);
    if (fs.statSync(full).isDirectory()) return getAllVideoFiles(full);
    const ext = path.extname(file).toLowerCase();
    return SUPPORTED_EXTENSIONS.includes(ext) ? [full] : [];
  });
};

const convertVideo = (inputPath, fallback = false) => {
  const ext = path.extname(inputPath);
  const base = inputPath.slice(0, -ext.length);
  const outputPath = fallback ? `${base}.compressed.mp4` : `${base}.webm`;

  if (fs.existsSync(outputPath)) {
    console.log(`⚠️ Skipping (already exists): ${path.basename(outputPath)}`);
    return;
  }

  const command = fallback
    ? `"${ffmpegPath}" -i "${inputPath}" -vcodec libx264 -crf 28 -preset slow -acodec aac "${outputPath}"`
    : `"${ffmpegPath}" -i "${inputPath}" -c:v libvpx-vp9 -b:v 1M -c:a libopus "${outputPath}"`;

  try {
    execSync(command, { stdio: 'inherit' });
    console.log(`✅ Converted to ${fallback ? 'compressed.mp4' : 'webm'}: ${path.basename(outputPath)}`);
  } catch (err) {
    if (!fallback) {
      console.warn(`⚠️ Failed .webm conversion for ${path.basename(inputPath)}. Retrying as .mp4...`);
      convertVideo(inputPath, true);
    } else {
      console.error(`❌ Failed to convert ${path.basename(inputPath)} even as fallback:`, err.message);
    }
  }
};

const run = () => {
  const videoFiles = getAllVideoFiles(VIDEO_DIR);
  if (videoFiles.length === 0) {
    console.log('No supported video files found.');
    return;
  }

  console.log(`🎬 Found ${videoFiles.length} video(s). Starting conversion...`);
  videoFiles.forEach(file => convertVideo(file));
};

run();

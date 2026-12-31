// One-off asset pipeline: resizes/compresses raw camera-original photos from
// source-assets/ into the optimized files the app actually ships in public/images.
// Re-run manually (`node scripts/process-images.mjs`) if source-assets/ changes.
import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'source-assets');
const PUBLIC = path.join(ROOT, 'public');

const jobs = [
  { src: 'DSC02735.jpg', dest: 'images/hero/hero-main.jpg', maxDim: 2400, quality: 82 },
  { src: '284ABC80-3A41-44FA-AF02-2BD1DE044485.jpg', dest: 'images/next-show/next-show-bg.jpg', maxDim: 2400, quality: 82 },
  { src: 'IMG_6741.jpg', dest: 'images/tour/tour-headline-bg.jpg', maxDim: 2400, quality: 82 },
  { src: 'TLCtuesdaysept172025CAV-99.jpg', dest: 'images/tour/tour-festival-bg.jpg', maxDim: 2400, quality: 82 },
  { src: 'DSC03749.jpg', dest: 'images/press/portrait-1.jpg', maxDim: 1600, quality: 85 },
  { src: 'IMG_6743.jpg', dest: 'images/press/achievement-1.jpg', maxDim: 1800, quality: 85 },

  // ID card portrait, cropped to head and shoulders like an ID photo
  { src: 'nick-id-portrait.jpg', dest: 'images/id/nick-id-portrait.jpg', maxDim: 1500, quality: 86, extract: { left: 340, top: 270, width: 1400, height: 1750 } },

  // Featured release cover art
  { src: 'Screenshot 2026-07-21 194514.png', dest: 'images/releases/up-up-and-away.jpg', maxDim: 1400, quality: 88 },

  // Media gallery — real rave-wall photos
  { src: 'DSC03024.JPG', dest: 'images/gallery/gallery-01.jpg', maxDim: 1600, quality: 82 },
  { src: 'TLCtuesdaysept172025CAV-73.jpg', dest: 'images/gallery/gallery-02.jpg', maxDim: 1600, quality: 82 },
  { src: 'TLCtuesdaysept172025CAV-99.jpg', dest: 'images/gallery/gallery-03.jpg', maxDim: 1600, quality: 82 },
  { src: '98-_A749641.jpg', dest: 'images/gallery/gallery-04.jpg', maxDim: 1600, quality: 82 },
  { src: '154-DSC03004.jpg', dest: 'images/gallery/gallery-05.jpg', maxDim: 1600, quality: 82 },
  { src: '284ABC80-3A41-44FA-AF02-2BD1DE044485.jpg', dest: 'images/gallery/gallery-06.jpg', maxDim: 1600, quality: 82 },
  { src: 'IMG_7241.jpg', dest: 'images/gallery/gallery-07.jpg', maxDim: 1600, quality: 82 },
  { src: 'IMG_8615.png', dest: 'images/gallery/gallery-08.jpg', maxDim: 1600, quality: 82 },
  { src: 'IMG_6723.jpg', dest: 'images/gallery/gallery-09.jpg', maxDim: 1600, quality: 82 },
  { src: 'DSC08562.jpg', dest: 'images/gallery/gallery-10.jpg', maxDim: 1600, quality: 82 },
];

// Logo is a small, alpha-transparent graphic, not a photo — keep it at full
// source resolution and lossless, rather than the lossy photo pipeline above.
// The transparent margin is trimmed so the mark fills its box; if the trimmed
// size changes, update the aspect ratio in src/components/ui/LogoMark.tsx.
const logoJob = { src: 'nick-cav-tape.png', dest: 'images/logo/nick-cav-tape.png' };

async function run() {
  for (const job of jobs) {
    const srcPath = path.join(SRC, job.src);
    const destPath = path.join(PUBLIC, job.dest);
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    const image = sharp(srcPath).rotate();
    if (job.extract) image.extract(job.extract);
    await image
      .resize({ width: job.maxDim, height: job.maxDim, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: job.quality, progressive: true, mozjpeg: true })
      .toFile(destPath);
    const { size } = fs.statSync(destPath);
    console.log(`${job.dest}  ${(size / 1024).toFixed(0)}KB`);
  }

  const logoSrc = path.join(SRC, logoJob.src);
  const logoDest = path.join(PUBLIC, logoJob.dest);
  fs.mkdirSync(path.dirname(logoDest), { recursive: true });
  await sharp(logoSrc).rotate().trim().png({ compressionLevel: 9 }).toFile(logoDest);
  const { size } = fs.statSync(logoDest);
  const meta = await sharp(logoDest).metadata();
  console.log(`${logoJob.dest}  ${(size / 1024).toFixed(0)}KB  ${meta.width}x${meta.height}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

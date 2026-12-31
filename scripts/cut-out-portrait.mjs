// Removes the white studio backdrop from the ID portrait so the card can put
// its own colour behind it. Only the background changes, not the person.
// Run manually: node scripts/cut-out-portrait.mjs
import sharp from 'sharp';

const SRC = 'public/images/id/nick-id-portrait.jpg';
const DEST = 'public/images/id/nick-id-cutout.webp';
const BACKDROP = 222; // darkest channel value that still counts as backdrop
const EDGE = 5; // px of soft edge to blend, for hair

const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const low = (i) => Math.min(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]);

// Flood fill from the top and sides, so light areas inside the subject are kept.
const depth = new Int16Array(w * h).fill(-1);
let queue = [];
const visit = (i) => {
  if (depth[i] === -1 && low(i) >= BACKDROP) {
    depth[i] = 0;
    queue.push(i);
  }
};
for (let x = 0; x < w; x++) visit(x);
for (let y = 0; y < h; y++) {
  visit(y * w);
  visit(y * w + w - 1);
}
// Backdrop also shows through gaps in the curls. Pick up those neutral, bright
// pockets around the hair, staying clear of the face.
for (let y = 0; y < h * 0.44; y++) {
  for (let x = 0; x < w; x++) {
    const i = y * w + x;
    const face = x > w * 0.385 && x < w * 0.62 && y > h * 0.19;
    const high = Math.max(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]);
    if (!face && depth[i] === -1 && low(i) >= 196 && high - low(i) < 18) {
      depth[i] = 0;
      queue.push(i);
    }
  }
}
const around = (i) => {
  const x = i % w;
  return [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w].filter((n) => n >= 0 && n < w * h);
};
for (let q = 0; q < queue.length; q++) around(queue[q]).forEach(visit);

// Measure distance from the backdrop for the soft edge.
for (let d = 1; d <= EDGE; d++) {
  const next = [];
  for (const i of queue) for (const n of around(i)) if (depth[n] === -1) { depth[n] = d; next.push(n); }
  queue = next;
}

const out = Buffer.alloc(w * h * 4);
for (let i = 0; i < w * h; i++) {
  let alpha = 1;
  if (depth[i] === 0) alpha = 0;
  else if (depth[i] > 0) {
    const solid = Math.min(1, Math.max(0, (246 - low(i)) / 130));
    alpha = Math.max(solid, (depth[i] - 1) / EDGE);
  }
  for (let c = 0; c < 3; c++) {
    // Take the white spill back out of half-transparent edge pixels.
    const v = alpha > 0.02 ? (data[i * 3 + c] - (1 - alpha) * 247) / alpha : 0;
    out[i * 4 + c] = Math.min(255, Math.max(0, v));
  }
  out[i * 4 + 3] = Math.round(alpha * 255);
}
const result = await sharp(out, { raw: { width: w, height: h, channels: 4 } })
  .resize({ width: 960 })
  .webp({ quality: 88, alphaQuality: 95 })
  .toFile(DEST);
console.log(`${DEST}  ${(result.size / 1024).toFixed(0)}KB  ${result.width}x${result.height}`);

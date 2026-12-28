// Trims, cleans and compresses the original art into src/assets.
// Usage: npm run images -- "C:\path\to\art"
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const artDir = process.argv[2];
if (!artDir) {
  console.error('Usage: npm run images -- "<folder with the original art>"');
  process.exit(1);
}

const outDir = fileURLToPath(new URL('../src/assets/', import.meta.url));

const backgrounds = [
  ['Tranquil Watercolor Garden Clearing.png', 'bg-landscape'],
  ['Dreamy Watercolour Garden Path.png', 'bg-portrait'],
];

// [source, output name, output width]
const cutouts = [
  ['Watercolor Soil Mound with Seedlings.png', 'mound', 1400],
  ['Watercolor Mouse Looking Up.png', 'mouse', 520],
  ['Watercolour Snail with Spiral Shell.png', 'snail', 320],
  ['Watercolor Green Stalk.png', 'stem', 48],
  ['Watercolour Green Leaf Clipart.png', 'leaf-left', 360],
  ['Watercolor Green Leaf with Curved Veins.png', 'leaf-right', 360],
  ['Watercolor Water Droplet Sticker.png', 'droplet', 180],
  ['Watercolor Ladybug with Spotted Shell.png', 'ladybug', 160],
  ['Delicate Golden Butterfly Watercolor.png', 'butterfly', 140],
];

// Alpha at or below this is generator haze, not artwork.
const HAZE = 16;

function report(name, info) {
  console.log(`${name}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(1)} KB`);
}

for (const [source, name] of backgrounds) {
  const info = await sharp(join(artDir, source))
    .webp({ quality: 80, effort: 6 })
    .toFile(join(outDir, `${name}.webp`));
  report(name, info);
}

for (const [source, name, width] of cutouts) {
  const { data, info } = await sharp(join(artDir, source))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  let left = info.width;
  let top = info.height;
  let right = -1;
  let bottom = -1;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const i = (y * info.width + x) * 4;
      if (data[i + 3] <= HAZE) {
        data[i + 3] = 0;
        continue;
      }
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }

  const result = await sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .extract({ left, top, width: right - left + 1, height: bottom - top + 1 })
    .resize({ width })
    .webp({ quality: 84, alphaQuality: 90, effort: 6 })
    .toFile(join(outDir, `${name}.webp`));
  report(name, result);
}

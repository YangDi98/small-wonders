// Regenerates PNG and ICO favicon fallbacks from public/favicon.svg.
// Run after editing the SVG: npm run favicons
//
// favicon.svg alone is invisible on browsers without SVG favicon support
// (Safari 18 and earlier, and some tools that request /favicon.ico directly),
// so these fallbacks are committed alongside it.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const publicDir = fileURLToPath(new URL('../public/', import.meta.url));
const svg = await readFile(`${publicDir}favicon.svg`);

async function png(size) {
  return sharp(svg, { density: 96 * (size / 16) }).resize(size, size).png().toBuffer();
}

// A 32x32 PNG wrapped in a minimal single-image ICO container. Modern ICO
// readers (Windows, browsers) accept a PNG payload directly, no BMP needed.
function toIco(pngBuffer) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // image count

  const entry = Buffer.alloc(16);
  entry.writeUInt8(32, 0); // width (0 would mean 256)
  entry.writeUInt8(32, 1); // height
  entry.writeUInt8(0, 2); // color palette
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // color planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(pngBuffer.length, 8); // image data size
  entry.writeUInt32LE(header.length + entry.length, 12); // offset

  return Buffer.concat([header, entry, pngBuffer]);
}

const favicon32 = await png(32);
await writeFile(`${publicDir}favicon-32x32.png`, favicon32);
await writeFile(`${publicDir}favicon.ico`, toIco(favicon32));
await writeFile(`${publicDir}apple-touch-icon.png`, await png(180));

console.log('Wrote favicon-32x32.png, favicon.ico, apple-touch-icon.png');

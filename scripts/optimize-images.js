// Converts every JPG/PNG in public/images to a resized WebP next to it.
// Run after adding new images:  npm run images
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const dir = path.join(__dirname, '..', 'public', 'images');
const MAX_WIDTH = 1200;

(async () => {
  let before = 0, after = 0;
  for (const file of fs.readdirSync(dir)) {
    if (!/\.(jpe?g|png)$/i.test(file) || file === 'favicon.png') continue;
    const src = path.join(dir, file);
    const out = path.join(dir, file.replace(/\.(png|jpe?g)(\.jpg)?$/i, '') + '.webp');
    const { width } = await sharp(src).metadata();
    await sharp(src)
      .resize({ width: Math.min(width, MAX_WIDTH), withoutEnlargement: true })
      .webp({ quality: 80, alphaQuality: 90, effort: 6 })
      .toFile(out);
    const a = fs.statSync(src).size, b = fs.statSync(out).size;
    before += a; after += b;
    console.log(`${file.padEnd(48)} ${(a / 1024).toFixed(0).padStart(5)} KB -> ${(b / 1024).toFixed(0).padStart(4)} KB`);
  }
  console.log(`\nTotal: ${(before / 1048576).toFixed(2)} MB -> ${(after / 1048576).toFixed(2)} MB`);
})();

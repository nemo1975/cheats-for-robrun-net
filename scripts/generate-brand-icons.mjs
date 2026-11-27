import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const source = path.join(publicDir, 'brand-mark.jpg');
const trimmed = await sharp(source).trim({ threshold: 18 }).toBuffer();

const files = [
  [16, 'favicon-16.png'],
  [32, 'favicon-32.png'],
  [32, 'favicon.ico'],
  [180, 'apple-touch-icon.png'],
  [128, 'brand-mark.png'],
];

for (const [size, name] of files) {
  await sharp(trimmed)
    .resize(size, size, { fit: 'contain', background: '#000000' })
    .png()
    .toFile(path.join(publicDir, name));
}

console.log('Brand icons generated from brand-mark.jpg');

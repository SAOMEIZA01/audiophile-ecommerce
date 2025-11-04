/**
 * Script to create the required folder structure for assets
 * Run this with: node scripts/setup-assets-folders.js
 */

const fs = require('fs');
const path = require('path');

const folders = [
  'public/assets/shared/desktop',
  'public/assets/shared/tablet',
  'public/assets/shared/mobile',
  'public/assets/product-xx99-mark-two-headphones/desktop',
  'public/assets/product-xx99-mark-two-headphones/tablet',
  'public/assets/product-xx99-mark-two-headphones/mobile',
  'public/assets/product-xx99-mark-one-headphones/desktop',
  'public/assets/product-xx99-mark-one-headphones/tablet',
  'public/assets/product-xx99-mark-one-headphones/mobile',
  'public/assets/product-xx59-headphones/desktop',
  'public/assets/product-xx59-headphones/tablet',
  'public/assets/product-xx59-headphones/mobile',
  'public/assets/product-zx9-speaker/desktop',
  'public/assets/product-zx9-speaker/tablet',
  'public/assets/product-zx9-speaker/mobile',
  'public/assets/product-zx7-speaker/desktop',
  'public/assets/product-zx7-speaker/tablet',
  'public/assets/product-zx7-speaker/mobile',
  'public/assets/product-yx1-earphones/desktop',
  'public/assets/product-yx1-earphones/tablet',
  'public/assets/product-yx1-earphones/mobile',
  'public/assets/home/desktop',
  'public/assets/home/tablet',
  'public/assets/home/mobile',
];

folders.forEach((folder) => {
  const fullPath = path.join(process.cwd(), folder);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`✓ Created: ${folder}`);
  } else {
    console.log(`- Exists: ${folder}`);
  }
});

console.log('\n✅ Folder structure created!');
console.log('\nNext steps:');
console.log('1. Export images from Figma following the guide in FIGMA_EXPORT_GUIDE.md');
console.log('2. Place images in the appropriate folders');







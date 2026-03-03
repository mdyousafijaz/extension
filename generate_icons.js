const fs = require('fs');

const svgData = `<svg width="128" height="128" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
  <rect width="128" height="128" fill="#4B0082" rx="20"/>
  <path d="M64 20 L104 64 L64 108 L24 64 Z" fill="#00FF00"/>
  <circle cx="64" cy="64" r="20" fill="#FFFF00"/>
</svg>`;

const sizes = [16, 32, 48, 128];

async function createIcons() {
    console.log('Ensure you have sharp installed: npm install sharp');
    try {
        const sharp = require('sharp');
        for (const size of sizes) {
            await sharp(Buffer.from(svgData))
                .resize(size, size)
                .png()
                .toFile(`icon${size}.png`);
            console.log(`Created icon${size}.png`);
        }
        console.log('Icon generation complete!');
    } catch (e) {
        console.error('Error. Please run: npm init -y && npm install sharp');
    }
}

createIcons();

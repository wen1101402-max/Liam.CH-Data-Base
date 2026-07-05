const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const galleryPath = path.join(__dirname, '../../Travel Consultant/travel-portfolio-beta/public/gallery');

async function processDirectory(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);

        if (entry.isDirectory()) {
            await processDirectory(fullPath);
        } else if (entry.isFile() && /\.(jpe?g|png)$/i.test(entry.name)) {
            const outPath = fullPath.replace(/\.(jpe?g|png)$/i, '.webp');
            
            try {
                // Resize to max 1920x1920 (maintains aspect ratio by default in fit: 'inside')
                // Convert to WebP with 80% quality
                await sharp(fullPath)
                    .resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true })
                    .webp({ quality: 80 })
                    .toFile(outPath);
                
                // Delete original file after successful conversion
                fs.unlinkSync(fullPath);
                
                console.log(`Converted: ${entry.name} -> ${path.basename(outPath)}`);
            } catch (err) {
                console.error(`Error processing ${fullPath}:`, err);
            }
        }
    }
}

async function main() {
    console.log('Starting image compression...');
    await processDirectory(galleryPath);
    console.log('Image compression completed!');
}

main();

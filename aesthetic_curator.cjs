const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const galleryPath = path.join(__dirname, '../../Travel Consultant/travel-portfolio-beta/public/gallery');

const laplacianKernel = {
    width: 3,
    height: 3,
    kernel: [
         0,  1,  0,
         1, -4,  1,
         0,  1,  0
    ]
};

async function getAestheticScore(filePath) {
    try {
        const buffer = fs.readFileSync(filePath);
        const image = sharp(buffer);
        
        // 1. Get standard stats (brightness/contrast)
        const stats = await image.stats();
        let rMean = stats.channels[0].mean;
        let gMean = stats.channels[1].mean;
        let bMean = stats.channels[2].mean;
        let luminance = 0.299*rMean + 0.587*gMean + 0.114*bMean;
        
        // 2. Get Sharpness via Laplacian Convolution
        const edgeStats = await image.greyscale().convolve(laplacianKernel).stats();
        const sharpness = edgeStats.channels[0].stdev;
        
        // Wabi-sabi Scoring Logic:
        const brightnessPenalty = Math.abs(luminance - 110); 
        const score = (sharpness * 3) - brightnessPenalty;
        return score;
    } catch (e) {
        console.error(`Error scoring ${filePath}:`, e);
        return -9999;
    }
}

async function processDirectory(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    
    // Process subdirectories
    for (const entry of entries) {
        if (entry.isDirectory()) {
            await processDirectory(path.join(dir, entry.name));
        }
    }

    // Process images in current directory
    const imageFiles = entries.filter(e => e.isFile() && e.name.endsWith('.webp')).map(e => e.name);
    if (imageFiles.length > 20) {
        console.log(`\nAnalyzing ${dir}... (${imageFiles.length} images)`);
        
        let scoredImages = [];
        for (const file of imageFiles) {
            const fullPath = path.join(dir, file);
            const score = await getAestheticScore(fullPath);
            scoredImages.push({ file, fullPath, score });
        }
        
        // Sort by score descending
        scoredImages.sort((a, b) => b.score - a.score);
        
        // Top 20
        const top20 = scoredImages.slice(0, 20);
        const toDelete = scoredImages.slice(20);
        
        console.log(`Keeping top 20, deleting ${toDelete.length} files.`);
        
        for (const item of toDelete) {
            fs.unlinkSync(item.fullPath);
        }
        
        top20.sort((a, b) => {
            const numA = parseInt(a.file.match(/\d+/) ? a.file.match(/\d+/)[0] : 0);
            const numB = parseInt(b.file.match(/\d+/) ? b.file.match(/\d+/)[0] : 0);
            return numA - numB;
        });
        
        let counter = 1;
        for (const item of top20) {
            const tempPath = item.fullPath + '.tmp';
            fs.renameSync(item.fullPath, tempPath);
            item.fullPath = tempPath;
            counter++;
        }
        
        counter = 1;
        for (const item of top20) {
            const newPath = path.join(dir, `${counter}.webp`);
            fs.renameSync(item.fullPath, newPath);
            counter++;
        }
    } else {
        // If <= 20, sequential rename
        if (imageFiles.length > 0) {
            const fileObjs = imageFiles.map(f => ({
                file: f,
                fullPath: path.join(dir, f),
                num: parseInt(f.match(/\d+/) ? f.match(/\d+/)[0] : 0)
            })).sort((a, b) => a.num - b.num);
            
            for (const item of fileObjs) {
                const tempPath = item.fullPath + '.tmp';
                fs.renameSync(item.fullPath, tempPath);
                item.fullPath = tempPath;
            }
            let counter = 1;
            for (const item of fileObjs) {
                const newPath = path.join(dir, `${counter}.webp`);
                fs.renameSync(item.fullPath, newPath);
                counter++;
            }
        }
    }
}

async function main() {
    console.log('Starting Aesthetic Curation...');
    await processDirectory(galleryPath);
    console.log('Curation completed successfully.');
}

main();

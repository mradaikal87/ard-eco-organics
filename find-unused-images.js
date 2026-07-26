const fs = require('fs');
const path = require('path');

const projectRoot = process.cwd();
const publicDir = path.join(projectRoot, 'public');
const backupDir = path.join(projectRoot, 'unused-images-backup');
const reportPath = path.join(projectRoot, 'unused-images-report.md');

const imageExts = new Set(['.png', '.jpg', '.jpeg', '.svg', '.gif', '.webp', '.avif', '.ico']);
const textExts = new Set(['.js', '.jsx', '.ts', '.tsx', '.md', '.mdx', '.json', '.css', '.scss', '.html']);

const searchDirs = ['src', 'pages', 'components', 'lib', 'utils', 'styles', 'app', 'assets', 'data'];

// Protect these folders and exact files from being moved
const protectedPaths = [
    'public/icons',
    'public/favicon.ico',
    'public/manifest.json',
    'public/robots.txt',
];

function getAllFiles(dirPath, extFilter = null) {
    let results = [];
    if (!fs.existsSync(dirPath)) return results;
    const list = fs.readdirSync(dirPath);
    list.forEach(file => {
        const fullPath = path.join(dirPath, file);
        const stat = fs.statSync(fullPath);
        if (stat && stat.isDirectory()) {
            if (!['node_modules', '.next', '.git', 'unused-images-backup'].includes(file)) {
                results = results.concat(getAllFiles(fullPath, extFilter));
            }
        } else {
            const ext = path.extname(fullPath).toLowerCase();
            if (!extFilter || extFilter.has(ext)) {
                results.push(fullPath);
            }
        }
    });
    return results;
}

const allImages = getAllFiles(publicDir, imageExts);

let allTextFiles = [];
searchDirs.forEach(dir => {
    const fullPath = path.join(projectRoot, dir);
    allTextFiles = allTextFiles.concat(getAllFiles(fullPath, textExts));
});

const rootFiles = fs.readdirSync(projectRoot).filter(f => fs.statSync(path.join(projectRoot, f)).isFile());
rootFiles.forEach(f => {
    const ext = path.extname(f).toLowerCase();
    if (textExts.has(ext)) {
        allTextFiles.push(path.join(projectRoot, f));
    }
});

const fileContents = allTextFiles.map(filePath => ({
    path: filePath,
    content: fs.readFileSync(filePath, 'utf8')
}));

console.log(`Found ${allImages.length} images to check.`);
console.log(`Found ${allTextFiles.length} text files to search in.`);

const usedImages = [];
const unusedImages = [];

allImages.forEach(imagePath => {
    const relativePath = path.relative(projectRoot, imagePath).replace(/\\/g, '/');
    const basename = path.basename(imagePath);
    
    let isProtected = false;
    for (const p of protectedPaths) {
        if (relativePath.startsWith(p)) {
            isProtected = true;
            break;
        }
    }
    
    let isUsed = false;
    let foundIn = [];
    
    for (const file of fileContents) {
        if (file.content.includes(basename)) {
            isUsed = true;
            foundIn.push(path.relative(projectRoot, file.path).replace(/\\/g, '/'));
        }
    }
    
    if (isUsed || isProtected) {
        usedImages.push({
            path: relativePath,
            usedIn: foundIn,
            isProtected
        });
    } else {
        const stats = fs.statSync(imagePath);
        unusedImages.push({
            path: relativePath,
            absolutePath: imagePath,
            size: stats.size,
            mtime: stats.mtime
        });
    }
});

let totalSavedBytes = 0;
unusedImages.forEach(img => totalSavedBytes += img.size);
const totalSavedMB = (totalSavedBytes / (1024 * 1024)).toFixed(2);

if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir);
}

unusedImages.forEach(img => {
    const dest = path.join(backupDir, path.basename(img.absolutePath));
    let finalDest = dest;
    let counter = 1;
    while(fs.existsSync(finalDest)) {
        finalDest = path.join(backupDir, `${counter}_${path.basename(img.absolutePath)}`);
        counter++;
    }
    fs.renameSync(img.absolutePath, finalDest);
});

let report = `# Unused Images Report\n\n`;
report += `**Total Images Scanned**: ${allImages.length}\n`;
report += `**Used / Protected Images**: ${usedImages.length}\n`;
report += `**Unused Images**: ${unusedImages.length}\n`;
report += `**Potential Storage Saved**: ${totalSavedMB} MB\n\n`;

report += `## Unused Images (Moved to /unused-images-backup/)\n`;
if (unusedImages.length === 0) {
    report += `None found.\n`;
} else {
    unusedImages.forEach(img => {
        report += `- \`${img.path}\` (Size: ${(img.size / 1024).toFixed(1)} KB, Last Modified: ${img.mtime.toISOString().split('T')[0]})\n`;
    });
}

report += `\n## Used / Protected Images\n`;
usedImages.forEach(img => {
    report += `- \`${img.path}\`${img.isProtected ? ' **(PROTECTED)**' : ''}\n`;
    if (img.usedIn.length > 0) {
        report += `  - *Referenced in:* ${img.usedIn.join(', ')}\n`;
    }
});

fs.writeFileSync(reportPath, report);
console.log(`Scan complete. Report generated at ${reportPath}`);

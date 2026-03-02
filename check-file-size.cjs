const fs = require('fs');
const path = require('path');

const rootDir = __dirname;
const MAX_FILES = 20;
let allFiles = [];

function scanDir(dir) {
  if (dir.includes('node_modules') || dir.includes('.git')) return;
  
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const fullPath = path.join(dir, file);
    try {
      const stats = fs.statSync(fullPath);
      if (stats.isDirectory()) {
        scanDir(fullPath);
      } else {
        allFiles.push({ path: fullPath, size: stats.size });
      }
    } catch (e) {
      // Ignore access errors
    }
  });
}

console.log('Scanning for large files...');
scanDir(rootDir);

// Sort by size descending
allFiles.sort((a, b) => b.size - a.size);

console.log('\n--- Top 20 Largest Files ---');
allFiles.slice(0, MAX_FILES).forEach(f => {
  const sizeMB = (f.size / (1024 * 1024)).toFixed(2);
  const relPath = path.relative(rootDir, f.path);
  console.log(`${sizeMB} MB  -  ${relPath}`);
});

const totalSize = allFiles.reduce((acc, curr) => acc + curr.size, 0);
console.log(`\nTotal Project Size: ${(totalSize / (1024 * 1024 * 1024)).toFixed(2)} GB`);
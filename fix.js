const fs = require('fs');
const path = require('path');
function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.ts') && !fullPath.endsWith('.tsx')) {
      const content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('<div>Placeholder components</div>')) {
        fs.writeFileSync(fullPath, 'export const Placeholder = "Placeholder components";\n');
      }
    }
  }
}
processDir('app');
console.log('Fixed .ts files');

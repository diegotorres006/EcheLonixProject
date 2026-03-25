const fs = require('fs');
const path = require('path');

const walk = (dir, fileList = []) => {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const stat = fs.statSync(path.join(dir, file));
    if (stat.isDirectory()) {
      if (file !== 'node_modules' && file !== '.next' && file !== '.git') {
        walk(path.join(dir, file), fileList);
      }
    } else if (file.endsWith('.ts') || file.endsWith('.tsx')) {
      fileList.push(path.join(dir, file));
    }
  }
  return fileList;
};

const files = walk('.');
let modified = 0;
for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let newContent = content.replace(/from\s+['"](\.\.\/)+firebase['"]/g, 'from "@/lib/firebase"');
  newContent = newContent.replace(/from\s+['"]\.\/firebase['"]/g, 'from "@/lib/firebase"');
  newContent = newContent.replace(/from\s+['"]\.\.\/firebase['"]/g, 'from "@/lib/firebase"');
  newContent = newContent.replace(/from\s+['"]@\/firebase['"]/g, 'from "@/lib/firebase"');
  
  if (content !== newContent) {
    fs.writeFileSync(file, newContent);
    modified++;
    console.log(`Modified ${file}`);
  }
}
console.log(`Total modified: ${modified}`);

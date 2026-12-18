// Verify external URLs across src/data use safe https/mailto schemes
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDir = path.join(__dirname, '..', 'src', 'data');
const files = fs.readdirSync(dataDir).filter((f) => f.endsWith('.ts'));
const insecureMatches = [];

for (const file of files) {
  const content = fs.readFileSync(path.join(dataDir, file), 'utf8');
  const httpLinks = content.match(/http:\/\/[^"'\s]+/g) || [];
  for (const link of httpLinks) {
    if (!link.includes('localhost')) {
      insecureMatches.push({ file, link });
    }
  }
}

if (insecureMatches.length > 0) {
  console.error('Insecure HTTP links detected:', insecureMatches);
  process.exit(1);
}

console.log(`External URL hygiene audit PASSED across ${files.length} data files.`);

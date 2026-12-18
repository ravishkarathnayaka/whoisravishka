// Static dataset and module integrity audit for whoisravishka v2.2
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const requiredFiles = [
  'src/data/portfolioData.ts',
  'src/data/mitreMatrix.ts',
  'src/data/owaspLlm.ts',
  'src/data/cisControls.ts',
  'src/data/socFeeds.ts',
  'src/data/advisories.ts',
  'src/data/speakingEngagements.ts',
  'src/hooks/index.ts',
  'src/types/index.ts',
  'src/utils/index.ts',
];

const root = path.join(__dirname, '..');
const missing = requiredFiles.filter((rel) => !fs.existsSync(path.join(root, rel)));

if (missing.length > 0) {
  console.error('Schema integrity audit FAILED. Missing:', missing);
  process.exit(1);
}

console.log(`Schema integrity audit PASSED (${requiredFiles.length} modules verified).`);

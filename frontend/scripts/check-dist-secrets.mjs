import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(scriptDir, '..', 'dist');

const SECRET_PATTERNS = [
  { label: 'GITHUB_WEBHOOK_SECRET', regex: /GITHUB_WEBHOOK_SECRET/ },
  { label: 'REVERB_APP_SECRET', regex: /REVERB_APP_SECRET/ },
  { label: 'GitHub classic PAT (ghp_)', regex: /ghp_[A-Za-z0-9]{12,}|\bghp_/ },
  { label: 'GitHub fine-grained PAT (github_pat_)', regex: /github_pat_/ },
  { label: 'Stripe live secret (sk_live_)', regex: /sk_live_/ },
  { label: 'PEM Private Key', regex: /BEGIN (?:[A-Z]+ )?PRIVATE KEY/ },
  { label: 'AWS_SECRET_ACCESS_KEY', regex: /AWS_SECRET_ACCESS_KEY/ },
];

const TEXT_EXTENSIONS = new Set([
  '.html',
  '.js',
  '.mjs',
  '.cjs',
  '.css',
  '.json',
  '.txt',
  '.xml',
  '.svg',
  '.map',
]);

function collectFiles(dirPath, bucket = []) {
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      collectFiles(fullPath, bucket);
    } else if (entry.isFile()) {
      bucket.push(fullPath);
    }
  }
  return bucket;
}

if (!fs.existsSync(distDir)) {
  process.stderr.write(`[FAIL] dist directory does not exist at ${distDir}. Run build first.\n`);
  process.exit(1);
}

const distFiles = collectFiles(distDir);
if (distFiles.length === 0) {
  process.stderr.write('[FAIL] dist directory is empty.\n');
  process.exit(1);
}

const findings = [];

for (const filePath of distFiles) {
  const ext = path.extname(filePath).toLowerCase();
  const content = TEXT_EXTENSIONS.has(ext)
    ? fs.readFileSync(filePath, 'utf8')
    : fs.readFileSync(filePath).toString('latin1');

  for (const pattern of SECRET_PATTERNS) {
    if (pattern.regex.test(content)) {
      findings.push({
        file: path.relative(distDir, filePath).replace(/\\/g, '/'),
        pattern: pattern.label,
      });
    }
  }
}

if (findings.length > 0) {
  for (const finding of findings) {
    process.stderr.write(
      `[FAIL] Leaked secret pattern "${finding.pattern}" detected in dist/${finding.file}\n`,
    );
  }
  process.exit(1);
}

process.stdout.write(
  `[PASS] Scanned ${distFiles.length} dist artifact(s); 0 secret patterns detected.\n`,
);

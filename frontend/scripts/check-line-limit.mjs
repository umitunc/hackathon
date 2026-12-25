import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const frontendRoot = path.resolve(scriptDir, '..');
const TARGET_DIRS = ['src', 'scripts'];
const TARGET_EXTENSIONS = new Set(['.ts', '.tsx', '.css', '.js', '.mjs']);
const HARD_LIMIT = 300;
const WARN_THRESHOLD = 220;

function collectFiles(dirPath, bucket = []) {
  if (!fs.existsSync(dirPath)) {
    return bucket;
  }

  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      collectFiles(fullPath, bucket);
    } else if (entry.isFile() && TARGET_EXTENSIONS.has(path.extname(entry.name))) {
      bucket.push(fullPath);
    }
  }
  return bucket;
}

function countLines(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8').replace(/\r?\n$/, '');
  if (raw.length === 0) {
    return 0;
  }
  return raw.split(/\r?\n/).length;
}

const files = TARGET_DIRS.flatMap((rel) => collectFiles(path.join(frontendRoot, rel)));
const results = files
  .map((filePath) => ({
    relativePath: path.relative(frontendRoot, filePath).replace(/\\/g, '/'),
    lines: countLines(filePath),
  }))
  .sort((a, b) => b.lines - a.lines);

const violations = results.filter((item) => item.lines > HARD_LIMIT);
const warnings = results.filter((item) => item.lines >= WARN_THRESHOLD && item.lines <= HARD_LIMIT);

for (const warning of warnings) {
  process.stdout.write(
    `[WARN] Approaching 300-line ceiling (${warning.lines}/${HARD_LIMIT}): ${warning.relativePath}\n`,
  );
}

if (violations.length > 0) {
  for (const violation of violations) {
    process.stderr.write(
      `[FAIL] File exceeds ${HARD_LIMIT} lines (${violation.lines}): ${violation.relativePath}\n`,
    );
  }
  process.exit(1);
}

const maxEntry = results[0];
process.stdout.write(
  `[PASS] Checked ${results.length} files (max: ${maxEntry ? `${maxEntry.relativePath} @ ${maxEntry.lines} lines` : '0 lines'}, limit: ${HARD_LIMIT}).\n`,
);

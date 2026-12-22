import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const files = [];

const walk = (dir) => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(ts|tsx)$/.test(entry.name)) files.push(full);
  }
};
walk(join(root, 'src'));

const errors = [];
for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const rel = file.slice(root.length + 1);
  if (text.includes('googleusercontent')) errors.push(`${rel}: remote Google-hosted image URL`);
  if (/href\s*[:=]\s*["']#["']/.test(text)) errors.push(`${rel}: placeholder "#" link`);
  for (const match of text.matchAll(/["'](\/images\/[^"']+)["']/g)) {
    if (!existsSync(join(root, 'public', match[1]))) {
      errors.push(`${rel}: missing asset public${match[1]}`);
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log(
  `OK: ${files.length} source files checked (local images exist, no placeholder links or remote image URLs).`
);

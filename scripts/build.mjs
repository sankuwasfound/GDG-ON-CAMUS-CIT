import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'dist');
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const item of ['index.html', 'src', 'public']) {
  fs.cpSync(path.join(root, item), path.join(output, item), { recursive: true });
}
for (const name of fs.readdirSync(path.join(output, 'public'))) {
  fs.cpSync(path.join(output, 'public', name), path.join(output, name), { recursive: true });
}
process.stdout.write('Static site built in dist/\n');

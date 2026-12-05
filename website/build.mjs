import { mkdir, copyFile, cp, writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, join } from 'node:path';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = resolve(root, 'dist');
await mkdir(output, { recursive: true });
for (const file of ['index.html', 'style.css', 'app.js', 'github.mjs', 'config.mjs', '404.html']) {
  await copyFile(join(root, file), join(output, file));
}
await cp(join(root, 'assets'), join(output, 'assets'), { recursive: true });
await copyFile(join(root, '..', 'llms.txt'), join(output, 'llms.txt'));
for (const file of ['index.html', 'assets/favicon.svg', 'assets/concepts/the-last-moving-town.jpg']) await access(join(output, file));
await writeFile(join(output, 'robots.txt'), 'User-agent: *\nAllow: /\n');
console.log(`Built static website: ${output}`);

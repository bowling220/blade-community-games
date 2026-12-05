import { readFile, access, readdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
import { concepts } from './config.mjs';

const root = fileURLToPath(new URL('./dist/', import.meta.url));
const html = await readFile(resolve(root, 'index.html'), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
if (new Set(ids).size !== ids.length) throw new Error('Duplicate HTML IDs.');
if ([...html.matchAll(/<h1\b/g)].length !== 1) throw new Error('Expected one page heading.');
let checked = 0;
for (const filename of ['index.html', '404.html']) {
  const source = await readFile(resolve(root, filename), 'utf8');
  for (const match of source.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const value = match[1];
    if (value.startsWith('#')) {
      if (!ids.includes(value.slice(1))) throw new Error(`Missing section: ${value}`);
    } else if (!value.startsWith('https://')) {
      await access(resolve(root, value === '/' ? 'index.html' : value.replace(/^\//, '')));
    }
    checked++;
  }
}
for (const slug of Object.keys(concepts)) await access(resolve(root, 'assets/concepts', `${slug}.jpg`));
for (const filename of ['app.js', 'github.mjs', 'config.mjs']) {
  const source = await readFile(resolve(root, filename), 'utf8');
  for (const match of source.matchAll(/from ['"](.+?)['"]/g)) await access(resolve(dirname(resolve(root, filename)), match[1]));
}
if (html.includes('http://') || /<form\b|type="password"/i.test(html)) throw new Error('Unexpected insecure link or account form.');
let bytes = 0;
async function size(directory) { for (const item of await readdir(directory, { withFileTypes: true })) { const full = resolve(directory, item.name); if (item.isDirectory()) await size(full); else bytes += (await stat(full)).size; } }
await size(root);
console.log(`Checked ${checked} HTML links/assets, all section targets, module imports and five concept images. Static output: ${(bytes / 1024).toFixed(0)} KB.`);

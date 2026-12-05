import { readFile, access, readdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
import { concepts } from './config.mjs';
import { pages } from './pages.mjs';

const root = fileURLToPath(new URL('./dist/', import.meta.url));
let checked = 0;
const documents = pages.flatMap(page => [page.slug, ...(page.aliases || [])].map(slug => slug ? `${slug}/index.html` : 'index.html'));
for (const filename of [...documents, '404.html']) {
  const source = await readFile(resolve(root, filename), 'utf8');
  const ids = [...source.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  if (new Set(ids).size !== ids.length) throw new Error(`Duplicate HTML IDs in ${filename}.`);
  if ([...source.matchAll(/<h1\b/g)].length !== 1) throw new Error(`Expected one page heading in ${filename}.`);
  if (/\{\{[A-Z_]+\}\}/.test(source)) throw new Error(`Unresolved layout slot in ${filename}.`);
  if (source.includes('http://') || /<form\b|type="password"/i.test(source)) throw new Error(`Unexpected insecure link or account form in ${filename}.`);
  for (const nav of source.matchAll(/<nav\b[^>]*>[\s\S]*?<\/nav>/g)) if (/href="[^"]*#/.test(nav[0])) throw new Error(`Fragment navigation in ${filename}.`);
  for (const match of source.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const value = match[1];
    if (value.startsWith('#')) {
      if (!ids.includes(value.slice(1))) throw new Error(`Missing section: ${value}`);
    } else if (!value.startsWith('https://')) {
      const target = value.startsWith('/') ? resolve(root, value.replace(/^\//, '')) : resolve(root, dirname(filename), value);
      await access(value.endsWith('/') ? resolve(target, 'index.html') : target);
    }
    checked++;
  }
}
for (const slug of Object.keys(concepts)) await access(resolve(root, 'assets/concepts', `${slug}.jpg`));
for (const filename of ['app.js', 'github.mjs', 'config.mjs']) {
  const source = await readFile(resolve(root, filename), 'utf8');
  for (const match of source.matchAll(/from ['"](.+?)['"]/g)) await access(resolve(dirname(resolve(root, filename)), match[1]));
}
let bytes = 0;
async function size(directory) { for (const item of await readdir(directory, { withFileTypes: true })) { const full = resolve(directory, item.name); if (item.isDirectory()) await size(full); else bytes += (await stat(full)).size; } }
await size(root);
console.log(`Checked ${documents.length} page documents plus 404, ${checked} HTML links/assets, fragment-free navigation, section targets, module imports and five concept images. Static output: ${(bytes / 1024).toFixed(0)} KB.`);

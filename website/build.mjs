import { mkdir, copyFile, cp, writeFile, access, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, join } from 'node:path';
import { pages, navigation } from './pages.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = resolve(root, 'dist');
await mkdir(output, { recursive: true });
for (const file of ['style.css', 'app.js', 'github.mjs', 'config.mjs', '404.html']) {
  await copyFile(join(root, file), join(output, file));
}
const template = await readFile(join(root, 'index.html'), 'utf8');
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const labels = { home: 'Home', projects: 'Projects', games: 'Games', specialties: 'Specialties', community: 'Community', activity: 'Activity', roadmap: 'Roadmap', about: 'About' };
function links(keys, current) {
  return keys.map(key => {
    const page = pages.find(page => page.key === key);
    if (!page) throw new Error(`Missing navigation page: ${key}`);
    const href = page.slug ? `/${page.slug}/` : '/';
    return `<a href="${href}"${key === current ? ' aria-current="page"' : ''}${key === 'community' ? ' class="nav-join"' : ''}>${labels[key]}</a>`;
  }).join('');
}
for (const page of pages) {
  const content = await readFile(join(root, 'content', `${page.key}.html`), 'utf8');
  const values = {
    TITLE: escape(page.title), DESCRIPTION: escape(page.description),
    MAIN_CLASS: page.key === 'home' ? 'home-main' : 'page-main', CONTENT: content,
    NAVIGATION: links(navigation, page.key), FOOTER_NAVIGATION: links(['home', 'projects', 'games', 'community', 'activity', 'roadmap', 'about'], page.key),
  };
  const html = template.replace(/\{\{([A-Z_]+)\}\}/g, (_, key) => {
    if (!(key in values)) throw new Error(`Unknown layout slot: ${key}`);
    return values[key];
  });
  for (const slug of [page.slug, ...(page.aliases || [])]) {
    const directory = join(output, slug);
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, 'index.html'), html);
  }
}
await cp(join(root, 'assets'), join(output, 'assets'), { recursive: true });
await cp(join(root, 'LICENSES'), join(output, 'LICENSES'), { recursive: true });
await copyFile(join(root, 'LICENSING.md'), join(output, 'LICENSING.md'));
await copyFile(join(root, '..', 'llms.txt'), join(output, 'llms.txt'));
for (const file of ['index.html', 'assets/favicon.svg', 'assets/concepts/the-last-moving-town.jpg']) await access(join(output, file));
await writeFile(join(output, 'robots.txt'), 'User-agent: *\nAllow: /\n');
console.log(`Built ${pages.length} static pages plus the /home/ alias: ${output}`);

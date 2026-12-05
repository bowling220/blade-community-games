import { createGitHubProvider, repositoryLink, REPO_URL } from './github.mjs';
import { concepts } from './config.mjs';

document.documentElement.classList.add('js');
const menu = document.querySelector('#menu');
const navigation = document.querySelector('#navigation');
menu.hidden = false;
function closeMenu({ returnFocus = false } = {}) {
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.lastElementChild.textContent = '+';
  if (returnFocus) menu.focus();
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  menu.lastElementChild.textContent = open ? '−' : '+';
  navigation.classList.toggle('open', open);
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') closeMenu({ returnFocus: true });
});
const mobile = matchMedia('(max-width: 960px)');
mobile.addEventListener('change', () => closeMenu());

const filters = document.querySelector('#specialty-filters');
if (filters) {
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const button = event.target.closest('button[data-filter]');
    if (!button) return;
    filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let visible = 0;
    document.querySelectorAll('.specialty').forEach(card => {
      card.hidden = button.dataset.filter !== 'all' && card.dataset.group !== button.dataset.filter;
      if (!card.hidden) visible++;
    });
    document.querySelector('#filter-result').textContent = `${visible} specialty areas shown. Explore as many as you like.`;
  });
}

const conceptPicker = document.querySelector('#concept-picker');
if (conceptPicker) {
  conceptPicker.hidden = false;
  document.querySelector('#concept-select').addEventListener('change', async event => {
    const slug = event.target.value;
    const concept = concepts[slug];
    if (!concept) return;
    const image = document.querySelector('#concept-image');
    image.src = `/assets/concepts/${slug}.jpg`;
    image.alt = concept.alt;
    document.querySelector('#concept-name').textContent = concept.title;
    document.querySelector('#concept-announcement').textContent = `${concept.title}. AI-generated proposal, not a selected game.`;
    image.classList.remove('fade-in');
    // Waiting for the image keeps the transition from flashing a previous concept.
    try { await image.decode(); } catch { /* The gallery link remains available. */ }
    if (image.src.endsWith(`${slug}.jpg`)) image.classList.add('fade-in');
  });
}

let storage;
try { storage = window.localStorage; } catch { storage = null; }
const provider = createGitHubProvider({ storage });
const refresh = document.querySelector('#refresh-data');
if (refresh) refresh.hidden = false;
const formatNumber = new Intl.NumberFormat();
const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' });
function dateLabel(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'Date unavailable' : dateFormat.format(date);
}
function sourceLabel(section) {
  if (section.source === 'unavailable') return 'GitHub data unavailable. Use the direct GitHub links.';
  const prefix = section.source === 'stale' ? 'Saved data; refresh unavailable' : section.source === 'cache' ? 'Cached public data' : 'Public GitHub data';
  return `${prefix} · fetched ${dateLabel(section.fetchedAt)}`;
}
function showFeed(id, section, kind) {
  const list = document.querySelector(`#${id}`);
  list.replaceChildren();
  const items = section.data?.items || [];
  if (!items.length) {
    const empty = document.createElement('li');
    empty.className = 'feed-empty';
    empty.textContent = section.source === 'unavailable' ? 'This feed is temporarily unavailable. The GitHub links still work.' : kind === 'issue' ? 'No open issues were returned. Join Discussions to find a useful starting point.' : 'No commits were returned by GitHub.';
    list.append(empty);
    return;
  }
  items.forEach(item => {
    const row = document.createElement('li');
    const link = document.createElement('a');
    link.href = repositoryLink(item.url, REPO_URL);
    link.textContent = typeof item.title === 'string' ? item.title : 'Repository update';
    const meta = document.createElement('span');
    meta.className = 'feed-meta';
    const reference = kind === 'issue' ? `#${item.number}` : item.sha;
    meta.textContent = `${reference || ''} · ${item.author || 'GitHub contributor'} · ${dateLabel(item.date)}`;
    row.append(link, meta);
    list.append(row);
  });
}
async function updateGitHub(force = false) {
  refresh.disabled = true;
  refresh.textContent = 'Updating…';
  document.querySelector('#data-status').textContent = 'Checking public GitHub data…';
  try {
    const snapshot = await provider.load({ force });
    document.querySelector('#stars-count').textContent = snapshot.repository.data ? formatNumber.format(snapshot.repository.data.stars) : '—';
    document.querySelector('#contributors-count').textContent = snapshot.contributors.data ? `${formatNumber.format(snapshot.contributors.data.count)}${snapshot.contributors.data.hasMore ? '+' : ''}` : '—';
    document.querySelector('#contributors-count').title = snapshot.contributors.data?.hasMore ? 'At least this many code contributors; view the full list on GitHub.' : sourceLabel(snapshot.contributors);
    document.querySelector('#issues-count').textContent = snapshot.issues.data ? formatNumber.format(snapshot.issues.data.count) : '—';
    for (const [id, key] of [['stars-count', 'repository'], ['issues-count', 'issues']]) document.querySelector(`#${id}`).title = sourceLabel(snapshot[key]);
    showFeed('issues-list', snapshot.issues, 'issue');
    showFeed('activity-list', snapshot.activity, 'commit');
    document.querySelector('#issues-status').textContent = sourceLabel(snapshot.issues);
    document.querySelector('#activity-status').textContent = sourceLabel(snapshot.activity);
    const states = Object.values(snapshot);
    const unavailable = states.filter(item => item.source === 'unavailable').length;
    const stale = states.filter(item => item.source === 'stale').length;
    const fetched = states.filter(item => item.data).map(item => item.fetchedAt);
    let status = unavailable === states.length ? 'Public GitHub data is temporarily unavailable. No statistics have been assumed; follow the repository links.' : `${unavailable ? 'Some GitHub data is unavailable. ' : ''}${stale ? 'Saved data is shown where refreshing failed. ' : ''}Public data last fetched ${dateLabel(Math.min(...fetched))}. Cached for up to 10 minutes.`;
    const errors = states.map(item => item.error).filter(Boolean);
    if (errors.some(error => error.includes('limited'))) status += ' GitHub is limiting requests; try again later.';
    document.querySelector('#data-status').textContent = status;
  } catch {
    document.querySelector('#data-status').textContent = 'Public GitHub data is unavailable. Follow the repository links for current information.';
  } finally {
    refresh.disabled = false;
    refresh.textContent = 'Refresh data';
  }
}
if (refresh) {
  refresh.addEventListener('click', () => updateGitHub(true));
  updateGitHub();
}

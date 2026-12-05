// Phase 1 data boundary: public, read-only GitHub requests. No credentials.
export const REPOSITORY = 'bowling220/blade-community-games';
export const REPO_URL = `https://github.com/${REPOSITORY}`;
export const API_BASE = 'https://api.github.com';
export const CACHE_KEY = 'bcg-public-github-v1';
export const FRESH_MS = 10 * 60 * 1000;
export const STALE_MS = 24 * 60 * 60 * 1000;

const count = (value) => {
  if (!Number.isSafeInteger(value) || value < 0) throw new Error('Unexpected GitHub count.');
  return value;
};
const text = (value, fallback = '') => typeof value === 'string' ? value : fallback;
export function repositoryLink(value, fallback = REPO_URL) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'github.com' && url.pathname.startsWith(`/${REPOSITORY}/`) ? url.href : fallback;
  } catch { return fallback; }
}

const sources = {
  repository: {
    path: `/repos/${REPOSITORY}`,
    normalize(data) { return { stars: count(data.stargazers_count) }; },
    valid(data) { return Number.isSafeInteger(data?.stars) && data.stars >= 0; },
  },
  contributors: {
    path: `/repos/${REPOSITORY}/contributors?per_page=100&anon=false`,
    normalize(data, headers) {
      if (!Array.isArray(data)) throw new Error('Unexpected contributor response.');
      return { count: data.length, hasMore: /rel="next"/.test(headers.get('link') || '') };
    },
    valid(data) { return Number.isSafeInteger(data?.count) && data.count >= 0 && typeof data.hasMore === 'boolean'; },
  },
  issues: {
    // Repository open_issues_count also includes PRs; search explicitly excludes them.
    path: `/search/issues?q=${encodeURIComponent(`repo:${REPOSITORY} is:issue is:open`)}&per_page=4&sort=updated&order=desc`,
    normalize(data) {
      if (!Array.isArray(data.items) || data.incomplete_results) throw new Error('Issue search is incomplete.');
      return { count: count(data.total_count), items: data.items.filter(item => !item.pull_request).map(item => ({
        title: text(item.title, 'Untitled issue'), number: count(item.number),
        url: repositoryLink(item.html_url, `${REPO_URL}/issues`),
        author: text(item.user?.login, 'GitHub contributor'), date: text(item.updated_at),
      })) };
    },
    valid(data) { return Number.isSafeInteger(data?.count) && data.count >= 0 && Array.isArray(data.items); },
  },
  activity: {
    path: `/repos/${REPOSITORY}/commits?sha=main&per_page=4`,
    normalize(data) {
      if (!Array.isArray(data)) throw new Error('Unexpected commit response.');
      return { items: data.map(item => ({
        title: text(item.commit?.message, 'Repository update').split('\n')[0],
        sha: text(item.sha).slice(0, 7), url: repositoryLink(item.html_url, `${REPO_URL}/commits/main/`),
        author: text(item.author?.login, text(item.commit?.author?.name, 'GitHub contributor')),
        date: text(item.commit?.committer?.date),
      })) };
    },
    valid(data) { return Array.isArray(data?.items); },
  },
};

export function createGitHubProvider({ fetcher = globalThis.fetch, storage = null, timeoutMs = 8000 } = {}) {
  async function load({ force = false, now = Date.now() } = {}) {
    let cache = {};
    try { cache = JSON.parse(storage?.getItem(CACHE_KEY) || '{}') || {}; } catch { /* Storage is optional. */ }
    const output = {};
    await Promise.all(Object.entries(sources).map(async ([name, source]) => {
      const saved = cache[name];
      const age = now - saved?.fetchedAt;
      const validSaved = source.valid(saved?.data) && Number.isFinite(age) && age >= 0;
      if (!force && validSaved && age < FRESH_MS) {
        output[name] = { ...saved, source: 'cache' };
        return;
      }
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const response = await fetcher(`${API_BASE}${source.path}`, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
          credentials: 'omit',
        });
        if (!response.ok) {
          if (response.status === 403 || response.status === 429) throw new Error('GitHub temporarily limited requests.');
          throw new Error(`GitHub returned HTTP ${response.status}.`);
        }
        const raw = response.status === 204 ? [] : await response.json();
        const data = source.normalize(raw, response.headers);
        cache[name] = { data, fetchedAt: now };
        output[name] = { ...cache[name], source: 'live' };
      } catch (error) {
        const reason = error?.name === 'AbortError' ? 'GitHub did not respond in time.' : text(error?.message, 'GitHub is unavailable.');
        output[name] = validSaved && age < STALE_MS
          ? { ...saved, source: 'stale', error: reason }
          : { data: null, source: 'unavailable', error: reason };
      } finally { clearTimeout(timer); }
    }));
    try { storage?.setItem(CACHE_KEY, JSON.stringify(cache)); } catch { /* Private browsing/quota limits are fine. */ }
    return output;
  }
  return { load };
}

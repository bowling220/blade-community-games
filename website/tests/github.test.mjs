import test from 'node:test';
import assert from 'node:assert/strict';
import { createGitHubProvider, CACHE_KEY, FRESH_MS, STALE_MS, REPO_URL, repositoryLink } from '../github.mjs';

const NOW = 1_800_000_000_000;
function memory(initial = {}) {
  const entries = new Map(Object.entries(initial));
  return { getItem: key => entries.get(key) ?? null, setItem: (key, value) => entries.set(key, value) };
}
function successful(url) {
  let body = { stargazers_count: 0, open_issues_count: 99 };
  if (url.includes('/contributors?')) body = [{ login: 'actual-contributor' }];
  else if (url.includes('/search/issues?')) body = { total_count: 3, incomplete_results: false, items: [{ number: 9, title: 'A real issue', html_url: `${REPO_URL}/issues/9`, user: { login: 'someone' }, updated_at: '2026-12-05T16:00:00Z' }] };
  else if (url.includes('/commits?')) body = [{ sha: '123456789', html_url: `${REPO_URL}/commit/123456789`, commit: { message: 'A change\n\nDetails', committer: { date: '2026-12-05T16:00:00Z' }, author: { name: 'A contributor' } } }];
  return new Response(JSON.stringify(body), { status: 200 });
}

test('uses real zero counts and the issue-only search count, not the PR-inclusive repository count', async () => {
  const snapshot = await createGitHubProvider({ fetcher: async url => successful(url) }).load({ now: NOW });
  assert.equal(snapshot.repository.data.stars, 0);
  assert.equal(snapshot.issues.data.count, 3);
  assert.equal(snapshot.contributors.data.count, 1);
  assert.equal(snapshot.activity.data.items[0].title, 'A change');
  assert.equal(snapshot.activity.data.items[0].author, 'A contributor');
  assert.ok(Object.values(snapshot).every(item => item.source === 'live'));
});

test('fresh cache avoids all requests; refresh explicitly bypasses it', async () => {
  let requests = 0;
  const provider = createGitHubProvider({ storage: memory(), fetcher: async url => { requests++; return successful(url); } });
  await provider.load({ now: NOW });
  const cached = await provider.load({ now: NOW + FRESH_MS - 1 });
  assert.equal(requests, 4);
  assert.ok(Object.values(cached).every(item => item.source === 'cache'));
  await provider.load({ now: NOW + 100, force: true });
  assert.equal(requests, 8);
});

test('a failed source does not hide successful independent feeds', async () => {
  const snapshot = await createGitHubProvider({ fetcher: async url => url.includes('/contributors?') ? new Response('{}', { status: 429 }) : successful(url) }).load({ now: NOW });
  assert.equal(snapshot.contributors.source, 'unavailable');
  assert.equal(snapshot.contributors.data, null);
  assert.match(snapshot.contributors.error, /limited/);
  assert.equal(snapshot.issues.source, 'live');
  assert.equal(snapshot.activity.source, 'live');
});

test('failed refresh labels saved values stale and does not reset their original timestamp', async () => {
  const storage = memory();
  await createGitHubProvider({ storage, fetcher: async url => successful(url) }).load({ now: NOW });
  const snapshot = await createGitHubProvider({ storage, fetcher: async () => { throw new Error('Offline'); } }).load({ now: NOW + FRESH_MS + 1 });
  assert.ok(Object.values(snapshot).every(item => item.source === 'stale' && item.fetchedAt === NOW));
  assert.equal(snapshot.repository.data.stars, 0);
});

test('expired or future-dated cache never masquerades as current data', async () => {
  for (const stamp of [NOW - STALE_MS - 1, NOW + 1000]) {
    const storage = memory({ [CACHE_KEY]: JSON.stringify({ repository: { data: { stars: 9000 }, fetchedAt: stamp } }) });
    const snapshot = await createGitHubProvider({ storage, fetcher: async () => new Response('{}', { status: 503 }) }).load({ now: NOW });
    assert.equal(snapshot.repository.source, 'unavailable');
    assert.equal(snapshot.repository.data, null);
  }
});

test('blocked or malformed local storage does not prevent live data', async () => {
  for (const storage of [memory({ [CACHE_KEY]: '{broken' }), { getItem() { throw new Error('Denied'); }, setItem() { throw new Error('Denied'); } }]) {
    const snapshot = await createGitHubProvider({ storage, fetcher: async url => successful(url) }).load({ now: NOW });
    assert.equal(snapshot.repository.source, 'live');
  }
});

test('contributor pagination is a labeled lower bound; empty repository contributors support HTTP 204', async () => {
  const more = await createGitHubProvider({ fetcher: async url => url.includes('/contributors?') ? new Response(JSON.stringify([{ login: 'one' }]), { headers: { link: '<https://api.github.com/example?page=2>; rel="next"' } }) : successful(url) }).load({ now: NOW });
  assert.equal(more.contributors.data.hasMore, true);
  const empty = await createGitHubProvider({ fetcher: async url => url.includes('/contributors?') ? new Response(null, { status: 204 }) : successful(url) }).load({ now: NOW });
  assert.deepEqual(empty.contributors.data, { count: 0, hasMore: false });
});

test('partial search results and malformed counts fail honestly rather than inventing totals', async () => {
  const snapshot = await createGitHubProvider({ fetcher: async url => url.includes('/search/issues?') ? new Response(JSON.stringify({ total_count: 100, incomplete_results: true, items: [] })) : new Response(JSON.stringify({ stargazers_count: -1 })) }).load({ now: NOW });
  assert.equal(snapshot.issues.data, null);
  assert.equal(snapshot.repository.data, null);
});

test('request timeout releases the UI and reports unavailable data', async () => {
  const fetcher = (_url, { signal }) => new Promise((_resolve, reject) => signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError'))));
  const snapshot = await createGitHubProvider({ fetcher, timeoutMs: 5 }).load({ now: NOW });
  assert.ok(Object.values(snapshot).every(item => item.source === 'unavailable' && /in time/.test(item.error)));
});

test('dynamic links cannot turn API or cache content into script or off-site navigation', () => {
  for (const unsafe of ['javascript:alert(1)', 'https://github.com.evil.test/repo', 'https://evil.test/', 'https://github.com/someone/else/issues/1', '//evil.test']) assert.equal(repositoryLink(unsafe), REPO_URL);
  assert.equal(repositoryLink(`${REPO_URL}/issues/9`), `${REPO_URL}/issues/9`);
});

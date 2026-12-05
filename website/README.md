# Blade Community Games community website

A dependency-free static frontend, separate from future game code. The organizer authorized the website implementation; it does not choose a game engine or stack. All project/collective claims remain unofficial, volunteer-led and proposal-based.

## Deploy immediately on Render

Create **New → Static Site**, connect the GitHub repository, and enter:

| Setting | Exact value |
| --- | --- |
| Repository | `https://github.com/bowling220/blade-community-games` |
| Branch | `main` |
| Root directory | `website` |
| Build command | `node build.mjs` |
| Publish directory | `dist` |
| Environment variables | None |
| Node version | 24, selected by `website/.node-version` |
| Start command | None; this is a Static Site, not a Web Service |

No `npm install`, database, secret, API token, paid service or external font service is required. `render.yaml` at the repository root also defines the same Static Site and recommended security headers for an optional Blueprint deployment. Do not select a paid Web Service or database. The build copies only deployable frontend files, compressed images and the root `llms.txt` into `website/dist/`; it does not publish tests, build tools or repository internals.

Render executes the build from the configured root directory and resolves `dist` relative to it. Do not enter `website/dist` when Root Directory is already `website`. The build does not fetch GitHub data or require network dependencies. Select automatic deployment from `main` if desired. Render assigns the final `onrender.com` URL after deployment; no deployed URL is claimed by this repository setup.

The build also copies the repository-root `llms.txt`. If that file alone changes outside the website root, manually redeploy or include `llms.txt` in Render’s build filters; normal website changes already trigger deployment. See [Render monorepo behavior](https://render.com/docs/monorepo-support).

For dashboard-created sites, optionally copy these response headers from `render.yaml` into **Headers** (path `/*`). The Blueprint applies them automatically; simply having a `render.yaml` does not apply it to a manually created site:

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self' https://api.github.com; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'none'`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

No SPA rewrite is needed: the build emits a real `index.html` document for each page directory. `404.html` provides a useful missing-page view. Post-deploy smoke check: load the homepage on desktop and phone, navigate directly to `/games/` and refresh it, open/close the menu, select a different concept, filter specialties, follow a Discussion link, and confirm the GitHub feed either loads or shows an honest unavailable state. Test an unknown path for the 404 page.

## Separate pages

| URL | Content |
| --- | --- |
| `/`, `/index.html`, `/home/` | Homepage and community introduction |
| `/projects/` | Current game project and possible future projects |
| `/games/` | Community Game #001, concept previews and the open brief |
| `/specialties/` | All contribution areas and specialty filters |
| `/community/` | Ideas, proposals, introductions and contributor onboarding |
| `/activity/` | Real public GitHub statistics, issues and commits |
| `/roadmap/` | Community project stages |
| `/about/` | Collective vision, unofficial status and rights information |

The shared header and footer use ordinary page links with an active-page indicator. Pages work on direct entry or refresh without JavaScript routing. The only same-page fragment link is the accessibility skip link to the main content. GitHub data is requested only on the Activity page; filters and the concept picker initialize only where their markup exists.

References checked during setup: [Render Static Sites](https://render.com/docs/static-sites), [first deployment settings](https://render.com/docs/your-first-deploy), and [Blueprint specification](https://render.com/docs/blueprint-spec). Static Sites are free within Render’s applicable workspace quotas; no service was purchased or created during repository preparation.

## Build, preview and verify locally

Run from `website/` using Node 24:

```sh
node build.mjs
node check.mjs
node --test tests/github.test.mjs
node serve.mjs
```

Open the URL printed by the preview server, normally `http://127.0.0.1:4173`. If that port is occupied, run `node serve.mjs 4186`. Stop the preview with Ctrl+C. `serve.mjs` is only a local QA tool; never enter it as a Render start command. Reload the browser after rebuilding.

Two local QA modes use Content Security Policy to exercise real browser fallbacks without changing production code or inventing data:

```sh
node serve.mjs 4187 offline
node serve.mjs 4188 no-js
```

Use a new port/origin for offline mode so an existing public-data cache does not mask the empty-cache failure state. Offline mode blocks GitHub fetches; no-js mode blocks scripts while leaving the real content and navigation usable. CSP errors in those modes are expected. Normal preview uses the same CSP as the Blueprint.

`check.mjs` checks every built page and alias for page links, fragment-free navigation, local assets, duplicate IDs, a single main heading, resolved template slots, module imports, concept assets and output size. The Node test suite exercises real failure classes: zero counts, issue-only totals, partial failures, cache freshness and expiry, denied/corrupt storage, contributor pagination, incomplete API results, timeouts and unsafe links. Browser QA is still necessary for layout, contrast, focus and interactions.

## Public GitHub integration

`github.mjs` provides the `createGitHubProvider().load()` boundary consumed by `app.js`. It performs four public, credential-free requests:

| Source | Display |
| --- | --- |
| Repository metadata | Actual star count, including zero |
| Repository contributors | Code contributor count; `+` explicitly means more than the first 100 entries |
| Search restricted to `is:issue is:open` | Actual open-issue total excluding PRs, plus four recently updated issues |
| Main-branch commits | Four actual recent commit summaries, authors, timestamps and links |

These are not community member counts. Non-code contributor recognition remains in CONTRIBUTORS.md. Project phase, roadmap and proposal text are maintained manually and labeled accordingly; they are not claimed to be live Projects API data.

Each response is cached locally in the browser for ten minutes. After a failed refresh, a previously successful response may be shown for up to 24 hours, with a **saved data** label and the original fetch timestamp. After that, unavailable counts show `—`, never a made-up zero. Partial failures do not hide successful sources. Requests time out after eight seconds. Refresh retries; it does not authenticate or evade rate limits. Without JavaScript, all core content, navigation and GitHub links remain usable.

GitHub’s unauthenticated API is IP-rate-limited and search has separate limits. Availability is not guaranteed; no token belongs in this static frontend. Public payloads are rendered as text, dynamic links are restricted to this repository on GitHub, and no remote HTML is injected. Only the public cache is written to localStorage; there is no tracking, account storage or session token. See [GitHub API rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api).

## Structure and future integration

```text
website/
  index.html             Shared HTML layout template (rendered at build time)
  content/*.html         Page content fragments
  pages.mjs              Route manifest, page titles and navigation entries
  style.css              Shared responsive styling
  app.js                 Menu, filters, concept picker and data presentation
  github.mjs             Replaceable read-only data provider
  config.mjs             Public concept metadata
  assets/                Local favicon and compressed preview images
  build.mjs              Dependency-free static packaging
  check.mjs, tests/       Validation
  serve.mjs              Local preview only
  dist/index.html        Generated homepage; /home/index.html is an alias
  dist/*/index.html      Generated page documents; all dist/ output is ignored
```

See [ARCHITECTURE.md](ARCHITECTURE.md) for the future Cloudflare D1 and Discord OAuth boundary. They are not currently connected, and no sign-in buttons, pretend forms, user profiles or member counts are displayed. No game implementation is included.

## Visual provenance and maintenance

The website evolves the HTML/CSS starter on `feature/community-website` and uses an original typographic wordmark, local system fonts and restrained purple accents. It contains no Max Blade logo, likeness or personal branding. The five JPEG previews are resized/re-encoded copies of the existing organizer-requested AI mockups in `docs/concepts/images/*-gameplay-v1.png`; the original PNGs and sketch galleries remain unchanged. They are visibly labeled as unselected AI-generated proposals. Exact original generation prompts remain in `docs/concepts/PROMPTS_MOCKUPS.md`.

Original website software is MIT; original website prose and favicon artwork are CC BY 4.0. Both allow commercial reuse. See [LICENSING.md](LICENSING.md) for exact scope, full terms, attribution, and excluded concept previews/third-party material. The broader [rights and licensing hold](../docs/RIGHTS_AND_LICENSING.md) still applies outside that scope. Code/documentation work was prepared with Codex at the organizer’s request; credit for initial organization and direction remains with @bowling220. Meaningful future contributions should be credited through CONTRIBUTORS.md.

Update manual phase/project copy when the community records decisions. Keep `config.mjs`, image filenames and the HTML initial preview aligned. Do not add a backend until its scope, permissions and security design are agreed. The site can deploy now; future profiles, authentication, submissions, persistent voting and team management remain future work.

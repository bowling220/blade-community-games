# Phase 1 validation

Verified locally on December 5, 2026. Render deployment itself has not been created or run; final CDN and custom-domain behavior need a post-deploy smoke check.

- Dependency-free build succeeded using Node 24. Built output is approximately 750 KB including all five compressed concept images; images range from about 100–200 KB each.
- Built-site check passed for 46 HTML links/assets, all section targets, duplicate IDs, module imports and all five concept images. Nine distinct GitHub documentation targets were also verified against repository files.
- Ten Node tests passed for API normalization, genuine zero counts, issue totals excluding PRs, fresh-cache suppression and forced refresh, partial failures, stale/expired/future-dated cache, blocked/malformed storage, contributor lower bounds/empty results, incomplete responses, timeouts and safe dynamic links.
- Desktop Chrome rendered actual repository stars, code-contributor count, issue-only total, four issue links and four real main-branch commits. Refresh completed. No browser console warnings/errors in normal preview, including under the Blueprint CSP.
- Concept picker checked across all five options; each updates image, title, alternative text and announcement. Specialty filters returned three build, three creative, two support and all eight interest groups as expected.
- Responsive checks at 320, 390 and 768 CSS pixels showed no horizontal page overflow. Desktop and mobile layouts were visually inspected. Mobile menu opens, closes after navigation, and closes with Escape; skip link receives visible keyboard focus. Roadmap/onboarding navigation and custom 404 return navigation were checked.
- With API connections blocked by preview CSP and no prior same-origin cache, the real UI displays unavailable feeds and `—` counts, keeping repository links usable. No invented zero/member statistics appear.
- With scripts blocked by preview CSP, mobile navigation remains visible, all eight specialties remain readable, and onboarding links work. Nonfunctional enhancement controls remain hidden.
- Representative text contrast pairs measured 16.68:1 (main text), 8.51:1 (muted surface text), 7.69:1 (purple links), and 8.71:1 (button text), exceeding 4.5:1. Focus styles, semantic landmarks, labels, live status messages and reduced-motion CSS are present. This is not a full assistive-technology certification or a real-device Safari test.
- Original repository PNGs, game proposals, issue templates, Discussions, contribution workflow, rights documents and branch protection were preserved. Only the community website and its documentation/build configuration were added or updated.

Repeatable commands and offline/no-JS preview modes are in [README.md](README.md). Future D1/OAuth work is design guidance only, not a connected or tested backend.

## Local multi-page revision

The site is split into eight standalone pages: Home, Projects, Games, Specialties, Community, Activity, Roadmap and About. The homepage also resolves at `/index.html` and `/home/`. Each page has its own title/description and one main heading; a shared build-time layout provides consistent navigation and active-page indicators. Navigation uses real paths, with only the accessibility skip link using a fragment.

Validation for the local revision:

- Build passed for eight pages plus the home alias. The built-site check passed for nine page documents plus 404, 219 links/assets, all page/section targets, duplicate IDs, template slots, imports and concept images.
- All ten existing GitHub-provider tests passed. Shared JavaScript now initializes optional filters, concept previews and refresh controls only on their relevant pages; no shared-script errors were observed across all eight pages after the fix.
- Browser navigation reached every page with the correct title and active state. Direct entry and reload on Games, the `/games` to `/games/` local redirect, `/home/` and `/index.html` were checked. The concept picker and specialty filters work after moving to separate pages.
- All eight routes showed no horizontal overflow at 320 CSS pixels. Mobile navigation and page transitions were checked at 390 pixels, and desktop Games/Community layouts were visually inspected.
- Activity still renders real GitHub counts, issues and commits. Other pages do not make GitHub API requests. Shared stylesheet/assets use root-relative paths so nested-page reloads work.

Render build and publish settings are unchanged. This revision was prepared and verified locally, then committed at the organizer’s request. Remote publication and deployment are separate steps.

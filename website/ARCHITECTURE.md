# Static now, a server boundary later

## Phase 1: the deployed site

Render serves `dist/` as static files. `app.js` owns UI behavior; `github.mjs` is an isolated public read-only provider returning per-source `{ data, source, fetchedAt, error? }` records. This keeps transport/cache/failure behavior outside presentation. `config.mjs` stores public concept metadata only. There is no authenticated session, backend, database schema, private data collection or write API.

The build combines the shared `index.html` layout template, `pages.mjs` route manifest and `content/*.html` fragments into standalone HTML documents under page directories. Navigation uses real URLs, not hash sections or client-side routing. Header/footer content and active-page state are generated consistently at build time. JavaScript enhancements are optional and initialize only on relevant pages; public GitHub requests run only when the Activity markup is present.

The `createGitHubProvider().load()` contract is the seam for future server-supplied public project information. Replacing this provider must preserve clear source/timestamps and unavailable states, and must not label repository statistics as membership. Maintain the phase text through reviewed content changes rather than inferring consensus from activity.

## Future Cloudflare D1

If the community approves member profiles, submissions, teams or persistent voting, introduce a separately deployed backend (for example a Worker API) that alone holds a D1 binding. The browser calls an agreed HTTPS API and never receives database credentials. Keep backend code, migrations and its deployment lifecycle outside `website/`—for example a future `services/community-api/` directory. No such service or database is created by this phase.

Before implementing it, define the data model, permissions, consent/retention policy, migration strategy, input validation, request limits and authorization for every read and write. Do not assume that a public proposal vote settles rights. The static frontend should continue to show public content when the API is down.

## Future Discord OAuth

OAuth callback handling, client secret, authorization-code exchange, state validation and session creation must live on the backend. Use a documented authorization flow, secure session cookies, explicit allowed origins and server-side authorization; account linkage alone does not grant repository or moderation permissions. Do not put a Discord client secret, GitHub token or session token into Render static build variables, JavaScript, URLs or localStorage. Rendering a login button must wait until a complete real flow is implemented.

The exact cross-origin/session arrangement requires a deployment design and current provider documentation before implementation. No OAuth application, callback URL, session mock or pretend member form is supplied now. If connecting the frontend to a new API later, revise its CSP `connect-src`, CORS and credential policy deliberately.

When Cloudflare work is actually authorized, use the `cf` CLI unless that project has a Wrangler configuration file. Phase 1 does not deploy or select Cloudflare infrastructure.

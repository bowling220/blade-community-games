# Instructions for contributors and AI agents

## Entry points

Start with local `llms.txt` for the context index, `docs/AGENT_QUICKSTART.md` for terminal and harness onboarding, and `docs/prompts/START_HERE.md` for the portable starter prompt. In a checkout, read local files from the current branch; raw `main` URLs are for remote onboarding. These helpers do not replace the project policies below or grant additional permissions. Keep their summaries and links aligned when policies change.

## Current scope

This repository is in community formation and concept collection. Work on documentation, onboarding, proposals, and organization only. Do not implement gameplay, choose a concept or technology stack, acquire services, send invitations, or imply endorsement by Max Blade. No personal branding, logos, or copyrighted assets without permission.

The organizer has separately authorized the static community website in `website/`. Follow its `AGENTS.md` and `README.md` for the website build, checks and Render configuration. Website frontend tooling does not select the community game's technology stack; gameplay remains out of scope.

Read README.md, CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md, docs/COMMUNITY_DECISIONS.md, and docs/RIGHTS_AND_LICENSING.md before work. Respect the development gates in ROADMAP.md. The website has scoped MIT/CC BY 4.0 terms in `website/LICENSING.md`; preserve notices and exclusions. Public visibility alone is not a software or asset license. Do not independently decide ownership, revenue sharing, licensing, or monetization.

## Coordinated work

- Work from a claimed issue with explicit scope, expected files, acceptance criteria, and dependencies.
- Use a separate branch or worktree for each concurrent task. Ask the maintainer to resolve overlapping ownership in the issue.
- Inspect current files and git status before edits; preserve unrelated changes. Never overwrite another worker’s edits or force-push a shared branch.
- Keep diffs focused. Avoid generated bulk rewrites, unrelated formatting, destructive resets, and unsolicited dependency installation.
- Rebase or merge carefully against current main; inspect conflicts and preserve both contributors’ intent. Escalate ambiguous conflicts.
- Record material AI assistance, verification performed, limitations, and attribution in the PR. Never claim unrun tests passed.
- Require owner review and follow the current review policy in CONTRIBUTING.md. During the sole-maintainer phase, the organizer may authorize merging a checked foundation/documentation PR without independent approval. Do not represent this as independent review. Never bypass branch protection, change review rules without owner authorization, or grant agent credentials extra permissions.

## Security and infrastructure

Never commit secrets, API keys, personal information, private logs, or credentials. Redact examples and inspect staged diffs. Do not send private material to external tools or AI providers. Use SECURITY.md for sensitive reports. Do not purchase hosting, subscriptions, or services.

When interacting with Cloudflare, use the `cf` CLI unless the project has a Wrangler configuration file.

## Validation and delivery

No application, build system, or runtime has been selected. For documentation, check relative links, template syntax, clarity, accessibility, and scope. When the community later selects tooling, document exact setup and validation commands before using them. Summarize what changed, why, verification, unresolved decisions, and credit. Do not fabricate contributors or decisions.

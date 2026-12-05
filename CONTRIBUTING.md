# Contributing to Blade Community Games

Everyone is welcome, including first-time contributors and people who prefer non-programming work. This is an unofficial community initiative with no endorsement from Max Blade. Choose work you enjoy; multiple specialties are encouraged. Read the [Code of Conduct](CODE_OF_CONDUCT.md), [categories](docs/CONTRIBUTION_CATEGORIES.md), and [rights hold](docs/RIGHTS_AND_LICENSING.md) first.

## Start without writing code

Introduce yourself in General Discussions, suggest a concept in Ideas, ask in Q&A, improve onboarding, or help clarify a task. Written descriptions and accessible text alternatives are welcome. Do not share personal contact details, credentials, or private material. No portfolio, paid tool, or experience level is required.

## Claim a task

Find an unassigned issue marked `status: ready` and preferably `good first issue` or `help wanted`. Comment with the part you want to take, likely files, and a rough availability estimate if helpful. A maintainer confirms the claim and assigns the issue when possible; people without write access can still claim by comment. Wait for confirmation before overlapping work. Ask to split tasks when several people want to help. Give a brief progress update at least weekly; after seven days without an update a maintainer will check in, then may reopen the task after another seven days. Stepping away is always okay.

## Fork and open a pull request

1. Fork the public repository to your own account using GitHub’s **Fork** button.
2. Clone your fork and add this repository as `upstream`.
3. Create a focused branch from current `upstream/main`, for example `docs/42-onboarding`.
4. Make only the agreed change. Read the issue and relevant files before editing. Coordinate shared files in the issue.
5. Review the diff for unrelated edits, private data, provenance, and accessibility. Validate links and formatting for documentation. Once a stack exists, run its documented checks and report actual results.
6. Push to your fork and open a PR targeting this repository’s `main`. Use the template, link the issue, explain verification, and request appropriate credit.
7. Respond to review and resolve conversations. Update against current main and retest after resolving conflicts. Never overwrite another contributor’s work to resolve a conflict.

Example (replace YOUR-USERNAME and issue number):

```sh
git clone https://github.com/YOUR-USERNAME/blade-community-games.git
cd blade-community-games
git remote add upstream https://github.com/bowling220/blade-community-games.git
git fetch upstream
git switch -c docs/42-onboarding upstream/main
# Make and inspect your changes, then commit and push your branch.
git push -u origin docs/42-onboarding
```

Keep PRs small. Draft PRs are useful for early feedback. During the initial sole-maintainer phase, every change still goes through a PR and owner review, but a second person’s formal approval is not required. The organizer may authorize an agent to submit and merge a checked foundation/documentation PR. This is not independent review and must not be described as such. Before granting anyone else write access, restore one independent approving review. Maintainers merge only reviewed changes with relevant checks completed and conversations resolved.

## Work alongside people and agents

For a ready-to-paste harness prompt and terminal commands, start with the [agent quickstart](docs/AGENT_QUICKSTART.md). [llms.txt](llms.txt) is the discovery index; [the starter prompt](docs/prompts/START_HERE.md) guides an agent through onboarding and confirmed task selection. In a checkout, read local files from your current branch.

Each task should state its owner, boundaries, dependencies, acceptance criteria, and expected files. Use separate branches or worktrees for simultaneous tasks. Coordinate shared documents and integration points before edits. Re-read changed files before integrating. No destructive resets, blanket file replacements, force-pushing shared branches, or unrelated cleanup. Follow [AGENTS.md](AGENTS.md).

AI assistance is welcome and optional. Disclose material AI assistance in the PR, explain what you reviewed, and list checks you actually ran. You remain responsible for correctness, security, originality, and permitted use of inputs and outputs. Do not upload private code, personal information, or secrets to AI services. No paid subscription is required.

## Bugs and security

Search existing issues, then use **Bug report** with reproduction steps, expected and actual behavior, environment, and redacted evidence. Maintainers triage severity and scope, add category/difficulty/priority/status labels, and create a focused fix task. A fix PR references the issue, reproduces the fault, verifies the change and nearby behavior, and records validation. Close after review and verification; reopen if reproduction persists.

For vulnerabilities or credentials, use [SECURITY.md](SECURITY.md), never a public issue.

## Rights and recognition

Do not submit substantial game code, production assets, third-party assets, or work with unclear rights during the hold. The website has [scoped MIT and CC BY 4.0 terms](website/LICENSING.md); explicitly confirm the applicable terms for original website contributions in your PR and identify third-party sources separately. Do not expand these licenses to game or other repository work, or add an ownership assignment, revenue promise, or monetization decision without the community agreement process. Credit is separate from ownership, compensation, and permissions. Add your preferred public name and contribution links to [CONTRIBUTORS.md](CONTRIBUTORS.md), or ask a maintainer; attribution can be anonymous or omitted at your request.

# Bring your own agent

Use any assistant or terminal harness that can read Markdown files or fetch URLs. No paid AI subscription, project runtime, or package installation is required. You choose the tool and remain responsible for its changes. This guide supports documentation, planning, ideas, research, and community work while the game direction remains open.

## Fastest start: paste one prompt

For the authorized static website, read [website licensing](../website/LICENSING.md): original software is MIT, original website prose and favicon are CC BY 4.0, and concept illustrations are excluded. Preserve notices and confirm applicable contribution terms in the PR. Future game licensing remains undecided.

Paste this into your assistant:

```text
Help me contribute to Blade Community Games. Read
https://raw.githubusercontent.com/bowling220/blade-community-games/main/llms.txt
then follow the portable starter prompt and required context links.
Start with onboarding and finding a task that fits my interests.
Do not edit until the task scope and claim are confirmed.
```

The complete [starter prompt](prompts/START_HERE.md) is also available as a file. If your harness has an attach-file or context-file option, attach it along with `llms.txt` and `AGENTS.md`. If it cannot follow URLs, use a local checkout and ask it to read the local required files. File attachment flags and automatic discovery differ by tool: this repository does not claim that every harness automatically loads `llms.txt` or `AGENTS.md`. No configuration file or executable is installed into your harness.

## Terminal: get a checkout

With GitHub CLI already installed and signed in, run these commands in an empty parent directory. They work in Bash and PowerShell:

```sh
gh repo fork bowling220/blade-community-games --clone
cd blade-community-games
git status --short
git remote -v
```

This creates your public fork and a local clone, giving you somewhere to push without direct write access to the community repository. If you already have a checkout, use it rather than cloning over it. If you do not use GitHub CLI, use GitHub's **Fork** button and the [Git instructions in CONTRIBUTING.md](../CONTRIBUTING.md#fork-and-open-a-pull-request).

Open your preferred agent in that folder and paste:

```text
Read llms.txt, AGENTS.md, docs/AGENT_QUICKSTART.md, and
docs/prompts/START_HERE.md from this checkout. Follow the starter prompt.
My interests are: [your interests].
My task is: [issue URL, or help me find one].
```

Use files from the checked-out branch so the instructions match the work being reviewed. The published raw `main` URLs describe the merged default branch, not unpublished PR changes.

## Terminal: print the starter prompt

Bash, macOS, or Linux:

```sh
cat docs/prompts/START_HERE.md
```

PowerShell:

```powershell
Get-Content -Raw .\docs\prompts\START_HERE.md
```

Without a checkout, fetch the public index as text:

```sh
curl -fsSL https://raw.githubusercontent.com/bowling220/blade-community-games/main/llms.txt
```

PowerShell alternative:

```powershell
(Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/bowling220/blade-community-games/main/llms.txt').Content
```

Read or attach the output as context. These commands fetch text; they do not execute it. If a request fails, check the URL and connectivity instead of assuming the policy contents.

## Pick and claim a task

With GitHub CLI, inspect current available work:

```sh
gh issue list --repo bowling220/blade-community-games --state open --label "status: ready" --json number,title,url,assignees,labels
```

Choose an unassigned issue, then read its full description and comments. For example, replace `123` with the actual issue number:

```sh
gh issue view 123 --repo bowling220/blade-community-games --comments
```

Your agent can draft this comment for you to review and post:

```text
I'd like to claim this task.
Scope:
Likely files:
Acceptance criteria:
Dependencies or overlap:
Optional availability / support needed:
```

Wait for maintainer confirmation. A `status: ready` label, empty assignee field, or agent suggestion alone does not reserve a task. If there are no matches, suggest a planning improvement in Discussions. Never start gameplay to fill an empty queue.

## Make the agreed change

Follow [CONTRIBUTING.md](../CONTRIBUTING.md) for branches, pushes, and PR submission. Confirm your `upstream` remote points to `https://github.com/bowling220/blade-community-games.git` before fetching; add it using the contributing guide if missing. Start each concurrent task on its own branch or worktree. Leave another session's files alone, and coordinate shared files in the issue.

Have the agent report scope, actual validation, limitations, AI assistance, provenance, and credits using the [PR template](../.github/pull_request_template.md). There is no application install, build, or test command yet. For docs, inspect links, formatting, examples, and the staged diff. During the sole-maintainer phase, changes require a PR and owner review, with no second-person approval requirement. The organizer may authorize merging a checked foundation/documentation PR; this does not count as independent approval. Restore independent approval before anyone else receives write access. Agents must not bypass protection or change review rules on their own.

## Handoff between sessions

Use a short note in the PR, or a local note that contains no secrets:

```text
Issue and confirmed claim:
Branch / worktree / latest commit:
Agreed scope and acceptance criteria:
Files changed and any overlapping work:
Decisions or dependencies still pending:
Checks actually run and results:
Known limitations:
Next step:
AI assistance / sources / contributor credit:
```

The next session must re-read current instructions, issue state, and git status. A handoff records context; it does not grant permission to expand the task or override another contributor's work.

## Keep the entry points current

`AGENTS.md` and the linked project policies contain the working rules. `llms.txt` is the short discovery index; the starter prompt and this guide are onboarding helpers. When policies or paths change, update affected summaries and links in the same PR. Avoid copying the entire policy set into tool-specific files that can drift. The index follows the Markdown discovery approach described in [the llms.txt proposal](https://llmstxt.org/).

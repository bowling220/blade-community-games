# Maintainer and community operations

## Roles and access

@bowling220 is the initial organizer and repository owner. Public contributors can discuss, file issues, fork, and submit PRs without write access. No additional collaborators have been invited. Trust and additional permissions should follow demonstrated collaboration and a discussion of responsibilities, using minimum necessary access. Repository ownership does not settle ownership of contributed work.

## Inviting community members

Wait for the organizer to provide GitHub usernames. For ordinary participation, share the public repository and onboarding link; no collaborator invitation is needed. Do not scrape community members or send unsolicited invitations.

For an explicitly authorized trusted collaborator, the owner can use **Settings → Collaborators → Add people**, select the exact supplied username, verify the account, and explain the intended access before sending. On a personal repository, collaborator access is broad; use forks for most contributors. An organization with teams and finer roles can be considered later without creating or migrating one now. Periodically review access and remove it when no longer needed. Never share account credentials.

## Triage and claims

Check new items for scope, duplicates, privacy, and the Code of Conduct. Apply a category, difficulty, priority, and one status. Add `help wanted` when participation is invited and `good first issue` only when scope and instructions are newcomer-friendly. Confirm claims before marking work in progress. Check stale claims as described in CONTRIBUTING.md. Do not accept gameplay or stack implementation during formation.

## Board workflow

Public board: https://github.com/users/bowling220/projects/1

| Status | Meaning / next gate |
| --- | --- |
| Ideas | Unreviewed ideas, planning, and concept collection |
| Community Voting | Announced community discussion or voting window |
| Approved | Decision recorded; prerequisites still to prepare |
| Ready for Development | Clear scope, acceptance criteria, dependencies, rights, and review path; formation tasks can be ready without authorizing game development |
| In Progress | Claim confirmed and work underway |
| Under Review | PR or deliverable awaiting owner review; independent approval once more reviewers join |
| Testing | Agreed verification underway |
| Completed | Acceptance verified, PR merged when applicable, and credits checked |

Add accepted issues from this repository to the board and set Status. Keep the issue’s `status:` label aligned manually; labels and board fields do not automatically synchronize. `status: blocked` is an extra issue label, with the blocker described in a comment, not an extra board column. A Discussion can be linked from a tracking issue. Closing an issue as unplanned does not mean the work was completed; record why.

## Review and integration

Main requires a pull request, resolved conversations, and blocks force pushes/deletion, including for the owner. During the sole-maintainer phase the required independent approval count is zero; the owner reviews contributions and may authorize an agent to merge checked foundation/documentation PRs. This is not independent review. Restore one independent approving review before granting anyone else write access. Stale review dismissal remains configured. There are no application checks yet because there is no stack. Do not bypass protection. Check scope, conflicts, security, rights, accessibility, validation, and credits before merging; prefer focused squash merges.

## Setup and remaining configuration

See [SETUP_STATUS.md](SETUP_STATUS.md) for verified setup and any remaining manual steps. For now, use public issues for ordinary, non-sensitive questions and GitHub’s Report content for abuse. A private Discord moderation route can be added once the organizer supplies the exact handle/link; no email contact is planned. Never ask for confidential reports in public issues. Announce the concept participation period only when the organizer is ready to welcome the community. Native poll choices and deadlines are created when an actual vote is ready, not preselected during setup.

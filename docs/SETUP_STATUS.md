# Foundation setup status

Repository: https://github.com/bowling220/blade-community-games

Board: https://github.com/users/bowling220/projects/1

## Configured

- Public repository with the requested description, display title in the README, and tagline. GitHub uses the repository slug in navigation; the project and documentation use **Blade Community Games**.
- Core documentation, all requested contribution categories, onboarding, rights hold, moderation expectations, security reporting, task claims, and human/agent collaboration guidance.
- Discussions enabled with Announcements, General, Ideas, Polls, Q&A, and Show and tell categories. Forms for Ideas, General, and Polls; a reusable proposal template in `docs/templates/PROPOSAL.md`.
- Five initial topics: [welcome](https://github.com/bowling220/blade-community-games/discussions/1), [introductions](https://github.com/bowling220/blade-community-games/discussions/2), [concept collection](https://github.com/bowling220/blade-community-games/discussions/3), [rights and governance](https://github.com/bowling220/blade-community-games/discussions/4), and [decision agenda](https://github.com/bowling220/blade-community-games/discussions/5).
- Public Projects board with Ideas, Community Voting, Approved, Ready for Development, In Progress, Under Review, Testing, and Completed. Default repository selected. New items default to Ideas. Other inherited status-changing/closing workflows disabled so review and completion gates stay deliberate. Labels and project fields require manual alignment.
- Four issue forms (bug, contribution task, proposal tracking, contributor interests), security and Discussion contact links, and a PR template.
- 38 configured labels spanning difficulty, priority, category, status, and contribution types, including `good first issue` and `help wanted`; GitHub default labels may also remain.
- Five unassigned planning issues and one foundation/milestone-planning milestone. No tasks are claimed on anyone’s behalf.
- Private vulnerability reporting enabled.
- Main protected with required PRs, stale approval dismissal, resolved conversations, administrator enforcement, and blocked force pushes/deletion. During the sole-maintainer phase the required independent approval count is zero; owner review and authorized foundation/documentation merges apply. Restore one independent approval before granting other contributors write access. Squash merge supported; merged branches automatically deleted. No application CI required until a stack and appropriate checks are agreed.

## Owner actions before broad launch

1. A community invitation has been shared in the Discord channel. Provide exact GitHub usernames if repository collaborator invitations are also desired. Ordinary participation only needs the public link; see [invitation guidance](MAINTAINERS.md#inviting-community-members).
2. Optionally supply the exact Discord handle or private contact link to publish for moderation. No email is planned. For now GitHub Report content handles abuse reports and public issues handle only non-sensitive questions. No private contact details have been invented or published.
3. Announce the community launch and explicit concept collection window (at least 14 days), then follow the documented discussion and voting process. No vote or final deadline has been selected during setup. Create native poll options in GitHub when a specific vote is ready; repository form files cannot preconfigure the choices for a future native poll.
4. Reach explicit agreement on rights, ownership, licensing, monetization, and any revenue arrangement before substantial development. No LICENSE file or commercial terms have been selected.

## Operational notes

The CLI credential lacks Projects scopes. The board was configured through the signed-in browser without expanding token permissions. Future CLI automation for Projects would need an appropriately authorized `project` scope; manual board use remains available. No paid service, hosting, stack, gameplay, official affiliation, or Max Blade branding has been introduced.

The organizer is currently the sole maintainer and authorized publishing the checked agent-onboarding foundation PR without a second reviewer. This is owner-authorized integration, not independent review. Before granting anyone else write access, restore one independent approving review. Account ownership and organizer credit do not substitute for independent review.

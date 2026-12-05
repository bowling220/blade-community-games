# Community website licensing

The organizer authorized these terms on December 5, 2026 for the static community website. They do not license the entire repository or decide terms for a future game.

| Material | Terms |
| --- | --- |
| Original website software: HTML markup and layout, CSS, JavaScript, build/preview/check scripts, tests, configuration, and technical documentation under `website/` | [MIT](LICENSES/MIT.txt) |
| Original website prose in `content/*.html`, page titles/descriptions, and the original `assets/favicon.svg` graphic | [CC BY 4.0](LICENSES/CC-BY-4.0.txt) |
| `assets/concepts/*.jpg` and their source concept images outside `website/` | Excluded from this grant; see below |
| Third-party work and public GitHub API data | Their existing rights/terms apply; not relicensed here |

The HTML structure is MIT; the original prose inside it is CC BY 4.0. Generated pages preserve this division. Deployment configuration in the repository-root `render.yaml` is also MIT. Files outside this scope retain their existing status under the [repository rights policy](https://github.com/bowling220/blade-community-games/blob/main/docs/RIGHTS_AND_LICENSING.md).

Both licenses permit commercial reuse. MIT requires preserving its copyright and permission notice. CC BY 4.0 requires appropriate credit, a license link, and an indication of changes, with further details in the full terms. Suggested credit: “Blade Community Games website — Blaine Oler (@bowling220) and credited contributors,” linking to https://github.com/bowling220/blade-community-games and https://creativecommons.org/licenses/by/4.0/. Preserve applicable individual credits too.

## Concept previews and other exclusions

The existing AI-generated concept previews are planning illustrations imported from `docs/concepts/`; they are not newly licensed by this website decision. Their prompts and provenance remain in that directory. No exclusive copyright or reuse permission is promised for those outputs. Obtain any needed permissions separately; do not treat the website license as permission for third-party work, Max Blade branding, or an endorsement.

## Contributing

For new original work within the licensed website scope, explicitly confirm in your PR that you have permission to submit it under the applicable terms above. Identify any third-party material and its source, license, notices, and modifications separately. Disclose material AI assistance and check its provenance. Work with incompatible or unclear permissions must not be merged.

Contributors retain any copyright they hold; submission does not assign it to the organizer. These terms establish no compensation, revenue sharing, or ownership of future games. Do not retroactively apply them to someone else's existing work without permission. Keep credits in CONTRIBUTORS.md and preserve individual notices. Copies of both full license texts and this scope notice are included in the deployed site.

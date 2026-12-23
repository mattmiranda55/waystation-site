# waystation-site

The promotional site for [Waystation](https://github.com/mattmiranda55/waystation), served at waystation.mattmiranda.dev. Vue 3 and Vite, run with Bun.

## Development

```bash
bun install
bun run dev
```

`bun run build` type checks and writes the site to `dist/`. `bun run preview` serves that build.

## Deploying

The site runs as a Cloudflare Worker with static assets, named `waystation-site`. Workers Builds builds and deploys it on every push to `master`.

| Setting | Value |
| --- | --- |
| Git repository | `mattmiranda55/waystation-site` |
| Production branch | `master` |
| Build command | `bun run build` |
| Deploy command | `npx wrangler deploy` |
| Preview deploy command | `npx wrangler preview` |
| Root directory | `/` |

The repo has no Wrangler config. `wrangler deploy` detects the Vite build and serves `dist/` as static assets. It's live at `waystation.mattmiranda.dev` (a custom domain on the Worker) and `waystation-site.mattmiranda55.workers.dev`.

Pushes only start a build if the Cloudflare Workers and Pages GitHub app can see this repo. If a push doesn't show up under the Worker's builds, check the app's repository access at github.com/settings/installations. To deploy without a push, start a build of `master` from the Worker's dashboard.

## Install script

The hero's install bar (`src/components/InstallBar.vue`) shows the install, dry run and manual install commands. Update its note and the hero status line when release status changes.

`/install.sh` redirects to the copy attached to Waystation's latest GitHub release, set in `public/_redirects`. GitHub's latest release skips pre-releases, so a release marked as a pre-release breaks the install command until one that isn't is published. It's a 302 so the redirect isn't cached past the next release. The script itself lives in the Waystation repo.

## Screenshots

Screenshots load from `lava.mattmiranda.dev/waystation`, in a light and a dark version that follow the site's theme. The list is in `src/site.ts`. A frame shows its caption in place of an image that isn't on the CDN yet.

Upload each screen as `<name>-light.png` and `<name>-dark.png` at 2880 × 1800. `screenshots/` is ignored by git, so new captures can wait there until they're uploaded.

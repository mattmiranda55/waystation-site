# waystation-site

The promotional site for [Waystation](https://github.com/mattmiranda55/waystation), served at waystation.mattmiranda.dev. Vue 3 and Vite, run with Bun.

## Development

```bash
bun install
bun run dev
```

`bun run build` type checks and writes the site to `dist/`. `bun run preview` serves that build.

## Deploying to Cloudflare Pages

Connect the repo in Cloudflare Pages with these build settings:

| Setting | Value |
| --- | --- |
| Framework preset | Vue |
| Build command | `bun run build` |
| Build output directory | `dist` |

Pages installs with Bun when it finds `bun.lock`. If a build runs npm instead, set a `BUN_VERSION` environment variable on the project. Then add `waystation.mattmiranda.dev` under the project's Custom domains.

## Screenshots

Screenshots load from `lava.mattmiranda.dev/waystation`, in a light and a dark version that follow the site's theme. The list is in `src/site.ts`.

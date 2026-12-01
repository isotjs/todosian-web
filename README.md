# Todosian website

Marketing site for [Todosian](https://github.com/isotjs/todosian-app), an Android app that manages todo lists stored as Markdown files inside an Obsidian vault.

The site is a single page built with React and Vite. It follows Material Design 3 Expressive: tonal surfaces, fully rounded corners, fluid type, and the M3 motion curves. Colors are generated from a single seed and exposed as CSS custom properties.

Live at <https://todosian.ismailtiryaki.dev>.

## Stack

- React 19 and TypeScript 6
- Vite 8
- Material 3 color tokens generated with `@material/material-color-utilities`
- Self-hosted Google Sans Flex and Material Symbols Rounded fonts

## Getting started

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

The dev server runs at <http://localhost:5173>.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm run theme` | Regenerate the color tokens |

## Theme

The Material 3 color scheme comes from one seed color, the app's primary purple `#6650a4`. The script `scripts/theme.mjs` builds a full light and dark scheme with `@material/material-color-utilities` and writes it to `src/styles/tokens.css`.

To change the seed:

```bash
SEED=#7c3aed npm run theme
```

Do not edit `tokens.css` by hand. It is generated.

## Project structure

```
todosian-web/
├── public/
│   ├── fonts/          # Google Sans Flex, Material Symbols Rounded, OFL license
│   ├── screenshots/    # app screenshots
│   └── logo.webp       # app icon
├── scripts/
│   └── theme.mjs       # generates the color tokens from a seed
├── src/
│   ├── components/     # nav, hero, features, download, privacy, footer
│   ├── content/        # copy, feature list, icon codepoints
│   ├── styles/
│   │   ├── tokens.css  # generated color tokens
│   │   └── global.css  # type scale, shape, motion, components
│   ├── App.tsx
│   └── main.tsx
└── index.html          # SEO meta, Open Graph, JSON-LD
```

## Icons

Icons use Material Symbols Rounded by private-use codepoint, not ligature names. The mapping lives in `src/content/icons.ts`. The font in `public/fonts/` is subset to only the icons the site uses.

To add an icon, add its name and codepoint to `src/content/icons.ts` and regenerate the subset with fontTools. The full source font is the Material Symbols Rounded variable font from Google Fonts.

## Deployment

The site builds to a static bundle, so it deploys to any static host. Vercel detects the Vite project automatically: it runs `npm run build` and serves `dist/`. Set the custom domain to `todosian.ismailtiryaki.dev` in the Vercel project settings.

The star count and latest release shown in the hero come from `src/content/stats.json`. On CI builds, the `prebuild` script refreshes that file from the GitHub API, so visitors never call the API and the values update on every deploy. Local builds keep the committed values. Set a `GITHUB_TOKEN` environment variable on the build if you want authenticated API limits.

## Attribution

The full third-party notices and license texts ship with the site under `/licenses/` (source in `public/licenses/`).

- Google Sans Flex, by Google, under the SIL Open Font License 1.1. License text: `public/licenses/OFL.txt`.
- Material Symbols Rounded, by Google, under the Apache License 2.0. The bundled file is a modified subset of the original font, reduced to the icons used on the site. License text: `public/licenses/APACHE-2.0.txt`.
- The app icon and screenshots come from the [Todosian](https://github.com/isotjs/todosian-app) Android app, licensed under Apache License 2.0. License text: `public/licenses/APACHE-2.0.txt`.
- React and React DOM, under the MIT License. Notice in `public/licenses/NOTICES.txt`.
- Design references: the [Metrolist site](https://github.com/MetrolistGroup/metrosite), licensed under GPL-3.0, for the Material 3 Expressive token and typography approach, and the [isotjs portfolio](https://github.com/isotjs/meistmail) for the color-token generation script.

## Disclaimer

The Todosian app writes to your Markdown files directly. Keep a reliable backup of your vault before using it, for example with Git, Syncthing file versioning, or Obsidian Sync. The maintainers are not liable for data loss or file corruption.

Todosian is an independent, open-source project. It is not affiliated with, endorsed by, or sponsored by Obsidian or the Obsidian Tasks plugin. Obsidian and other trademarks belong to their respective owners.

This website is provided as is, without warranty.

## License

The site source is licensed under the GNU General Public License v3.0. See [LICENSE](LICENSE). Bundled fonts and app assets keep their own licenses, listed under Attribution.

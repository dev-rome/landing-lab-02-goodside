# Landing Lab 02 — Goodside

A landing page for **Goodside**, a fictional dental clinic: tell us what bothers you, and see the fix, the visits and the price before you book.

Week 02 of **Landing Lab**, a weekly series by Dev Rome Solutions where one original landing page is designed and built from scratch.

**Live:** _coming soon (Vercel)_

## Stack

| Area       | Tool                                                              |
| ---------- | ----------------------------------------------------------------- |
| Framework  | [Astro](https://astro.build) 7 (static output)                    |
| Styling    | Plain CSS with custom properties (design tokens)                  |
| Linting    | ESLint (with `eslint-plugin-astro` and jsx-a11y rules), Stylelint |
| Formatting | Prettier with `prettier-plugin-astro`                             |
| Testing    | Playwright, `@axe-core/playwright`                                |
| Auditing   | Lighthouse CI                                                     |
| Hosting    | Vercel                                                            |

## Getting started

Requires Node.js 26 (see `.nvmrc`). On Apple Silicon, use an arm64 build of Node: Lighthouse refuses to run under Rosetta.

```bash
nvm use
npm ci
npx playwright install chromium firefox webkit
npm run dev
```

The dev server runs at http://localhost:4321.

## Scripts

| Script                 | What it does                                              |
| ---------------------- | --------------------------------------------------------- |
| `npm run dev`          | Start the dev server                                      |
| `npm run build`        | Type-check, then build to `dist/`                         |
| `npm run preview`      | Serve the production build                                |
| `npm run check`        | Astro and TypeScript diagnostics                          |
| `npm run lint`         | ESLint and Stylelint                                      |
| `npm run format`       | Format all files with Prettier                            |
| `npm run format:check` | Check formatting without writing                          |
| `npm test`             | Playwright and axe tests in Chromium, Firefox and WebKit  |
| `npm run lhci`         | Lighthouse CI against `dist/` (run `npm run build` first) |

## Workflow

- `main` is always deployable.
- One branch per section or feature: `chore/setup`, `feat/hero`, …
- [Conventional Commits](https://www.conventionalcommits.org): `feat:`, `fix:`, `chore:`, `refactor:`, `test:`, `docs:`.
- Every pull request runs lint, format, type check, tests and Lighthouse CI.

## Credits

The design is original. Photos are from [Unsplash](https://unsplash.com/license), by Vitaly Gariev (smile), Katarzyna Zygnerska (chair), Riho Kitagawa (plate), Nathan Dumlao (coffee), Lan Gao (door), Diana Light (cups) and Edge2Edge Media (puzzle).

Font: [Figtree](https://fonts.google.com/specimen/Figtree), under the SIL Open Font License.

## License

Code is released under the [MIT License](LICENSE). Goodside is a fictional brand; prices, visit counts and times on the page are examples. The people in the photos are models, not patients.

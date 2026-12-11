# guiyomh.github.io

Personal site of Guillaume Camus, built with [Astro](https://astro.build) and published on GitHub Pages.
Available in English (`/`) and French (`/fr/`).

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check + static build into ./dist
npm run preview  # serve ./dist locally
```

## Editing content

| What | Where |
| --- | --- |
| Positions and education | `src/data/experiences.ts` |
| Interface texts (EN / FR) | `src/i18n/ui.ts` |
| Social links | `socials` in `src/i18n/ui.ts` |
| Portrait / logos | `src/assets/` |
| Colors, fonts, spacing | `src/styles/global.css` |

Each company holds a list of `roles`, most recent first. A new role in the same company goes
at the top of its `roles` (set `end` on the previous one); a new company goes at the top of
`experiences`. Logos (white on transparent) are imported at the top of the same file; without
one, the company's initial is shown.

## Deployment

Every push to `main` builds the site and publishes `dist/` to the `gh-pages` branch
(`.github/workflows/deploy.yml`). Pull requests run a test build.

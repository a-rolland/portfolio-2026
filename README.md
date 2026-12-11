# Antoine Rolland — portfolio

Install dependencies with `npm ci`, then run `npm run dev` for local development
or `npm run build` to generate the production site in `dist/`.

The site follows the browser's light or dark color preference until a visitor
chooses a theme with the header toggle. The choice is saved for future visits.
Visitors can also choose English, French, or Spanish from the navigation; their
language choice is saved for future visits.

## GitHub Pages

In the repository's **Settings → Pages**, set the build and deployment source
to **GitHub Actions**. Push to `main` to build and deploy the site using the
included workflow.

The Vite base path is `/portfolio-2026/`, matching this repository's GitHub
Pages URL. Update `base` in `vite.config.js` if the site is deployed under a
different path or a custom domain.

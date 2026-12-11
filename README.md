# Antoine Rolland — portfolio

Install dependencies with `npm ci`, then run `npm run dev` for local development
or `npm run build` to generate the production site in `dist/`.

## GitHub Pages

In the repository's **Settings → Pages**, set the build and deployment source
to **GitHub Actions**. Push to `main` to build and deploy the site using the
included workflow.

The Vite base path is `/portfolio-2026/`, matching this repository's GitHub
Pages URL. Update `base` in `vite.config.js` if the site is deployed under a
different path or a custom domain.

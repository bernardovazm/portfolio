# Portfolio

Personal portfolio with professional experience, education and a searchable grid of public GitHub repositories, in English and Brazilian Portuguese.

Live: [bernardovazm.vercel.app](https://bernardovazm.vercel.app)

<p align="center">
  <img alt="Portfolio home page" src=".github/preview.png" width="100%">
</p>

## Stack

- Next.js 16 (App Router, `output: "export"`), React 19, TypeScript
- next-intl for routing, messages and date formatting (`/en`, `/pt-BR`)
- Tailwind CSS 4, Nunito via `next/font`, Lucide and React Icons
- Vitest for unit tests, ESLint (`eslint-config-next`)

## Getting started

Requires Node.js 24 (`.nvmrc`, `engines`); Vercel and CI build with the same major.

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000
```

| Script              | Description                                                         |
| ------------------- | ------------------------------------------------------------------- |
| `npm run dev`       | Development server                                                  |
| `npm run build`     | Static export to `out/`                                             |
| `npm run preview`   | Serves `out/` with the redirects and headers from `vercel.json`     |
| `npm run lint`      | ESLint                                                              |
| `npm run typecheck` | `tsc --noEmit`                                                      |
| `npm test`          | Vitest unit tests                                                   |
| `npm run check`     | Lint, typecheck and tests                                           |
| `npm run views`     | Prints the hidden page-view count                                   |

## Environment

All variables are optional; see `.env.example`.

| Variable                    | Purpose                                                                                                        |
| --------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `GH_TOKEN`                  | Any GitHub token, no scopes. Raises the build-time API limit from 60 to 5,000 requests/hour.                    |
| `NEXT_PUBLIC_SITE_URL`      | Canonical origin for metadata, sitemap and the view-counter host check. Defaults to the Vercel URL.            |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Recipient of the contact form (`mailto:`). Without it only the social links are shown.                         |

## How it works

- **Content.** Translatable text lives in `messages/<locale>.json`; locale-independent data (dates, URLs, skills, ordering) in `src/content/profile.ts`; owner details and links in `src/config/site.ts`. A test keeps both message catalogs in sync.
- **Projects.** `src/lib/github.ts` fetches public repositories at build time, drops forks, archived repos and the profile README repo, and passes a compact shape to the client. On CI and Vercel a fetch failure fails the build, so the previous deployment stays live; locally the section renders empty. Cards layer GitHub's generated preview over a placeholder drawn from the repo name and language color, which remains when the image fails to load.
- **Locales.** Every page is prerendered per locale. On Vercel, `vercel.json` redirects `/` by `Accept-Language`; on other hosts `src/app/page.tsx` redirects in the browser.
- **SEO.** Per-locale metadata, canonical and `hreflang` alternates, generated Open Graph images (`/<locale>/og.png`), `sitemap.xml`, `robots.txt` and JSON-LD `Person` data.
- **Security headers.** `vercel.json` sets a Content Security Policy and related headers. `'unsafe-inline'` is required for scripts because a static export cannot attach per-request nonces to Next.js inline scripts. New third-party origins (images, APIs) must be added to the policy.

## View counter

The site records page views without displaying them. `src/components/ViewCounter.tsx` sends one request per browser session to [Abacus](https://abacus.jasoncameron.dev), a free counter API, configured in `src/config/view-counter.json`. It only counts on the production host and skips automated browsers.

- `npm run views` prints the current total and a badge URL (`…/get/<namespace>/<key>/shield`) that can be bookmarked.
- Visit the site once with `?viewcount=off` to exclude your own browser; `?viewcount=on` reverts it.
- The counter key is visible in the client bundle, so anyone can read or increment it. It is a lightweight metric, not analytics. Counters expire after six months without requests.

## Deployment

Vercel builds on every push to `main` (`next build`, output detected automatically). GitHub Actions (`.github/workflows/ci.yml`) runs lint, typecheck, tests and a full build on pushes and pull requests.

Repository data refreshes on each deploy. `.github/workflows/refresh.yml` triggers a weekly rebuild through a Vercel Deploy Hook (Project Settings → Git → Deploy Hooks) stored as the `VERCEL_DEPLOY_HOOK_URL` repository secret; without the secret the job is a no-op.

## License

Code is [MIT](LICENSE). Personal content (texts in `messages/`, profile data and images) is not covered by the license.

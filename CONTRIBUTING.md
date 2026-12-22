# Contributing to Design Skill

Preserve one entry point with focused references. Propose changes based on concrete tasks and observed output; explain what the guidance improves and when it should be broken. A small reversible correction does not need a separate approval ceremony.

## Rule format

Keep useful fields: Confidence Level, Purpose, Reasoning, Constraint, Bad/Good examples and Exceptions. Use **Requirement** for correctness/accessibility obligations, **Pattern** for adaptable starting points, and **Taste hypothesis** for design judgment. Do not label taste as high-confidence evidence. Link authoritative evidence when making an empirical claim and state its scope.

## Change process

1. Inspect the relevant product task, current guidance and overlapping references.
2. Resolve contradictions instead of adding a parallel rule system.
3. Edit canonical files in `skills/design-skill/`; keep root compatibility pointers valid.
4. Update the entry's selective-load table for a new reference and retain required license notices.
5. Regenerate docs source, check every relative reference and test a disposable bundle copy.
6. For behavioral changes, use fixed briefs and comparable model/content/assets/iteration budgets. Record failures, revisions and unperformed checks; do not fabricate outcomes.

Keep PRs focused. Include concrete prompt/output evidence when available, actual validation and limitations. Do not impose the Design Skill website's fonts, colors, hero or logo on every generated product. Check rights before adapting text/code/assets and preserve attribution.

## Working on the website

```bash
npm ci --ignore-scripts
npm run dev
npm run build
```

### Deploy to Cloudflare (designskill.site)

The site is fully static. `npm run build:cloudflare` writes a Next.js static export to `out/`, and [wrangler.jsonc](wrangler.jsonc) serves it from Cloudflare Workers static assets. `public/_headers` sets long-lived caching for hashed assets and baseline security headers.

- **Git integration (Workers Builds):** Workers Builds does not run the `build.command` in `wrangler.jsonc` (that only runs for local `wrangler dev` and `wrangler deploy`), so set it in the dashboard under the Worker's Settings → Build:

  | Setting | Value |
  | --- | --- |
  | Root directory | empty (repository root) |
  | Build command | `npm run build:cloudflare` (required) |
  | Deploy command | `npx wrangler deploy` |
  | Preview command (non-production branches) | default, `npx wrangler preview` |

  The Worker must be named `glyph-skill`, matching `name` in `wrangler.jsonc`.
- **Custom domain:** add `designskill.site` under the Worker's Settings → Domains & Routes once the domain's zone is on the same Cloudflare account. Add a Redirect Rule for www → apex in the dashboard.
- **From your machine:**

```bash
npx wrangler login
npm run preview:cloudflare
npm run deploy:cloudflare
```

Vercel deployment (`vercel.json`) still works unchanged.

The website is separate from the installable bundle. `scripts/prepare-docs.mjs` renders the canonical Markdown and CSS into the docs explorer and one `/docs/library` page per skill file. Run it before a standalone docs-source check, or use the prebuild/predev hooks configured by the website. After changing the checker or the two pages in `public/gate/`, run `npm run build:gate` to refresh the report shown on the landing page; `npm run check:references` fails if it is stale.

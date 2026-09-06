# StackPilot

Explainable stack recommendations for developers and small businesses.

One Next.js app, two guided modes:

1. **Developer Stack Finder** — frontend, backend/hosting, database, auth, email, observability, storage, CI/CD
2. **Software Stack Calculator** — CRM, projects, email marketing, website/ecommerce, support, finance, automation, analytics

North-star rule from the product plan: **recommend best-fit first, monetize second**. Affiliate commission is excluded from scoring.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm test      # golden-profile / rule tests
npm run build # production build
```

## Product loop

Search/landing → calculator → personalized stack → outbound `/go/{tool}` click (logged) → affiliate network attribution.

## Architecture

| Layer | Choice |
| --- | --- |
| Web | Next.js App Router + TypeScript + Tailwind |
| Recommender | Pure deterministic TS module (`src/lib/recommender`) |
| Catalog | Curated seed in `src/data/catalog.ts` (~45 tools) |
| Persistence (MVP) | Local JSON under `.data/` for results + events |
| Validation | Zod |
| Affiliate | Server-controlled `/go/[tool]` redirect only |

PostgreSQL + Drizzle/Prisma admin imports are the planned production catalog store (see `doc/stack_finder_software_calculator_product_plan.md`). The domain engine stays independent of storage.

## Key routes

- `/` — dual-mode landing
- `/developer-stack` — developer questionnaire
- `/software-stack` — business questionnaire
- `/result/[slug]` — shareable snapshot
- `/tools`, `/tools/[slug]` — directory + profiles
- `/compare`, `/compare/[a]-vs-[b]` — comparisons
- `/go/[tool]` — click logging + 302 redirect
- `/admin` — operator dashboard (auth via `STACKPILOT_ADMIN_SECRET`)
- `/admin/login` — admin sign-in
- `/disclosure` — affiliate disclosure

## Scoring weights

- Requirement fit 40%
- Cost efficiency 20%
- Compatibility 15%
- Ease of operation 10%
- Maturity 10%
- User preference 5%

Then pairwise compatibility bonuses / soft penalties. Hard conflicts remove candidates.

## Persistence

- Default: local JSON under `.data/` (no database required)
- Optional Postgres: set `DATABASE_URL`, then `npm run db:push`
- Admin auth: set `STACKPILOT_ADMIN_SECRET` (required in production)

```bash
cp .env.example .env.local
```

## Docs

Full product specification, monetization, SEO and 90-day marketing plan:

`doc/stack_finder_software_calculator_product_plan.md`

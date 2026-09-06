---
subtitle: Product specification, technical design, monetization model,
  and 90-day marketing plan
title: "**Stack Finder + Software Stack Calculator**"
---

+-----------------------------------------------------------------------+
| **Working product name: StackPilot**                                  |
|                                                                       |
| One web app with two guided modes: (1) a Developer Stack Finder for   |
| technical architecture decisions and (2) a Software Stack Calculator  |
| for business SaaS decisions. Both use the same recommendation engine, |
| vendor catalog, analytics, and affiliate tracking layer.              |
+=======================================================================+
+-----------------------------------------------------------------------+

**Goal**

Build a useful recommendation product that can acquire search traffic,
provide explainable stack recommendations, and generate
affiliate/referral commission with low day-to-day operational effort
after the catalog and content engine are established.

  -----------------------------------------------------------------------
  **Product surface**     **Primary user**        **Decision outcome**
  ----------------------- ----------------------- -----------------------
  Developer Stack Finder  Developers, founders,   Recommended frontend,
                          CTOs, indie hackers     backend, database,
                                                  hosting, observability,
                                                  auth, email, storage,
                                                  CI/CD and supporting
                                                  tools.

  Software Stack          Founders, agencies, SMB Recommended CRM,
  Calculator              operators, ecommerce    website/ecommerce,
                          sellers, freelancers    email marketing,
                                                  project management,
                                                  support, analytics,
                                                  finance and automation
                                                  tools.

  Shared recommendation   Both audiences          Explainable scoring,
  platform                                        budget totals,
                                                  alternatives,
                                                  comparison pages,
                                                  affiliate links and
                                                  saved/shareable
                                                  reports.
  -----------------------------------------------------------------------

Prepared: 6 September 2026 \| Scope: MVP through first 90 days of growth
\| Commission rates and affiliate terms change; verify program terms
before launch.

# Contents

**1.** Executive summary

**2.** Product strategy and positioning

**3.** User journeys and product UX

**4.** Recommendation engine design

**5.** Vendor catalog and data model

**6.** Technical architecture and API design

**7.** MVP scope and development roadmap

**8.** Affiliate monetization and compliance

**9.** SEO and content system

**10.** 90-day marketing plan

**11.** Analytics, KPIs and revenue model

**12.** Operations and low-maintenance design

**13.** Risks and mitigations

**14.** Launch checklist

**Appendix A** Question banks

**Appendix B** Sample recommendation output

**Appendix C** Current affiliate-program examples and references

+-----------------------------------------------------------------------+
| **North-star principle**                                              |
|                                                                       |
| The app should recommend the best-fit stack first and monetize        |
| second. Do not rank vendors by commission. Commercial eligibility can |
| determine whether a call-to-action is monetized, but it should not    |
| distort the core recommendation score.                                |
+=======================================================================+
+-----------------------------------------------------------------------+

# 1. Executive summary

StackPilot is a recommendation engine packaged as two tools in the same
application. The Developer Stack Finder helps users choose a technical
architecture; the Software Stack Calculator helps users choose a
business software stack. The shared product converts a structured
questionnaire into ranked recommendations, calculates estimated monthly
cost, explains trade-offs, and exposes a transparent affiliate
call-to-action when an eligible partner program exists.

## Why combine the two products

-   **Shared infrastructure.** Both products need questionnaires, vendor
    metadata, scoring rules, pricing tiers, affiliate links,
    recommendation explanations, analytics, saved reports and comparison
    pages.

-   **Cross-audience expansion.** A founder may first select a
    development stack and later need CRM, analytics or support software.
    An agency may use the business calculator and then need hosting,
    deployment or developer tooling.

-   **Better content economics.** One vendor catalog can power
    interactive calculators plus SEO pages such as "X vs Y", "best X for
    Y", "X alternatives", and stack templates.

-   **Low-maintenance monetization.** Once ranking rules, catalog
    updates and content templates are automated, the app can continue
    converting organic traffic without daily client work.

## MVP success definition

  -----------------------------------------------------------------------
  **Area**                            **MVP target**
  ----------------------------------- -----------------------------------
  Product                             Two modes, 6-10 questions each, 5-8
                                      recommendation categories per
                                      report, explanation and cost
                                      summary.

  Catalog                             40-60 curated vendors/tools with
                                      structured tags, pricing metadata,
                                      strengths, limitations and
                                      affiliate status.

  Monetization                        Affiliate redirect service,
                                      disclosure, click tracking,
                                      UTM/sub-ID support and program-term
                                      notes.

  Growth                              20 high-intent landing/comparison
                                      pages plus shareable calculator
                                      outputs.

  Analytics                           Funnel events from landing page -\>
                                      calculator start -\> completion -\>
                                      outbound click -\> known
                                      conversion/revenue where networks
                                      expose it.

  Operations                          Admin screens/imports that let one
                                      person update pricing, status and
                                      links in batches.
  -----------------------------------------------------------------------

# 2. Product strategy and positioning

## 2.1 Positioning

+-----------------------------------------------------------------------+
| **Positioning statement**                                             |
|                                                                       |
| For developers and small teams overwhelmed by software choices,       |
| StackPilot turns requirements and budget into an explainable,         |
| cost-aware stack recommendation. Unlike generic "best tools" lists,   |
| it produces a personalized result, shows alternatives and trade-offs, |
| and makes commercial relationships visible.                           |
+=======================================================================+
+-----------------------------------------------------------------------+

## 2.2 Initial niche strategy

Do not launch as "a calculator for every technology and every business."
Use one application architecture, but market narrow entry points. Narrow
pages rank and convert more easily because the questions and outcomes
feel specific.

  ----------------------------------------------------------------------------
  **Entry page**               **Audience**            **Example promise**
  ---------------------------- ----------------------- -----------------------
  /developer-stack             Indie hackers / SaaS    Build a
                               founders                production-ready stack
                                                       for your app in 2
                                                       minutes.

  /stack/nextjs-saas           Next.js builders        Choose database, auth,
                                                       hosting, email and
                                                       monitoring for a
                                                       Next.js SaaS.

  /software-stack/agency       Small agencies          Build an agency
                                                       software stack within
                                                       your monthly budget.

  /software-stack/ecommerce    Ecommerce founders      Choose store, email,
                                                       analytics, support and
                                                       automation tools.

  /software-stack/freelancer   Freelancers             Get a lean stack for
                                                       proposals, invoicing,
                                                       CRM and delivery.
  ----------------------------------------------------------------------------

## 2.3 Recommended initial audience

Start with indie SaaS founders and small digital agencies. They overlap
well: they buy developer infrastructure and business SaaS, search online
before purchasing, and are comfortable following tool recommendations.
Expand into ecommerce and local-service businesses after the ranking
model and affiliate pipeline are proven.

## 2.4 Product moat

-   A structured vendor knowledge base that becomes richer over time.

-   Explainable scoring rules rather than opaque affiliate listicles.

-   Programmatic but genuinely useful pages generated from the same
    catalog and recommendation logic.

-   Historical pricing and plan-change monitoring.

-   Anonymous aggregate signals: which tools are frequently selected
    together and which recommendations receive clicks.

-   Shareable "stack cards" and public templates that create natural
    backlinks.

# 3. User journeys and product UX

## 3.1 Primary navigation

  -----------------------------------------------------------------------
  Home\
  ├── Developer Stack Finder\
  │ ├── Guided calculator\
  │ ├── Stack templates\
  │ └── Tool comparisons\
  ├── Software Stack Calculator\
  │ ├── Guided calculator\
  │ ├── Industry templates\
  │ └── Tool comparisons\
  ├── Tools Directory\
  ├── Compare\
  └── Saved / Shared Result
  -----------------------------------------------------------------------

  -----------------------------------------------------------------------

## 3.2 Developer Stack Finder flow

**1.** Choose project type: SaaS, API, ecommerce, mobile backend,
content site, internal tool or AI app.

**2.** Collect constraints: expected traffic, team size, technical
experience, deployment preference, budget and compliance needs.

**3.** Collect preferences: language/framework, managed-vs-self-hosted,
serverless preference, existing cloud/vendor commitments.

**4.** Score candidates in each category and apply compatibility rules
across categories.

**5.** Display a complete stack with estimated cost, rationale, risks,
"best for" labels and 1-2 alternatives per category.

**6.** Let the user save/share the result or follow an affiliate CTA for
an eligible vendor.

### Example developer result categories

  -----------------------------------------------------------------------
  **Layer**                           **Examples of attributes to
                                      evaluate**
  ----------------------------------- -----------------------------------
  Frontend                            Framework compatibility, SSR/SSG
                                      needs, ecosystem, deployment
                                      target.

  Backend / compute                   Runtime, serverless/containers,
                                      cold starts, scaling model,
                                      regional availability.

  Database                            Relational/document/vector, managed
                                      service, branching, connection
                                      limits, backups.

  Authentication                      B2B/consumer auth, social
                                      providers, MFA, organizations,
                                      pricing per active user.

  Storage/CDN                         Object storage, egress, image
                                      processing, global distribution.

  Email                               Transactional volume, templates,
                                      deliverability, developer
                                      experience.

  Observability                       Logs, traces, errors, session
                                      replay, free tier and ingest
                                      pricing.

  CI/CD and developer workflow        Git provider, previews, monorepo
                                      support, deployment automation.
  -----------------------------------------------------------------------

## 3.3 Software Stack Calculator flow

**1.** Choose business type: agency, ecommerce, SaaS, freelancer,
consulting, creator or general SMB.

**2.** Enter team size, customer count/volume, business stage and
monthly software budget.

**3.** Choose jobs to be done: acquire leads, sell online, manage
pipeline, manage projects, support customers, automate operations,
analyze performance, invoice/bookkeep.

**4.** Ask integration constraints and current systems to keep or
replace.

**5.** Recommend a minimal "Core Stack" first, then optional "Growth
Add-ons."

**6.** Calculate estimated monthly total and show cheaper/premium
alternatives.

## 3.4 Results page layout

  -----------------------------------------------------------------------
  **Block**                           **Purpose**
  ----------------------------------- -----------------------------------
  Summary card                        Audience, goal, monthly budget,
                                      estimated recommended spend and a
                                      one-line stack summary.

  Recommended stack                   Cards by category with score, price
                                      range, explanation, fit badges and
                                      CTA.

  Why this stack                      Narrative explanation of major
                                      trade-offs and compatibility.

  Alternatives                        Lower-cost, easier and more
                                      scalable alternatives where
                                      relevant.

  Budget calculator                   Editable seat/usage assumptions
                                      with live total.

  Risk / caveat section               Vendor lock-in, egress, usage
                                      pricing, missing integrations or
                                      migration concerns.

  Save/share                          Unique slug, copy link, email
                                      report later, downloadable report
                                      as a post-MVP feature.
  -----------------------------------------------------------------------

+-----------------------------------------------------------------------+
| **Conversion UX rule**                                                |
|                                                                       |
| Do not present ten affiliate buttons above the useful result. Let the |
| recommendation and explanation do the selling. A single primary CTA   |
| per category plus an alternative is enough.                           |
+=======================================================================+
+-----------------------------------------------------------------------+

# 4. Recommendation engine design

## 4.1 Deterministic first, AI second

The ranking engine should be deterministic and testable. Use an LLM only
to turn structured reasons into natural-language explanations or to
normalize free-text answers. Do not let an LLM independently choose
vendors in the MVP; that makes results harder to audit, cache, test and
monetize consistently.

## 4.2 Candidate eligibility filters

-   Category match: a tool must support the recommendation category.

-   Hard requirement match: required region, deployment model, supported
    framework, feature or integration.

-   Budget guardrail: remove products that are obviously outside the
    stated budget unless shown as a premium alternative.

-   Business-size / project-scale fit: avoid enterprise products for a
    solo user and avoid hobby-grade tools for regulated/high-scale
    needs.

-   Compatibility constraints: e.g., runtime/database integration,
    commerce ecosystem, CRM/email connector availability.

-   Catalog status: exclude discontinued, paused, unverified or outdated
    entries.

## 4.3 Recommended scoring model

  -----------------------------------------------------------------------
  **Dimension**           **Weight**              **What it measures**
  ----------------------- ----------------------- -----------------------
  Requirement fit         40%                     Direct match to
                                                  required features,
                                                  scale, deployment model
                                                  and use case.

  Cost efficiency         20%                     Estimated cost relative
                                                  to budget and expected
                                                  usage.

  Integration /           15%                     Fit with the rest of
  compatibility                                   the recommended stack
                                                  and existing systems.

  Ease of operation       10%                     Setup complexity,
                                                  managed service level,
                                                  maintenance burden.

  Maturity / reliability  10%                     Production readiness,
                                                  support, ecosystem and
                                                  operational confidence.

  User preference         5%                      Stated preference for
                                                  language, vendor,
                                                  hosting model or
                                                  workflow.
  -----------------------------------------------------------------------

Affiliate commission is intentionally excluded from the quality score.
Use affiliate eligibility only in CTA/link rendering and monetization
analytics.

## 4.4 Formula

  -----------------------------------------------------------------------
  score(tool, profile) =\
  0.40 \* requirement_fit\
  + 0.20 \* cost_efficiency\
  + 0.15 \* compatibility\
  + 0.10 \* ease_of_operation\
  + 0.10 \* maturity\
  + 0.05 \* user_preference\
  \
  All component scores are normalized to 0..100.
  -----------------------------------------------------------------------

  -----------------------------------------------------------------------

## 4.5 Compatibility bonus / penalty

Some tools are individually strong but form a poor stack together. Add
pairwise compatibility rules after category scoring. Examples: a
database that integrates natively with a selected deployment platform
receives a small bonus; an auth provider that lacks required
organization support gets a hard penalty; a marketing tool without the
selected ecommerce integration is filtered out.

  -----------------------------------------------------------------------
  final_score = base_score + compatibility_bonus - conflict_penalty\
  \
  Hard conflicts =\> candidate removed\
  Soft conflicts =\> -5 to -20 points\
  Native integration =\> +3 to +10 points
  -----------------------------------------------------------------------

  -----------------------------------------------------------------------

## 4.6 Explainability payload

Each result should store structured reasons, not just a score. This
enables consistent UI copy, SEO snippets and later model-generated
summaries.

  -----------------------------------------------------------------------
  {\
  \"toolId\": \"vendor_tool\",\
  \"category\": \"database\",\
  \"score\": 86,\
  \"reasons\": \[\
  {\"type\":\"fit\", \"text\":\"Supports PostgreSQL and managed
  backups\"},\
  {\"type\":\"budget\", \"text\":\"Fits the selected early-stage
  budget\"},\
  {\"type\":\"integration\", \"text\":\"Works well with the chosen
  deployment target\"}\
  \],\
  \"caveats\": \[\"Usage costs can rise with heavy storage or
  egress\"\],\
  \"alternatives\": \[\"tool_b\", \"tool_c\"\]\
  }
  -----------------------------------------------------------------------

  -----------------------------------------------------------------------

## 4.7 Testing the recommender

-   Golden profiles: maintain 30-50 hand-reviewed input profiles and
    expected top recommendations.

-   Rule tests: each hard constraint and scoring dimension gets unit
    tests.

-   Regression tests: catalog/pricing updates must not create
    nonsensical stack combinations.

-   Offline evaluation: review top-3 accuracy with domain knowledge
    before changing scoring weights.

-   Production feedback: track outbound clicks and "not relevant"
    feedback, but never blindly optimize ranking for click-through rate.

# 5. Vendor catalog and data model

## 5.1 Core entities

  -----------------------------------------------------------------------
  **Entity**                          **Important fields**
  ----------------------------------- -----------------------------------
  vendors                             id, name, slug, website,
                                      description, logo_url, status,
                                      last_verified_at

  products                            vendor_id, category,
                                      target_segments, maturity,
                                      setup_complexity, deployment_models

  features                            product_id, key, value/boolean,
                                      confidence, source_url, verified_at

  pricing_plans                       product_id, plan, monthly_price,
                                      annual_price, seat_price,
                                      usage_metric, currency, notes

  integrations                        product_id,
                                      integrates_with_product/category,
                                      depth, native/zapier/api

  affiliate_programs                  vendor_id, network, status,
                                      commission_note,
                                      cookie_window_note, terms_url,
                                      verified_at

  affiliate_links                     program_id, destination_url,
                                      tracking_url, sub_id_template,
                                      active

  recommendation_rules                category, condition_json,
                                      score_delta, hard_exclude,
                                      reason_template

  questionnaire_versions              mode, version, schema_json,
                                      active_from

  sessions/results                    anonymous/user id, profile_json,
                                      recommendation_json, version,
                                      share_slug

  events                              session_id, event_name, tool_id,
                                      page, referrer, metadata,
                                      created_at
  -----------------------------------------------------------------------

## 5.2 Suggested PostgreSQL schema shape

  -----------------------------------------------------------------------
  vendor 1\-\--n product 1\-\--n pricing_plan\
  \|\
  +\-\--n product_feature\
  +\-\--n product_integration\
  +\-\--n affiliate_link (through vendor/program)\
  \
  questionnaire_version 1\-\--n recommendation_session\
  recommendation_session 1\-\--n recommendation_item\
  recommendation_session 1\-\--n event
  -----------------------------------------------------------------------

  -----------------------------------------------------------------------

## 5.3 Catalog maintenance fields

Pricing and affiliate terms are the highest-maintenance data. Every
commercial field should include a last-verified timestamp and optionally
a source URL. The UI can flag records older than a threshold for review.
This turns maintenance into a periodic queue instead of random daily
work.

  -----------------------------------------------------------------------
  **Freshness tier**      **Suggested review      **Examples**
                          cadence**               
  ----------------------- ----------------------- -----------------------
  Tier A - conversion     Monthly                 Affiliate status,
  critical                                        tracking link, major
                                                  pricing starting point.

  Tier B - recommendation Quarterly               Core features,
  critical                                        supported integrations,
                                                  limits.

  Tier C - editorial      Every 6 months          Description, pros/cons
                                                  wording, screenshots.
  -----------------------------------------------------------------------

# 6. Technical architecture and API design

## 6.1 Recommended stack for the app

  -----------------------------------------------------------------------
  **Layer**               **Recommendation**      **Reason**
  ----------------------- ----------------------- -----------------------
  Web app                 Next.js + TypeScript    Fast iteration,
                                                  SEO-friendly routes,
                                                  server
                                                  components/actions,
                                                  strong deployment
                                                  ecosystem.

  UI                      Tailwind CSS + a small  Fast custom UI without
                          accessible component    maintaining a large
                          set                     design system.

  Database                PostgreSQL (managed)    Relational vendor
                                                  catalog, filters,
                                                  rules, analytics joins.

  ORM / query             Drizzle or Prisma       Typed schema and
                                                  migrations; choose one
                                                  and keep business logic
                                                  above it.

  Auth                    Optional for MVP; magic Anonymous calculator
                          link/social later       should have zero signup
                                                  friction.

  Analytics               First-party event       Own conversion funnel
                          table +                 while retaining
                          privacy-friendly        page-level analytics.
                          analytics               

  Jobs                    Cron/serverless         Link validation,
                          scheduled jobs          freshness alerts,
                                                  sitemap generation,
                                                  data imports.

  Search                  Postgres full-text      Enough for a 50-500
                          initially               product catalog;
                                                  external search can
                                                  come later.

  Explanation AI          Optional server-side    Generate prose from
                          LLM call with cache     reasons only; fallback
                                                  to templates.
  -----------------------------------------------------------------------

## 6.2 Logical architecture

  -----------------------------------------------------------------------
  Browser\
  \|\
  v\
  Next.js application\
  \|\-- Questionnaire service\
  \|\-- Recommendation engine (pure TS domain module)\
  \|\-- Catalog read service\
  \|\-- Results/share service\
  \|\-- Affiliate redirect + click logger\
  \|\-- Admin/catalog editor\
  \|\
  v\
  PostgreSQL\
  \|\-- vendor/catalog data\
  \|\-- rules + questionnaire versions\
  \|\-- result snapshots\
  \|\-- analytics events\
  \
  Scheduled jobs -\> link checks / stale-data queue / sitemap / imports
  -----------------------------------------------------------------------

  -----------------------------------------------------------------------

## 6.3 Route map

  -----------------------------------------------------------------------
  **Route**                           **Purpose**
  ----------------------------------- -----------------------------------
  /                                   Dual-mode landing page and niche
                                      entry points.

  /developer-stack                    Developer questionnaire landing +
                                      start.

  /software-stack                     Business questionnaire landing +
                                      start.

  /result/\[slug\]                    Shareable recommendation snapshot.

  /tools/\[slug\]                     Tool profile with use cases,
                                      pricing note, alternatives and
                                      disclosure.

  /compare/\[a\]-vs-\[b\]             Comparison route driven by catalog
                                      data plus editorial content.

  /best/\[category\]/\[segment\]      Curated/programmatic "best for"
                                      page.

  /go/\[tool\]                        Controlled affiliate redirect and
                                      click logging endpoint.

  /admin/\...                         Protected catalog, links, rules,
                                      freshness and analytics views.
  -----------------------------------------------------------------------

## 6.4 API/domain functions

  -----------------------------------------------------------------------
  POST /api/recommend\
  input: { mode, questionnaireVersion, answers }\
  output: { resultId, summary, categories\[\], totalCostRange }\
  \
  GET /api/catalog/tools?category=database&segment=saas\
  GET /api/results/:slug\
  POST /api/feedback\
  GET /go/:tool?result=:resultId&slot=:category -\> log -\> 302 redirect
  -----------------------------------------------------------------------

  -----------------------------------------------------------------------

## 6.5 Security and abuse controls

-   Validate all questionnaire input with a schema library such as Zod.

-   Keep affiliate destination URLs server-controlled; never redirect to
    an arbitrary user-supplied URL.

-   Rate-limit recommendation and feedback endpoints.

-   Protect admin routes with strong authentication and role checks.

-   Store only necessary analytics; avoid collecting sensitive business
    data that is not needed for the recommendation.

-   Use CSP, secure cookies, dependency scanning and automated backups.

# 7. MVP scope and development roadmap

## 7.1 Build only what proves the loop

+-----------------------------------------------------------------------+
| **Core loop to prove**                                                |
|                                                                       |
| Search/social visitor -\> starts calculator -\> gets a useful         |
| personalized stack -\> clicks a relevant recommendation -\> affiliate |
| network attributes conversion -\> you learn which pages and profiles  |
| create revenue.                                                       |
+=======================================================================+
+-----------------------------------------------------------------------+

## 7.2 Six-week development plan

  ---------------------------------------------------------------------------
  **Week**                **Build focus**         **Deliverable**
  ----------------------- ----------------------- ---------------------------
  1                       Foundation + catalog    Project setup, DB schema,
                          model                   admin seed/import, 20
                                                  initial tools,
                                                  questionnaire schema.

  2                       Recommendation engine   Rules, scoring,
                                                  compatibility layer,
                                                  golden-profile tests,
                                                  result JSON.

  3                       Developer Stack Finder  Guided questions, results
                          UI                      page, budget calculation,
                                                  shareable result.

  4                       Software Stack          Business question flow,
                          Calculator UI           category recommendations,
                                                  alternatives, cost summary.

  5                       Affiliate + analytics + /go redirect, events,
                          SEO                     disclosure, tool pages,
                                                  comparison templates,
                                                  sitemap/schema metadata.

  6                       QA + content + launch   40-60 tools, 20 landing
                                                  pages,
                                                  performance/accessibility
                                                  pass, analytics dashboards,
                                                  launch assets.
  ---------------------------------------------------------------------------

## 7.3 MVP feature list

  -----------------------------------------------------------------------
  **Must have**                       **Later**
  ----------------------------------- -----------------------------------
  Anonymous calculator, deterministic Accounts, saved history, PDF
  scoring, two modes, result page,    export, email sequences, AI chat
  alternatives, cost estimate, vendor advisor, live vendor API pricing,
  catalog, affiliate redirect         community ratings, browser
  tracking, disclosures, share URL,   extension, embeddable calculator,
  first-party events, admin/import    team collaboration, vendor
  tools, basic SEO pages.             self-service portal.

  -----------------------------------------------------------------------

## 7.4 Definition of done

-   A user can complete either calculator in under three minutes on
    mobile.

-   Every recommendation displays at least two structured reasons and
    one caveat when applicable.

-   Every affiliate click is attributable to page, result, category and
    tool.

-   The same input and catalog/rule version generates the same
    recommendation.

-   Broken affiliate links can be disabled without deploying application
    code.

-   Pages meet basic performance, accessibility and structured-data
    requirements.

-   At least 20 real input profiles have been manually reviewed before
    public launch.

# 8. Affiliate monetization and compliance

## 8.1 Monetization layers

  -----------------------------------------------------------------------
  **Priority**            **Revenue stream**      **When to use**
  ----------------------- ----------------------- -----------------------
  1                       Affiliate / referral    Primary MVP revenue.
                          commission              Monetize products you
                                                  would recommend anyway.

  2                       Sponsored placement     Only after traffic
                          outside ranking         exists; clearly label
                                                  sponsorship and keep it
                                                  separate from
                                                  "recommended" ranking.

  3                       Qualified lead          For higher-ticket B2B
                          generation              vendors if terms permit
                                                  and users intentionally
                                                  request contact/demo.

  4                       Paid report / pro plan  Later: team comparison,
                                                  export, saved
                                                  architecture decisions,
                                                  custom policies.

  5                       Vendor data/API access  Much later: aggregate
                                                  trend insights or
                                                  recommendation API,
                                                  subject to privacy and
                                                  contracts.
  -----------------------------------------------------------------------

## 8.2 Affiliate link architecture

  -----------------------------------------------------------------------
  Result CTA\
  -\> /go/{tool}?result={id}&slot={category}&variant={cta}\
  -\> validate active affiliate link\
  -\> record click event + sub-ID\
  -\> HTTP 302 to network tracking URL\
  -\> affiliate network handles attribution/payout
  -----------------------------------------------------------------------

  -----------------------------------------------------------------------

## 8.3 Disclosure

Place a concise disclosure near monetized recommendations and a fuller
disclosure page in the footer. Example: "Some links are affiliate links.
We may earn a commission if you purchase through them. Affiliate
relationships do not change our recommendation scoring."

## 8.4 Partner selection criteria

  -----------------------------------------------------------------------
  **Criterion**                       **Rule of thumb**
  ----------------------------------- -----------------------------------
  Product fit                         Only join if the tool can genuinely
                                      rank in at least one target use
                                      case.

  Commission quality                  Prefer recurring or meaningful
                                      one-time payouts, but never at the
                                      expense of fit.

  Attribution window                  Longer windows help research-heavy
                                      B2B decisions.

  Program stability                   Prefer established
                                      programs/networks with reliable
                                      tracking and payout history.

  Geo eligibility                     Ensure your audience and your
                                      publisher account are eligible
                                      under current program terms.

  Content restrictions                Record rules on paid search, brand
                                      bidding, coupons, client referrals
                                      and self-referrals.
  -----------------------------------------------------------------------

## 8.5 Current examples to investigate

These are examples of programs relevant to the product concept, not
guarantees of approval or future rates. Verify terms immediately before
implementation.

  -----------------------------------------------------------------------
  **Program**             **Current public        **Potential fit in
                          positioning (Sep        app**
                          2026)**                 
  ----------------------- ----------------------- -----------------------
  HubSpot Affiliate       Public affiliate page   CRM / marketing / sales
  Program                 lists 30% recurring     recommendations for SMB
                          commission for up to    and agency profiles.
                          one year at the Starter 
                          tier.                   

  Webflow Affiliate       Public help/affiliate   Website builder / CMS
  Program                 pages state 50% revenue recommendations and
                          share on a qualified    developer/business
                          new user's first        crossover pages.
                          subscription for up to  
                          12 months; client       
                          referrals are treated   
                          differently.            

  Shopify Affiliate       Public affiliate page   Ecommerce stack
  Program                 advertises up to \$150  recommendations.
                          USD per qualified       
                          referral, with actual   
                          commission depending on 
                          referred merchant       
                          location.               

  PartnerStack network    B2B partner network     Discovery/management of
                          supports recurring,     multiple B2B SaaS
                          event-based and other   partner opportunities.
                          commission models       
                          across SaaS programs.   
  -----------------------------------------------------------------------

+-----------------------------------------------------------------------+
| **Compliance task**                                                   |
|                                                                       |
| For every program, store the terms URL, prohibited promotion methods, |
| payout model, cookie/attribution note and "last verified" date.       |
| Affiliate agreements change, so make verification part of operations. |
+=======================================================================+
+-----------------------------------------------------------------------+

# 9. SEO and content system

## 9.1 SEO strategy

The calculator should be the conversion engine; search pages should be
the acquisition engine. Target high-intent queries where users are
choosing software, not merely learning definitions.

## 9.2 Content clusters

  -----------------------------------------------------------------------
  **Cluster**             **Examples**            **CTA**
  ----------------------- ----------------------- -----------------------
  Best-for pages          best database for       Run the personalized
                          Next.js SaaS; best CRM  calculator.
                          for small agency; best  
                          email tool for          
                          ecommerce               

  Comparison pages        Tool A vs Tool B for    See which one fits your
                          startups; Tool A vs     profile.
                          Tool B pricing/use      
                          cases                   

  Alternatives pages      Tool A alternatives for Build a stack with
                          small teams / lower     alternatives.
                          budget                  

  Stack templates         Next.js SaaS stack;     Customize this stack.
                          solo agency stack;      
                          ecommerce launch stack  

  Cost calculators        SaaS infrastructure     Get a cost-aware
                          cost calculator; agency recommendation.
                          software cost           
                          calculator              

  Migration/decision      When to move from X to  Compare based on your
  guides                  Y; self-hosted vs       constraints.
                          managed for a small     
                          team                    
  -----------------------------------------------------------------------

## 9.3 Programmatic SEO guardrails

-   Do not generate thousands of thin pages by swapping keywords. Each
    page needs unique decision logic, real catalog data, trade-offs and
    a useful calculator entry point.

-   Index only combinations with sufficient data and user value.

-   Include last-reviewed dates on pricing-sensitive pages.

-   Use canonical URLs and avoid duplicate comparison permutations.

-   Generate structured internal links from vendor -\> category -\>
    segment -\> comparison -\> calculator result.

-   Keep editorial "why" sections human-reviewed for money pages.

## 9.4 First 20 pages

  -----------------------------------------------------------------------
  **Track**                           **Page**
  ----------------------------------- -----------------------------------
  Developer                           Developer stack finder

  Developer                           Best database for Next.js SaaS

  Developer                           Best auth for B2B SaaS

  Developer                           Best hosting for Node.js API

  Developer                           Best transactional email API for
                                      startups

  Developer                           Best monitoring stack for small
                                      SaaS

  Developer                           Serverless vs container hosting
                                      calculator

  Developer                           Postgres hosting comparison for
                                      startups

  Developer                           Next.js SaaS stack template

  Developer                           AI app stack template

  Business                            Software stack calculator for small
                                      agencies

  Business                            CRM for small agencies

  Business                            Email marketing for small agencies

  Business                            Project management software for
                                      agencies

  Business                            Software stack calculator for
                                      ecommerce

  Business                            Ecommerce marketing stack

  Business                            Customer support tools for small
                                      ecommerce teams

  Business                            Freelancer software stack

  Business                            Small SaaS business software stack

  Business                            Monthly software cost calculator
                                      for small business
  -----------------------------------------------------------------------

## 9.5 On-page conversion pattern

  -----------------------------------------------------------------------
  Search intent headline\
  -\> concise answer / comparison table\
  -\> interactive "personalize this" module\
  -\> 3-5 decision factors\
  -\> recommended tools + alternatives\
  -\> transparent affiliate disclosure\
  -\> calculator CTA\
  -\> FAQ + related comparisons
  -----------------------------------------------------------------------

  -----------------------------------------------------------------------

# 10. 90-day marketing plan

## 10.1 Marketing objective

The first 90 days should not optimize for vanity traffic. Optimize for
high-intent calculator completions and qualified outbound clicks. A
smaller page that sends buyers to relevant vendors is more valuable than
a broad article with thousands of low-intent visits.

## 10.2 Phase 1: Days 1-30 - launch and proof

  -----------------------------------------------------------------------
  **Workstream**          **Actions**             **Target signal**
  ----------------------- ----------------------- -----------------------
  Content                 Publish the core        Pages indexed; first
                          calculators + first 10  non-brand
                          high-intent pages.      impressions/clicks.

  Community               Share genuinely useful  Early completions and
                          stack templates in      qualitative feedback.
                          developer/founder       
                          communities where       
                          self-promotion is       
                          permitted. Lead with    
                          the result/template,    
                          not the affiliate       
                          offer.                  

  Direct outreach         Ask 20-30               Recommendation quality
                          developers/agency       issues discovered
                          owners to test one      quickly.
                          exact profile and tell  
                          you what looks wrong.   

  Launch                  Launch on relevant      Backlinks, mentions,
                          product/startup         first saved/shared
                          channels and personal   results.
                          professional network.   

  Affiliate ops           Apply to programs       First tracked outbound
                          aligned with current    clicks.
                          pages; keep             
                          non-approved vendors as 
                          normal outbound links   
                          until approved.         
  -----------------------------------------------------------------------

## 10.3 Phase 2: Days 31-60 - content engine

  -----------------------------------------------------------------------
  **Workstream**                      **Actions**
  ----------------------------------- -----------------------------------
  SEO                                 Publish 2-3 high-intent pages per
                                      week. Refresh internal links and
                                      add comparison pages based on
                                      Search Console queries.

  Distribution                        Turn each strong page into one
                                      short post, one community answer,
                                      and one "stack card"
                                      visual/shareable link.

  Partnerships                        Contact small newsletters, dev
                                      educators and agency creators with
                                      a useful co-branded stack
                                      calculator or template.

  Product                             Add feedback button, cheaper
                                      alternative toggle, and shareable
                                      stack summaries based on observed
                                      usage.

  Revenue                             Compare EPC (earnings per outbound
                                      click) by page/category, but keep
                                      recommendation ranking independent
                                      from payout.
  -----------------------------------------------------------------------

## 10.4 Phase 3: Days 61-90 - scale winners

  -----------------------------------------------------------------------
  **Workstream**                      **Actions**
  ----------------------------------- -----------------------------------
  Double down                         Identify top 20% pages by
                                      calculator starts and outbound
                                      clicks; build adjacent long-tail
                                      pages and comparisons.

  Backlinks                           Publish data-backed mini reports
                                      such as "most selected database by
                                      project profile" using anonymous
                                      aggregate data once sample size is
                                      meaningful.

  Email                               Offer optional "email my stack" and
                                      send a short sequence: result -\>
                                      setup checklist -\> relevant
                                      alternative/update.

  Templates                           Create public stack template URLs
                                      users can fork/customize; encourage
                                      sharing in README files and project
                                      docs.

  Automation                          Schedule stale-link checks, monthly
                                      program verification queue, sitemap
                                      refresh and weekly KPI digest.
  -----------------------------------------------------------------------

## 10.5 Weekly low-effort marketing cadence after day 90

  -----------------------------------------------------------------------
  **Cadence**             **Task**                **Effort goal**
  ----------------------- ----------------------- -----------------------
  Weekly                  Review broken links,    30-45 min
                          recommendation feedback 
                          and top funnel          
                          anomalies.              

  Weekly                  Publish/update one      60-90 min
                          high-intent page or     
                          comparison based on     
                          query data.             

  Weekly                  Repurpose that page     30 min
                          into 2-3                
                          community/social posts. 

  Monthly                 Verify top 20           60-90 min
                          revenue-driving vendor  
                          terms/pricing and       
                          review affiliate        
                          dashboard.              

  Monthly                 Ship one product        2-4 hours
                          improvement driven by   
                          conversion or feedback  
                          data.                   
  -----------------------------------------------------------------------

## 10.6 Channel strategy

  -----------------------------------------------------------------------
  **Channel**             **Role**                **What to publish**
  ----------------------- ----------------------- -----------------------
  Google/search           Compounding acquisition Comparisons,
                                                  alternatives, best-for
                                                  pages, calculators,
                                                  stack templates.

  Reddit / communities    Research + targeted     Detailed answers,
                          discovery               architecture
                                                  breakdowns, non-spammy
                                                  links when directly
                                                  useful and allowed.

  GitHub                  Developer               Example starter
                          credibility/backlinks   repos/README stack
                                                  links; open data
                                                  subsets or template
                                                  configs where useful.

  LinkedIn/X              Founder/agency          Short stack teardowns,
                          distribution            cost comparisons,
                                                  build-in-public product
                                                  updates.

  YouTube/short demos     High-intent proof       2-5 minute "build a
                                                  stack for X"
                                                  walkthroughs; evergreen
                                                  search titles.

  Newsletter partners     Borrowed audience       Co-branded "stack for
                                                  X" calculator or useful
                                                  benchmark report.
  -----------------------------------------------------------------------

## 10.7 What not to spend time on initially

-   Daily generic social posting with no connection to an indexed page
    or calculator.

-   Paid ads before you know which recommendation categories earn enough
    per visitor to support CAC.

-   Hundreds of vendor directory pages with no unique decision value.

-   Building a complex account system before anonymous users are
    completing and sharing results.

-   Chasing every affiliate program before you have a page/use case that
    can send qualified traffic.

# 11. Analytics, KPIs and revenue model

## 11.1 Event taxonomy

  -----------------------------------------------------------------------
  **Event**                           **Key properties**
  ----------------------------------- -----------------------------------
  calculator_view                     mode, landing_page, referrer

  calculator_start                    mode, questionnaire_version

  question_answered                   question_id, step, mode (avoid
                                      storing sensitive free text)

  calculator_complete                 result_id, mode, duration,
                                      categories_count

  recommendation_view                 result_id, tool_id, category, rank,
                                      score

  affiliate_click                     result_id, tool_id, category, rank,
                                      page, network, link_id

  alternative_selected                from_tool, to_tool, category

  result_shared                       result_id, channel if known

  feedback                            result_id, tool_id/category,
                                      relevant/not_relevant, reason
                                      bucket
  -----------------------------------------------------------------------

## 11.2 Dashboard metrics

  -----------------------------------------------------------------------
  **Metric**              **Formula**             **Why it matters**
  ----------------------- ----------------------- -----------------------
  Calculator start rate   starts / landing        Measures landing-page
                          sessions                relevance and CTA
                                                  strength.

  Completion rate         completed / starts      Measures questionnaire
                                                  friction.

  Outbound CTR            affiliate/outbound      Measures recommendation
                          clicks / completed      actionability.
                          results                 

  Revenue per completed   affiliate revenue /     Best monetization
  result                  completed results       quality metric for the
                                                  product loop.

  Revenue per organic     affiliate revenue /     Lets you value SEO
  session                 organic sessions        traffic and future paid
                                                  acquisition.

  Recommendation          not-relevant feedback / Quality guardrail.
  rejection rate          recommendation views    

  Catalog freshness       \% conversion-critical  Operational risk
                          records verified inside metric.
                          SLA                     
  -----------------------------------------------------------------------

## 11.3 Illustrative revenue model

Use a funnel model rather than assuming a fixed income. The values below
are examples only; real conversion and commission rates vary widely by
niche, geography, attribution window and vendor.

  -----------------------------------------------------------------------
  **Input**               **Conservative          **Stronger example**
                          example**               
  ----------------------- ----------------------- -----------------------
  Monthly organic         10,000                  40,000
  sessions                                        

  Calculator completion   12%                     18%
  rate                                            

  Outbound affiliate      25%                     35%
  click rate from results                         

  Paid conversion rate    3%                      5%
  from outbound clicks                            

  Average recognized      \$40                    \$70
  commission per                                  
  conversion                                      

  Illustrative monthly    \~\$360                 \~\$8,820
  commission                                      
  -----------------------------------------------------------------------

Illustrative arithmetic: sessions × completion rate × outbound CTR ×
paid conversion rate × average commission. Recurring programs can add
later-month revenue; reversals/refunds can reduce it.

## 11.4 Decision rules for scaling

-   If start rate is low: fix acquisition intent and landing copy before
    adding features.

-   If completion rate is low: shorten questions, show progress and make
    optional inputs truly optional.

-   If outbound CTR is low: improve relevance, explanation and CTA
    placement---not commission incentives.

-   If clicks are high but paid conversions are low: inspect vendor fit,
    pricing surprises, geographic eligibility and attribution/link
    health.

-   If one content cluster has strong revenue per session: expand
    adjacent comparisons/templates before starting a new niche.

# 12. Operations and low-maintenance design

## 12.1 Automate the boring parts

  -----------------------------------------------------------------------
  **Automation**                      **Implementation idea**
  ----------------------------------- -----------------------------------
  Broken-link monitoring              Daily/weekly HEAD/GET checks with
                                      status dashboard; avoid
                                      automatically following/altering
                                      affiliate parameters.

  Stale-data queue                    Query records where
                                      last_verified_at exceeds the
                                      category SLA; email or dashboard
                                      digest.

  Program status                      Admin switch to disable monetized
                                      CTA instantly while retaining a
                                      normal vendor recommendation.

  Sitemap/indexing                    Generate sitemap from active
                                      indexable pages and catalog states.

  KPI digest                          Weekly email/log summary: sessions,
                                      starts, completions, clicks, top
                                      pages, broken links, stale records.

  Content refresh queue               Flag top pages with stale
                                      pricing/recommendation data or
                                      declining search performance.
  -----------------------------------------------------------------------

## 12.2 Minimal admin UI

-   Vendor/product editor with category, tags, feature flags and status.

-   Pricing plan table with last verified date.

-   Affiliate program/link editor with network, terms URL,
    allowed/prohibited notes and active switch.

-   Rule editor or JSON/YAML import with preview of affected golden
    profiles.

-   Stale data queue and broken links view.

-   Top pages/tools by completed result, click-through rate and revenue
    where imported.

## 12.3 Data update strategy

For the first version, manual curation plus CSV/JSON imports is safer
than web scraping. Automated scraping of pricing and terms creates
fragile maintenance and legal/terms-of-service issues. Add vendor APIs
or structured feeds only where they are officially supported and
materially reduce work.

# 13. Risks and mitigations

  ------------------------------------------------------------------------
  **Risk**                **Impact**              **Mitigation**
  ----------------------- ----------------------- ------------------------
  Affiliate program       Revenue gap             Keep recommendations
  changes or rejection                            independent from
                                                  affiliate status;
                                                  support normal links and
                                                  multiple
                                                  vendors/categories.

  Outdated                Loss of trust           Freshness timestamps,
  pricing/features                                high-value review queue,
                                                  visible "pricing may
                                                  change" notes.

  Thin programmatic SEO   Poor search performance Index fewer pages with
                                                  substantial unique
                                                  decision value and
                                                  internal links.

  Biased recommendations  User distrust /         Exclude commission from
                          compliance risk         ranking and disclose
                                                  commercial
                                                  relationships.

  Over-complex            Slow development        Start with rules and
  recommender                                     weighted scoring; add
                                                  sophistication only when
                                                  failure cases justify
                                                  it.

  No initial traffic      No revenue signal       Launch narrow
                                                  high-intent pages,
                                                  community distribution
                                                  and direct user testing
                                                  in parallel.

  Vendor lock-in in your  Higher operating cost   Keep domain engine
  own app                                         framework-independent;
                                                  abstract analytics, jobs
                                                  and AI providers.

  AI explanation          Incorrect claims        Generate only from
  hallucination                                   stored structured
                                                  reasons/caveats; cache
                                                  and validate output, or
                                                  use templates.
  ------------------------------------------------------------------------

# 14. Launch checklist

## Product

-   Both calculators work on mobile and desktop.

-   Progress indicator and back navigation preserve answers.

-   Result contains clear recommendation reasons, caveats, alternatives
    and estimated cost assumptions.

-   Share URL is stable and snapshot is versioned.

-   Non-affiliate vendors still work correctly.

## Quality

-   30-50 golden profiles reviewed.

-   Automated scoring/rule tests pass.

-   Broken links checked.

-   No vendor is ranked based on commission.

-   Performance and accessibility baseline checked.

## Monetization

-   Affiliate disclosure visible near monetized CTAs and in footer/legal
    page.

-   Each active tracking link verified end-to-end.

-   Program restrictions recorded in admin notes.

-   Click sub-ID structure maps back to page/result/category without
    sending prohibited personal information.

## Marketing

-   10-20 high-intent pages published and internally linked.

-   Search analytics and webmaster tools configured.

-   One launch post, one product demo and 3-5 useful stack templates
    prepared.

-   Feedback route available for early testers.

-   Weekly KPI and maintenance routine defined.

# Appendix A. Question banks

## A1. Developer Stack Finder - MVP questions

  ------------------------------------------------------------------------
  **Question**             **Example choices**     **Used for**
  ------------------------ ----------------------- -----------------------
  What are you building?   SaaS / API / ecommerce  Category defaults and
                           / AI app / content site architecture template.
                           / internal tool         

  Preferred                Next.js / React SPA /   Compatibility and
  frontend/runtime?        Node / Python / PHP /   hosting candidates.
                           no preference           

  Expected usage in 12     Hobby / \<10k MAU /     Scale and pricing
  months?                  10k-100k / 100k+ /      assumptions.
                           unknown                 

  Team size / DevOps       Solo / 2-5 / 6-20 /     Managed-service and
  capacity?                dedicated platform team complexity weighting.

  Monthly infrastructure   \<\$50 / \$50-200 /     Cost efficiency.
  budget?                  \$200-1k / \$1k+        

  Data needs?              Relational / document / Database and supporting
                           vector / realtime / not services.
                           sure                    

  Deployment preference?   Serverless / containers Hosting candidates.
                           / managed PaaS /        
                           self-hosted / no        
                           preference              

  Need B2B                 Yes / no / later        Auth feature filters.
  organizations/MFA/SSO?                           

  Regions/compliance?      Global / EU preference  Hard filters/caveats.
                           / specific region /     
                           regulated requirements  

  Priorities?              Lowest cost / fastest   User preference score.
                           build / easiest ops /   
                           maximum control / scale 
  ------------------------------------------------------------------------

## A2. Software Stack Calculator - MVP questions

  ------------------------------------------------------------------------
  **Question**            **Example choices**     **Used for**
  ----------------------- ----------------------- ------------------------
  Business type           Agency / SaaS /         Category template.
                          ecommerce / freelancer  
                          / consulting / other    
                          SMB                     

  Team size               1 / 2-5 / 6-20 / 21-100 Seat pricing and
                                                  complexity.

  Monthly software budget \<\$100 / \$100-300 /   Cost constraints.
                          \$300-1k / \$1k+        

  Top goals               Leads / sales /         Select core categories.
                          projects / support /    
                          automation / analytics  
                          / finance               

  Sales motion            Self-serve / inbound    CRM/commerce choices.
                          sales / outbound /      
                          ecommerce               

  Customer volume         Early / moderate / high Plan and scale
                          / unknown               assumptions.

  Current tools to keep   Multi-select / free     Integration constraints.
                          text normalized to      
                          catalog                 

  Automation need         Low / medium / high     Automation/integration
                                                  tools.

  Ease vs customization   Simple / balanced /     Ease/customization
                          advanced                score.

  Need a website/store?   Website / ecommerce     Web/commerce category.
                          store / already have    
                          one                     
  ------------------------------------------------------------------------

# Appendix B. Sample recommendation output

## B1. Example: indie SaaS developer

  -----------------------------------------------------------------------
  Profile\
  Project: B2B SaaS\
  Frontend: Next.js\
  Team: 2 developers\
  Expected usage: \<10k MAU in year one\
  Budget: \$150/month infrastructure\
  Priority: fast build + low operations\
  Needs: PostgreSQL, organizations, transactional email, error monitoring
  -----------------------------------------------------------------------

  -----------------------------------------------------------------------

  -----------------------------------------------------------------------
  **Category**                        **Recommendation presentation**
  ----------------------------------- -----------------------------------
  Deployment                          Top pick + score. Explain framework
                                      integration, preview deployments,
                                      operating simplicity and cost
                                      caveat.

  Database                            Managed PostgreSQL pick with
                                      branching/backups/integration
                                      reasons; show lower-cost
                                      alternative.

  Authentication                      B2B-capable auth option; explicitly
                                      state organization/MFA/SSO plan
                                      caveats.

  Email                               Transactional provider selected for
                                      developer experience and expected
                                      volume.

  Observability                       Lean error/logging product with
                                      free/low-cost start; premium
                                      alternative for traces.
  -----------------------------------------------------------------------

## B2. Example: five-person digital agency

  -----------------------------------------------------------------------
  Profile\
  Business: Digital agency\
  Team: 5\
  Budget: \$300/month\
  Goals: manage leads, projects, email follow-up, client support\
  Priority: simple setup\
  Existing: Google Workspace
  -----------------------------------------------------------------------

  -----------------------------------------------------------------------

  -----------------------------------------------------------------------
  **Category**                        **Recommendation presentation**
  ----------------------------------- -----------------------------------
  CRM                                 Simple CRM recommendation with
                                      pipeline/email fit and seat-cost
                                      estimate.

  Project management                  Tool that fits client delivery and
                                      small-team workflow; show
                                      simpler/cheaper alternative.

  Email marketing                     Recommendation based on contact
                                      size and automation need.

  Website/CMS                         Option if the agency needs to
                                      rebuild its marketing site,
                                      separated from client-referral
                                      restrictions where relevant.

  Automation                          Only recommended if it meaningfully
                                      replaces manual handoffs; otherwise
                                      mark as optional growth add-on.
  -----------------------------------------------------------------------

# Appendix C. Current affiliate-program examples and references

Snapshot date: 6 September 2026. These references are included to guide
program research. Always re-check the live terms before publishing
claims or sending tracked traffic.

  -------------------------------------------------------------------------------------------------------------------------------------
  **Reference**                       **URL / note**
  ----------------------------------- -------------------------------------------------------------------------------------------------
  HubSpot Affiliate Program           https://www.hubspot.com/partners/affiliates\
                                      Public page lists a Starter tier with 30% recurring commission for up to one year; the current
                                      agreement should be reviewed before implementation.

  HubSpot Affiliate Program Agreement https://legal.hubspot.com/affiliate-program-agreement\
                                      Legal agreement; search result indicates last modified 23 February 2026.

  Webflow Affiliate Program Overview  https://help.webflow.com/hc/en-us/articles/33961372613011-Webflow-s-affiliate-program-overview\
                                      Updated July 2026 in the reviewed source; explains eligibility, 50% revenue share on qualifying
                                      first subscriptions and restrictions including client referrals.

  Webflow Affiliate Program           https://webflow.com/solutions/affiliates\
                                      Program page describing commission, cookie window and tiering.

  Shopify Affiliate Program           https://www.shopify.com/affiliates\
                                      Program page advertises up to \$150 USD per qualified referral; commission varies by merchant
                                      location.

  Shopify Affiliate Earnings          https://help.shopify.com/en/affiliates/earnings\
                                      Details eligible plans and location-dependent earnings.

  PartnerStack for Affiliates         https://partnerstack.com/platform/affiliates\
                                      B2B SaaS partner platform supporting recurring/event-based commissions and tracking.
  -------------------------------------------------------------------------------------------------------------------------------------

+-----------------------------------------------------------------------+
| **Final recommendation**                                              |
|                                                                       |
| Ship the smallest useful version around two narrow audiences: indie   |
| SaaS developers and small digital agencies. Build a trustworthy       |
| deterministic recommender, publish high-intent pages that feed it,    |
| and instrument the full path to outbound affiliate click. Expand only |
| where data shows completions and monetization.                        |
+=======================================================================+
+-----------------------------------------------------------------------+

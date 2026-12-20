# RaceIQ Roadmap

## Phase 1 -- scope (done)

See `docs/PRODUCT.md` for the full definition of done. Curated Race Library Engine, all 20 races
real and committed, honest historical-coverage communication -- all inside the existing
repository, with no unsupported claims.

## Phase 2: RaceIQ Showcase Rebuild -- scope (done)

Transformed the frontend from a technical report viewer into a visually-led Crouch Development
showcase: the exact required hero message, a featured-race spotlight using real metrics, the
filterable Legendary Race Library, a race-report "What Decided The Race" lead section with
evidence-backed takeaways, the RaceIQ Weekend Brief hidden from the public experience (code
preserved, not deleted), and language that never implies arbitrary on-demand race generation. See
`docs/DECISIONS.md` (2026-08-17) and `docs/CURRENT_STATE.md` for what was verified.

## Phase 3: RaceIQ Launch and Social Content Engine -- scope (done)

Attached and verified the `raceiq.crouchdevelopment.com` custom domain; built the deterministic,
non-LLM Social Content Engine (`scripts\build-race-content.ps1` -> `content/generated/`) that turns
a committed analysis into five social post drafts, three insight-card PNGs, and a claim-traceable
`content-manifest.json`; added on-site sharing controls (`components/ShareBar.tsx`); added RaceIQ
to Crouch Development's `/systems` page as a proof asset; and produced the first launch campaign
(`content/launch/`, 2021 Abu Dhabi Grand Prix). Researched Cloudflare Web Analytics and documented
what is/isn't measurable rather than building fake event instrumentation. See `docs/DECISIONS.md`
(2026-08-18) and `docs/CURRENT_STATE.md` for what was verified.

## Explicitly excluded from Phase 1, Phase 2, and Phase 3

Authentication, user accounts, payments, subscriptions, fantasy leagues, betting, live timing,
predictions, alternative-outcome simulation, AI chat, mobile apps, team collaboration, a full
telemetry workbench, every possible chart, massive historical pre-generation, rewriting the Python
engine in TypeScript, unverified proprietary scores, unsupported historical claims, a new
repository or application, an LLM-driven content system, a custom analytics database/dashboard, and
a general-purpose social scheduler. Do not build any of these because they seem impressive -- each
needs its own explicit go-ahead.

## After Phase 3 -- candidate next steps, in rough priority order

1. **Enable Cloudflare Web Analytics** (one dashboard click, see `docs/GROWTH.md`) and begin
   LinkedIn/X/Instagram/Facebook distribution using the Phase 3 launch package and per-race content
   packages.
2. **Reconnect the RaceIQ Weekend Brief**, once Bryan explicitly decides to resume it: create the
   Brevo list/sender/attributes, add `BREVO_API_KEY` as a GitHub secret, and re-render
   `WeekendBriefForm` on the homepage and race report (the component and API route are unchanged
   and ready -- see `docs/ARCHITECTURE.md`'s "Frontend composition" section).
3. **Qualifying and sprint session support.** The contract and availability rules are already
   session-aware (`SUPPORTED_SESSIONS`); only the engine's session loading and the frontend
   selector need to expand.
4. **Grow the Legendary Race Library beyond the current 20**, one deliberate manifest edit at a
   time via `scripts\build-race-library.ps1` -- still an editorial decision per race, not a bulk
   operation. Each new race should be reviewed before committing (headline sanity, warnings) per
   the real fixes recorded in `docs/CURRENT_STATE.md` and `docs/DECISIONS.md`.
5. **Generate content packages for the other 19 races** via `scripts\build-race-content.ps1`, on a
   deliberate cadence, each reviewed before posting -- not a bulk/automatic operation.
6. **A hosted Python analysis API or scheduled worker**, if and when that infrastructure is
   authorized, to reduce the manual generation step. This does not replace the versioned JSON
   contract or the commit-as-cache model; it would only change how a file gets generated.
7. **Stint-aware degradation modeling**, if tire-compound and stint-boundary data prove reliable
   enough across enough sessions to responsibly replace the current heuristic label -- and only
   with the heuristic clearly retired in `docs/METHODOLOGY.md`, not silently upgraded in place.

## What requires an explicit decision before starting

Per Bryan OS stop conditions: creating a new repository, renaming this repository, selecting a
paid hosting provider, creating paid infrastructure, creating a database, creating persistent
storage, changing DNS, creating or changing secrets, enabling public email automation, adding
AI-generated analysis, publishing a historical-coverage claim that can't be verified, replacing the
Python engine, adding authentication or payments, and any material trademark or data-licensing
assumption. None of these should be started from this roadmap alone.


## 2026-12-19 — Owner-directed off-season revival (deferred)

Bryan explicitly wants to bring **F1 Race Insights / RaceIQ** back to life now that the season is over, but **not immediately**. Preserve the existing repository, Python/FastF1 analysis engine, evidence-backed data artifacts, social-content engine, Cloudflare `raceiq-web` Worker/domain, and Crouch Development portfolio references. This is an intent/roadmap checkpoint, not a new build, launch authorization, or change to current portfolio priority.

Potential directions to revisit with Bryan when he returns:
- End-of-season intelligence: review the completed 2026 season data availability and quality, then explore evidence-backed season stories, driver/team comparisons, pivotal races, pace/consistency trends, and shareable visual recaps.
- Build on the existing 20-race library and claim-traceable social-content engine rather than starting over.
- Explore an optional AI-assisted plain-language interpretation layer that cites computed evidence, never invents race metrics; only after specific authorization, data and quality checks, and spend controls.

Resume by re-verifying the current site, data coverage, and growth/analytics baseline; select a small coherent feature and agree scope before building. No AI calls, paid infrastructure, deployment, data regeneration, publication or feature implementation authorized by this entry. Existing methodology and licensing guardrails remain in force.


## 2026-12-19 — Owner-approved Phase 8A fictional preview (supersedes deferred AI exploration only)

Build a bounded Intelligence Brief prototype on a feature branch with scripted fictional references and verified lab evidence. This is now authorized; production deployment and actual AI-selected/historical data use are not. See `docs/DECISIONS.md` for scope and acceptance. Next: verify tests and Worker runtime, visually review preview, then decide whether to retain a fictional showcase or establish a rights-cleared production evidence pipeline. No per-visitor model calls, no new infrastructure. All previous real race library and distribution work remains separate.


## 2026-12-19 — Phase 8C combined release candidate (not deployed)

Owner directed continuation after infrastructure remediation; this authorizes branch integration and checks, **not production merge/deploy**. [PR #11](https://github.com/bdcrouch79/f1-race-insights/pull/11) is now the single intended integration candidate: preview head `f3400c0f66009997154b321f4a11d69c893101f3` and maintenance [PR #12](https://github.com/bdcrouch79/f1-race-insights/pull/12) head `648056d6a2b7ae7eeefd2fd4370b65f6bb5cc7d9` combined with both parents preserved, append-only decision records reconciled, and Next 16-generated TypeScript JSX `react-jsx` and dev types include captured. No new application UI changes in this integration. The exact approved fictional reference JSON SHA256 `bedb2b3591e1e5db8fd874143bdd39a750fc78fd88aa561519253e6a7282070a` and verified lockfile Git blob `fc37e9c90523013f403ff77822dfba9d8659a424` are preserved. PR #12 is retained for evidence; do not merge separately once the combined candidate is accepted.

Phase 8B [CI 50565987681](https://github.com/bdcrouch79/f1-race-insights/actions/runs/50565987681) fully passed: Python 29, frontend 85, audit zero, Next 16 build, OpenNext bundle, real Workers smoke 12/12. Local combined Node 24 TypeScript, ESLint, frontend 89/89 (20 files) passed; Node 22 CI is the release authority, including expected 14 real Worker smoke assertions (12 baseline plus two preview checks). Local Worker startup previously blocked by environment network-interface enumeration, not reproduced in CI. Combined CI and build results pending at this commit; see PR #11 verification comment and checks for exact outcome. No additional paid model calls or new service; cumulative lab 102 requests / $0.02645225 estimated unchanged; ordinary CI usage metered separately. Existing budgets unchanged.

**Release gate:** after green combined CI and owner visual review (previously reviewed Phase 8A; optional fresh local review of combined branch with `cd apps/web && npm ci && npm run dev` then `http://localhost:3000/intelligence-preview`), seek explicit production authorization for this exact combined PR. Route is unlinked and noindex/nofollow, not authentication; if deployed it is reachable by anyone with the URL. Never describe it as private or live model-generated work. Do not expose any real historical model artifacts, use historical provider data with model calls, or activate per-visitor inference. Before merging confirm unchanged main, exact green head, and rollback point (current production main `62341a87bed0f57972d7087d48fedda23847d9bd`); merge only combined candidate once, then confirm deploy workflow and actual Cloudflare custom domain, real race pages and fictional route/noindex/absence from sitemap; keep rollback decision explicit. No production, credentials, registry, database, or RADAR modifications here. Production infrastructure remains Worker `raceiq-web` on `raceiq.crouchdevelopment.com`.


## 2026-12-20 — AI Lab Phase 8D: production release verified

Bryan explicitly authorized release of the exact combined [PR #11](https://github.com/bdcrouch79/f1-race-insights/pull/11) candidate `96ec1b53b4499bac6076f2bc0f528763c51475ba`. Merged once to main `0636c1e8dd22cd2b00fac5a8822f3dfca6708d07`; Git tree identical to green candidate (tree `09d1ebbcc152a6377c16a29ec68445fec47f17b9`). Maintenance PR #12 automatically marked merged via the same history; no independent deployment. [Main CI 50613166106](https://github.com/bdcrouch79/f1-race-insights/actions/runs/50613166106) and [deployment 50613166037](https://github.com/bdcrouch79/f1-race-insights/actions/runs/50613166037) passed: 29 Python, 89 frontend, audit zero findings, Next 16.5.3 / OpenNext 1.21.2 build, 14 Worker checks, production custom-domain checks. Cloudflare API verified active production custom domain `raceiq.crouchdevelopment.com` attached to `raceiq-web`, version `dce2f7ee-3f1c-426e-ac89-6e7484da22ed` at 100%, deployment `ab96bd1b-9d96-4528-aadc-c5c167299e8d` (05:27 EST). Rollback reference: prior version `bfd529de-2c87-4a9d-bf9b-eb991b413315`, prior main `62341a87bed0f57972d7087d48fedda23847d9bd`; no rollback needed.

Independent direct HTTPS verification after deploy (curl, not merely CI): homepage/archive/sitemap/robots/real race report/preview all HTTP 200; 20 race cards on home and archive, 24 sitemap entries, canonical real race report and content valid, preview omitted from home links/sitemap, preview has fictional notice, 61.500 s sample, verified lab evidence, noindex/nofollow. Before deploy same home/archive counts and preview 404 verified. Visual browser review of combined production UI not performed in this session; owner reviewed prior preview, and rendering/interaction/runtime checks passed. The [live preview](https://raceiq.crouchdevelopment.com/intelligence-preview) is accessible by direct URL, not private or authentication-gated; it is deterministic scripted fictional reference content plus separate aggregate lab proof, not AI-generated race reporting. No visitor inference, historical data transfer, new credentials or paid infrastructure. Brevo secret absent, sync skipped; Weekend Brief remains disconnected. No RADAR work. Cumulative lab estimate 102 requests / $0.02645225, no additional model calls; normal GitHub CI compute separately metered; existing budget controls unchanged.

**Current next gate:** owner can review live preview; propose a truthful Crouch Development proof-of-capability showcase separately before linking/promoting it. Real historical-data rights, actual model-selected artifact retention, production inference, public AI race narrative, and marketing campaign remain separately gated. Existing RaceIQ beta lifecycle, production infrastructure, curated race data and no database unchanged. Phase 8A–8C review notes below are historical and their release-approval gate is superseded by this release; those restrictions on future model/data use remain in force.


## 2026-12-20 — Phase 9A: real race head-to-head intelligence (review candidate)

Owner directed continued product development after Phase 8D; build a visible upgrade to the actual race reports, not another fictional showcase. Branch `feature/race-intelligence-head-to-head` based on production docs head `be5bfe087c07fac5501e5f98628eaf1f780ce563`. New Race Intelligence · Head to Head panel after existing evidence-backed summary on real historical race pages: three fixed questions (average quick-lap pace, consistency, opening-to-closing pace change), two distinct eligible driver selections, projected existing scalar evidence only, comparison delta in integer milliseconds, sample counts, short/unequal sample caution, source paths, limitations, fail-closed unsupported inputs. Driver list varies per metric; closing availability reflects existing top-driver data, not all drivers. Demo, unsupported session, limited coverage and unavailable metric stay excluded. No change to calculation engine, analysis artifacts, schema, version, race routes, dependencies, infrastructure or lab preview.

Decision: use deterministic host comparison executor with allowlisted question/driver inputs first, as reusable foundation for a future controlled model tool. No generative AI claim, no provider transfer, no runtime inference, no raw telemetry passed to the component, no race finishing order/strategy/tire causal inference. Existing committed metric values are displayed at millisecond precision; differences are display arithmetic, not a new analysis metric. This does not resolve rights to submit historical provider data to a model. Real AI selection/retained content and marketing publication remain separately gated. Zero additional model requests or new paid infrastructure; cumulative 102 / $0.02645225 estimated unchanged, GitHub CI compute separately metered. Existing cost guardrails remain.

Local verification: TypeScript, ESLint and 96/96 frontend tests (21 files), including 7 new tests for comparison, sample/precision, invalid inputs, sample fixture exclusion, interaction and all 20 generated real races covering three lenses. Extended Worker smoke assertions for three real reports. Build and GitHub Actions result pending at this checkpoint (see PR checks and verification comment). Visual browser review not performed here. Review branch via `cd apps/web && npm ci && npm run dev`, open `http://localhost:3000/race/2018/abu-dhabi-grand-prix`; production main unchanged until explicit approval after checks. No RADAR changes.


## 2026-12-20 — Phase 9A: Head-to-Head production release verified

Bryan explicitly authorized the exact green [PR #14](https://github.com/bdcrouch79/f1-race-insights/pull/14) head `752f5bb5332ef1f5c4270d69159fb9d3879cb10e`. Merged to main `bdb1cc87756cf96bbe0f4564b078a1f44dadfad1` with identical candidate tree `b65950e0b45d7f54253a6eff104b729e91c3fbbb`. [Main CI 50616268564](https://github.com/bdcrouch79/f1-race-insights/actions/runs/50616268564) and [deploy 50616268507](https://github.com/bdcrouch79/f1-race-insights/actions/runs/50616268507) succeeded: Python 29/29, frontend 96/96 (21 files), 17 Worker runtime assertions, npm audit zero findings and production custom-domain checks. Cloudflare API independently confirmed production domain `raceiq.crouchdevelopment.com` attached to `raceiq-web`, version `9ad45551-3497-4175-ae77-09554881df73` serving 100%, deployment `e0228f5c-6939-4bd7-80eb-25577b2f8b36` (06:00 EST). Prior version `dce2f7ee-3f1c-426e-ac89-6e7484da22ed` and main `be5bfe087c07fac5501e5f98628eaf1f780ce563` are rollback references; no rollback needed.

Independent direct HTTPS verification: all 20 sitemap-listed real race reports returned HTTP 200 and contained Head to Head, question text, source/limitations, no AI-generated conclusions and existing What Decided The Race content; home/archive each 20 cards, sitemap 24 entries, fictional preview HTTP 200 with fictional/verified lab labels and noindex, absent from sitemap; demo HTTP 200 and comparison excluded. [2018 Abu Dhabi example](https://raceiq.crouchdevelopment.com/race/2018/abu-dhabi-grand-prix) returned 103.487, 103.700 and 0.213 in the page HTML. Automated interaction tests passed; visual browser review of live UI not performed. This is the deterministic constrained comparison tool, not a model-generated narrative or chatbot. No more paid model requests, credentials, services, historical-data transfer or RADAR modifications. Cumulative lab estimate remains 102 requests / $0.02645225; GitHub CI compute separately metered. $5 OpenAI monitoring budget and $12 GitHub overage stop unchanged.

**Current next gate:** separately review/authorize a Crouch Development evidence-based capability showcase using independently authored fictional examples or clearly licensed data, with real aggregate lab proof. Formula 1's [published guidelines](https://www.formula1.com/en/information/guidelines.4EOKE9RRqevL4niTK9kWyt) distinguish incidental editorial use from substantial reproduction/commercial exploitation of timing data; FastF1's software license alone does not establish permission for model transfer or commercial reuse of upstream data. This is a documented unresolved rights question, not legal advice or a clearance of existing content. Do not submit historical provider data to external models, retain model-selected historical artifacts, activate visitor inference, or publish marketing without the separate applicable permissions and owner gate. Preserve beta lifecycle, existing data, routes and infrastructure. Phase 9A candidate release gate below is historical and superseded.

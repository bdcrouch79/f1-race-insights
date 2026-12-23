# RaceIQ Current State

Last verified: 2026-12-20

## 2026-12-23 — RACEIQ-A11Y-1 (Bryan OS checkpoint 44)

Current main before candidate: `33a7c8d23e912f495768d61b2d321a46e2ee9cf4` ([#17](https://github.com/bdcrouch79/f1-race-insights/pull/17) canonical fix released December 22). Provider read-only: production custom domain attached to `raceiq-web`, deployment `a881f935-b6fc-4478-aa38-97c9753ae6fa`, version `774bc245-5de1-4483-bcb1-b1b64fd46d41` 100%, ASSETS only. Four live routes (home, archive, 2024 Monaco, methodology) × 320/390/768/1440: 16/16 no horizontal document overflow, single H1, no page errors. Bounded Chromium/axe-core 4.11.1 WCAG 2/2.1 A/AA at 390px: home CTA text 3.44:1 (two), featured badge 4.48:1 (one), five chart instances (one home, four report) invalid aria-label on generic div; archive/methodology zero detected. [#18](https://github.com/bdcrouch79/f1-race-insights/issues/18).

Candidate separates accessible red action (white text 5.26:1 normal, 6.28:1 hover) and red text (5.78:1 against panel) from existing vibrant accent; gives all four ECharts components explicit image role and existing accessible names. Adds actual server-rendered chart semantics, palette contrast tests and real workerd HTML regression assertions. Keeps canvas/pointer interaction and all data, four charts, metrics, routes, metadata, architecture and dependencies. No tracking, email, spend, provider data transfer or new analysis. Not a full keyboard/screen-reader data-equivalence audit; chart data alternatives remain an independent accessibility opportunity. Release requires exact green CI, existing main-only deploy, production rerun of the bounded scan and sitemap checks. Owning issue will hold final release acceptance/IDs.

## 2026-12-21 — GSC P2 self-canonical candidate

The public 24-URL sitemap is intentionally the four static showcase pages plus 20 real report pages. Previously /, /archive, /about and /methodology did not declare canonicals and static child pages inherited the home Open Graph URL. Add page-level self canonicals for all four and matching child OG/Twitter metadata; existing dynamic real-report metadata is preserved. Extend the real workerd regression suite to inspect each actual sitemap URL for 200, unique canonical, matching OG URL and no noindex, while checking fictional demo/Intelligence Brief remain noindex and absent. No page/content/data coverage, analysis engine, dependencies, marketing CTA, provider configuration or email changes. Current Worker `raceiq-web` domain mapping and 100% version `9ad45551-3497-4175-ae77-09554881df73` (deployment `e0228f5c-6939-4bd7-80eb-25577b2f8b36`) reverified; ASSETS only. Candidate awaits PR CI real Worker runtime, deliberate main deployment and direct production smoke before CD parent GSC sitemap submission; no new standalone property needed. See [Bryan OS GSC plan](https://github.com/bdcrouch79/bdc-os/blob/main/docs/GSC_RECONCILIATION.md).

## 2026-12-20 — Crouch Development M3b independent product review

Current main before this documentation change: `444025962bdd4cb82b1073fab8bb145734f622b3` (PR #15 production evidence). Provider read-only confirmation: enabled production custom domain attached to `raceiq-web`; deployment `e0228f5c-6939-4bd7-80eb-25577b2f8b36`, version `9ad45551-3497-4175-ae77-09554881df73` serves 100%. Settings list only ASSETS binding (no Brevo or AI binding), no database; no new resources or spend. Source package pins and deployment path unchanged from Phase 9A; prior exact-release CI (29 Python, 96 frontend, 17 Worker checks, zero npm audit findings at that time) remains evidence, not a fresh vulnerability certification.

Live direct HTTPS independently checked every sitemap URL: 24/24 HTTP 200, including 20/20 real reports with both Head to Head and What Decided The Race; 20 unique real race links each on home/archive; all 20 real reports rendered independence disclaimer. Demo and fictional Intelligence Brief 200, noindex, absent from sitemap, not linked from home; neither has real Head to Head. One real Abu Dhabi OG image returned 200 image/png (52,651 bytes). No manual browser interaction in this review; existing CI covers interaction. CD gallery, /systems and /work/bryan-os-ai-engineering all 200 with correct product links and source copy accurately distinguishes deterministic comparison and bounded fictional lab evaluation. Preserve existing experimental status, case study and free showcase; no duplicate feature or paid offering.

Cloudflare Web Analytics account inventory shows automatic enabled zone-level site for crouchdevelopment.com, but no distinct RaceIQ hostname record and no beacon in sampled RaceIQ HTML; actual host-level collection/visitor numbers remain unverified. Worker observability is enabled, which is not proof of visitor analytics. Before any change verify hostname coverage/collection and consent/privacy implications; no new tracking configuration here. Weekend Brief remains hidden and disconnected: production Worker settings expose only ASSETS binding; source POST /api/subscribe fails 503 without BREVO_API_KEY, but if key were supplied the implementation would create/update contacts without a verified list ID. Do not enable merely by adding key; first explicitly approve list, sender, consent, timeout, sanitized logs, durable abuse protection and owner-controlled delivery test. No POST submitted; no contact or provider mutation.

M3b review complete; no production/runtime change, no historical provider data transfer or AI requests. CD proof claims already deployed after Phase 10; future separate publication, rights/third-party terms, model-selected artifacts and inference gates remain. Do not broaden rights or claim completed external customer traction or visitor measurements. CD M3b next IronRidge; RaceIQ remains beta. Prior release records below are preserved as historical evidence.

## 2026-12-20 — Phase 9A: Head-to-Head production release verified

Bryan explicitly authorized the exact green [PR #14](https://github.com/bdcrouch79/f1-race-insights/pull/14) head `752f5bb5332ef1f5c4270d69159fb9d3879cb10e`. Merged to main `bdb1cc87756cf96bbe0f4564b078a1f44dadfad1` with identical candidate tree `b65950e0b45d7f54253a6eff104b729e91c3fbbb`. [Main CI 50616268564](https://github.com/bdcrouch79/f1-race-insights/actions/runs/50616268564) and [deploy 50616268507](https://github.com/bdcrouch79/f1-race-insights/actions/runs/50616268507) succeeded: Python 29/29, frontend 96/96 (21 files), 17 Worker runtime assertions, npm audit zero findings and production custom-domain checks. Cloudflare API independently confirmed production domain `raceiq.crouchdevelopment.com` attached to `raceiq-web`, version `9ad45551-3497-4175-ae77-09554881df73` serving 100%, deployment `e0228f5c-6939-4bd7-80eb-25577b2f8b36` (06:00 EST). Prior version `dce2f7ee-3f1c-426e-ac89-6e7484da22ed` and main `be5bfe087c07fac5501e5f98628eaf1f780ce563` are rollback references; no rollback needed.

Independent direct HTTPS verification: all 20 sitemap-listed real race reports returned HTTP 200 and contained Head to Head, question text, source/limitations, no AI-generated conclusions and existing What Decided The Race content; home/archive each 20 cards, sitemap 24 entries, fictional preview HTTP 200 with fictional/verified lab labels and noindex, absent from sitemap; demo HTTP 200 and comparison excluded. [2018 Abu Dhabi example](https://raceiq.crouchdevelopment.com/race/2018/abu-dhabi-grand-prix) returned 103.487, 103.700 and 0.213 in the page HTML. Automated interaction tests passed; visual browser review of live UI not performed. This is the deterministic constrained comparison tool, not a model-generated narrative or chatbot. No more paid model requests, credentials, services, historical-data transfer or RADAR modifications. Cumulative lab estimate remains 102 requests / $0.02645225; GitHub CI compute separately metered. $5 OpenAI monitoring budget and $12 GitHub overage stop unchanged.

**Current next gate:** separately review/authorize a Crouch Development evidence-based capability showcase using independently authored fictional examples or clearly licensed data, with real aggregate lab proof. Formula 1's [published guidelines](https://www.formula1.com/en/information/guidelines.4EOKE9RRqevL4niTK9kWyt) distinguish incidental editorial use from substantial reproduction/commercial exploitation of timing data; FastF1's software license alone does not establish permission for model transfer or commercial reuse of upstream data. This is a documented unresolved rights question, not legal advice or a clearance of existing content. Do not submit historical provider data to external models, retain model-selected historical artifacts, activate visitor inference, or publish marketing without the separate applicable permissions and owner gate. Preserve beta lifecycle, existing data, routes and infrastructure. Phase 9A candidate release gate below is historical and superseded.

---

## 2026-12-20 — Phase 9A: real race head-to-head intelligence (review candidate)

Owner directed continued product development after Phase 8D; build a visible upgrade to the actual race reports, not another fictional showcase. Branch `feature/race-intelligence-head-to-head` based on production docs head `be5bfe087c07fac5501e5f98628eaf1f780ce563`. New Race Intelligence · Head to Head panel after existing evidence-backed summary on real historical race pages: three fixed questions (average quick-lap pace, consistency, opening-to-closing pace change), two distinct eligible driver selections, projected existing scalar evidence only, comparison delta in integer milliseconds, sample counts, short/unequal sample caution, source paths, limitations, fail-closed unsupported inputs. Driver list varies per metric; closing availability reflects existing top-driver data, not all drivers. Demo, unsupported session, limited coverage and unavailable metric stay excluded. No change to calculation engine, analysis artifacts, schema, version, race routes, dependencies, infrastructure or lab preview.

Decision: use deterministic host comparison executor with allowlisted question/driver inputs first, as reusable foundation for a future controlled model tool. No generative AI claim, no provider transfer, no runtime inference, no raw telemetry passed to the component, no race finishing order/strategy/tire causal inference. Existing committed metric values are displayed at millisecond precision; differences are display arithmetic, not a new analysis metric. This does not resolve rights to submit historical provider data to a model. Real AI selection/retained content and marketing publication remain separately gated. Zero additional model requests or new paid infrastructure; cumulative 102 / $0.02645225 estimated unchanged, GitHub CI compute separately metered. Existing cost guardrails remain.

Local verification: TypeScript, ESLint and 96/96 frontend tests (21 files), including 7 new tests for comparison, sample/precision, invalid inputs, sample fixture exclusion, interaction and all 20 generated real races covering three lenses. Extended Worker smoke assertions for three real reports. Build and GitHub Actions result pending at this checkpoint (see PR checks and verification comment). Visual browser review not performed here. Review branch via `cd apps/web && npm ci && npm run dev`, open `http://localhost:3000/race/2018/abu-dhabi-grand-prix`; production main unchanged until explicit approval after checks. No RADAR changes.

---


## 2026-12-20 — AI Lab Phase 8D: production release verified

Bryan explicitly authorized release of the exact combined [PR #11](https://github.com/bdcrouch79/f1-race-insights/pull/11) candidate `96ec1b53b4499bac6076f2bc0f528763c51475ba`. Merged once to main `0636c1e8dd22cd2b00fac5a8822f3dfca6708d07`; Git tree identical to green candidate (tree `09d1ebbcc152a6377c16a29ec68445fec47f17b9`). Maintenance PR #12 automatically marked merged via the same history; no independent deployment. [Main CI 50613166106](https://github.com/bdcrouch79/f1-race-insights/actions/runs/50613166106) and [deployment 50613166037](https://github.com/bdcrouch79/f1-race-insights/actions/runs/50613166037) passed: 29 Python, 89 frontend, audit zero findings, Next 16.5.3 / OpenNext 1.21.2 build, 14 Worker checks, production custom-domain checks. Cloudflare API verified active production custom domain `raceiq.crouchdevelopment.com` attached to `raceiq-web`, version `dce2f7ee-3f1c-426e-ac89-6e7484da22ed` at 100%, deployment `ab96bd1b-9d96-4528-aadc-c5c167299e8d` (05:27 EST). Rollback reference: prior version `bfd529de-2c87-4a9d-bf9b-eb991b413315`, prior main `62341a87bed0f57972d7087d48fedda23847d9bd`; no rollback needed.

Independent direct HTTPS verification after deploy (curl, not merely CI): homepage/archive/sitemap/robots/real race report/preview all HTTP 200; 20 race cards on home and archive, 24 sitemap entries, canonical real race report and content valid, preview omitted from home links/sitemap, preview has fictional notice, 61.500 s sample, verified lab evidence, noindex/nofollow. Before deploy same home/archive counts and preview 404 verified. Visual browser review of combined production UI not performed in this session; owner reviewed prior preview, and rendering/interaction/runtime checks passed. The [live preview](https://raceiq.crouchdevelopment.com/intelligence-preview) is accessible by direct URL, not private or authentication-gated; it is deterministic scripted fictional reference content plus separate aggregate lab proof, not AI-generated race reporting. No visitor inference, historical data transfer, new credentials or paid infrastructure. Brevo secret absent, sync skipped; Weekend Brief remains disconnected. No RADAR work. Cumulative lab estimate 102 requests / $0.02645225, no additional model calls; normal GitHub CI compute separately metered; existing budget controls unchanged.

**Current next gate:** owner can review live preview; propose a truthful Crouch Development proof-of-capability showcase separately before linking/promoting it. Real historical-data rights, actual model-selected artifact retention, production inference, public AI race narrative, and marketing campaign remain separately gated. Existing RaceIQ beta lifecycle, production infrastructure, curated race data and no database unchanged. Phase 8A–8C review notes below are historical and their release-approval gate is superseded by this release; those restrictions on future model/data use remain in force.

---

## Earlier implementation history (historical)

## Implemented

### Story-first race library cards (2026-08-27)

- Race-library tiles now lead with each event's distinct historical hook instead of repeating the
  same average-pace sentence across every race.
- Each tile retains a compact, evidence-backed RaceIQ metric. The editorial race category selects
  pace leader, most consistent driver, or strongest finish so the library presents multiple
  analytical lenses without inventing any new metric.
- Nine thin manifest descriptions were strengthened with neutral, event-specific historical facts.
  The race reports, analysis engine, generated data, and metric definitions are unchanged.

### Experimental positioning clarification (2026-08-27)

- The homepage hero now identifies RaceIQ as an **Experimental Data Lab** before the primary
  product promise.
- The notice states plainly that RaceIQ is an ongoing Crouch Development experiment and not a
  finished commercial product, while preserving its role as a working demonstration of turning
  raw data into clear, interactive evidence.
- This is a positioning-only change. The analysis engine, generated race data, application
  architecture, routes, and deployment target are unchanged.


### Phase 3: RaceIQ Launch and Social Content Engine (2026-08-18)

With the P0 fix verified and the custom domain live, Bryan asked for RaceIQ to become a reusable
social-media campaign engine that drives qualified attention to RaceIQ and Crouch Development,
without expanding the F1 analysis product itself. Summary:

- **Production-domain reconciliation**: the app's own `SITE_URL` (canonical URLs, sitemap, OG
  metadata, robots) has used `raceiq.crouchdevelopment.com` since Phase 1/2 already -- no frontend
  URL code changed. `deploy-cloudflare.yml` gained a dedicated custom-domain post-deploy check
  (homepage card count, archive, a real race report's status/content/canonical/`og:url`, an OG
  image, and a sitemap that lists only the custom domain, never `workers.dev`) so every future
  deploy re-verifies the actual public domain, not just the Worker's own subdomain. See "Deployment
  state" above.
- **Analytics**: determined Cloudflare Web Analytics' automatic setup (one dashboard click, zero
  code) is the correct path, and that its standard beacon only measures pageviews/performance --
  Cloudflare's own docs confirm custom named events (filter use, CTA clicks, share-button clicks)
  are not supported. Added an inert, code-owned manual-beacon fallback
  (`NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN`) in `apps/web/app/layout.tsx` in case Bryan prefers that
  path. See `docs/GROWTH.md` for the exact dashboard action and what is/isn't measurable.
- **Social Content Engine** (`scripts/generate_race_content.py`, wrapped by
  `scripts\build-race-content.ps1`): given a year and event query, reads the already-committed
  analysis JSON and manifest (no FastF1, no network, no LLM, no new analytical metric) and
  generates a deterministic content package -- five social post drafts, a `content-manifest.json`
  with an explicit claim-to-source trace for every factual statement, and three matplotlib insight-
  card PNGs in the RaceIQ palette (pace, consistency, closing-pace-heuristic, each clearly labeled
  as a distinct metric). Verified deterministic: re-running against the same committed inputs
  produces byte-identical text and images. Generated the first real package for 2021 Abu Dhabi
  Grand Prix into `content/generated/2021-abu-dhabi-grand-prix/`.
- **On-site sharing** (`components/ShareBar.tsx`, replacing the old `ShareButton.tsx`): copy link,
  share-intent links to LinkedIn and X, and a "Download graphic" link that only renders for a race
  with a generated insight card (`apps/web/lib/contentCards.ts`, fed by a `build-data.mjs` step
  that copies `content/generated/**/insight-card-pace.png` into `apps/web/public/content-cards/` --
  same static-import-at-build-time architecture as the rest of the app, no runtime filesystem
  access). No auth, no social APIs, no server-side posting.
- **Crouch Development integration**: added one entry for RaceIQ to `bdcrouch79/cd`'s
  `/systems` page ("Better Reporting" group, alongside Search Signal), using the exact positioning
  copy Bryan specified, linking to `https://raceiq.crouchdevelopment.com`. No new systems section,
  page, or nav entry -- `/systems` was already the correct, established surface for this. See
  `bdcrouch79/cd`'s `docs/DECISIONS.md` (2026-08-18).
- **Launch package** (`scripts/generate_launch_content.py` -> `content/launch/`): selected 2021 Abu
  Dhabi Grand Prix as the launch race -- manifest-featured, category `title-decider`, and the exact
  race named in Bryan's own example command, with strong, verified RaceIQ findings (pace,
  consistency, and closing-pace evidence, all traceable to the committed analysis). Generated the
  founder-story arc (Python experiment -> production platform -> 20 real races) across LinkedIn,
  Facebook, Instagram, X, a video outline, and a suggested publishing sequence.
- **What was explicitly not built**: no new races, no qualifying/sprint support, no hosted Python
  API, no on-demand analysis, no authentication, no payments, no database, no AI chat, no Weekend
  Brief/Brevo work, no new analytical metrics, and no general-purpose social scheduler -- all
  reused only fields the Python engine already computed and validated.

See "Deployment state" and "Exact next action" below for what verification is still outstanding
(a human/network-unrestricted browser check of the production domain, and enabling Cloudflare Web
Analytics).

### P0 fix: deployed Worker rendered zero races (2026-08-17)

Bryan reported the live Worker showed an empty hero, no featured race, no cards, and empty
filters, despite all 21 JSON files being committed and CI-validated. Confirmed and fixed the
architecture, not the symptom -- see `docs/DECISIONS.md` for the full root-cause writeup and
`docs/ARCHITECTURE.md` ("Frontend data access", "Static routing and the Cloudflare incremental
cache") for the mechanism. Summary:

1. **Runtime `node:fs` reads against `process.cwd()`-derived paths silently returned nothing
   inside the deployed Cloudflare Worker** (no persistent filesystem at request time -- reproduced
   locally via `wrangler dev --local`, not just inferred). Fixed by eliminating runtime filesystem
   access entirely: `apps/web/scripts/build-data.mjs` (new) transforms the committed manifest and
   generated analyses into `apps/web/data/*.json` at build time, and `lib/raceData.ts`,
   `lib/raceManifest.ts`, and `opengraph-image.tsx` now `import` those files as static JSON
   modules -- inlined into the JS bundle by webpack, zero runtime filesystem dependency on any
   platform. `next.config.ts`'s `outputFileTracingIncludes` was removed as no longer needed.
2. **A second, independent, pre-existing bug found while verifying the first fix against the real
   Workers runtime**: every race report page 404'd (while its OG image route worked), because
   `dynamicParams = false` combined with this Worker's unconfigured incremental cache made Next
   throw `NoFallbackError` on every request. Fixed by setting `dynamicParams = true` -- safe now
   that rendering any path live is just a static-imported array lookup, not a filesystem read.
3. **New regression coverage**: `apps/web/tests/productionDataRegression.test.ts` (vitest, exercises
   real production code against real build data) and `apps/web/scripts/verify-worker-runtime.mjs`
   (`npm run verify:worker` -- boots the actual `wrangler dev` Workers runtime and checks real
   content on the homepage, archive, sitemap, and spot-checked race reports + OG images). Both are
   now wired into `.github/workflows/ci.yml` and `deploy-cloudflare.yml`. The deploy workflow's
   post-deploy check was also rewritten from a status-code-only check (previously gated behind an
   unset repo variable, so it silently never ran) to check the live URL's response body for real
   race cards.

**Root cause for documentation**: local `next start`/browser verification and even the previous
deploy workflow's HTTP-status-only check never reproduced the Cloudflare Worker's actual runtime
filesystem layout (no persistent filesystem) or its actual cache behavior (no incremental-cache
binding configured, so every lookup misses). Both bugs in this entry were only found by running
the real `workerd`/`wrangler dev --local` runtime directly and inspecting its own request traces
and console logs -- not by any check that used `next start`, `next build`, or a bare curl status
code. `scripts/verify-worker-runtime.mjs` now makes that the standard local and CI check going
forward.

**Verified so far**: JSON validation (21/21), Python tests (29 passed), frontend typecheck/lint/
`npm run test` (76 passed), `npm run build`, `npm run cf:build`, and `npm run verify:worker`
against the real local Workers runtime -- all passing, including every race report and OG image
route spot-checked. Merged to `main` (PR #3) on 2026-08-17; CI (`ci.yml`) passed independently on
GitHub's own runner.

**First deploy attempt (PR #3's merge, 2026-08-17) exposed a flaky post-deploy check, not a code
regression**: `deploy-cloudflare.yml`'s `wrangler deploy` step succeeded (new Worker version
`7e43f164-d333-4479-b58d-531060707066`), but the new "Verify the deployed Worker actually serves
real races" step failed 8 seconds later: HTTP 200 with zero cards -- even though the exact same
build's `npm run verify:worker` (real local Workers runtime, moments earlier in the same job)
passed every check. That points at Cloudflare edge/cache propagation lagging the deploy API's
success response, not a defect in the fix itself. Replaced the single fixed-`sleep 8` check with a
90-second retry loop (see `docs/DECISIONS.md` addendum) and re-deployed via a follow-up PR.

**Follow-up deploy (PR #4's merge, 2026-08-17) confirmed the theory and passed immediately**: with
the retry loop in place, the redeploy (new Worker version `d83c7deb-2ca1-4577-b740-a533d82cf353`)
was checked 20 seconds after `wrangler deploy` reported success and passed on the **first**
attempt -- no retries needed: `Attempt 1: HTTP status 200, 20 race card(s), no cf-cache-status
header`. Same code as the failed first attempt, now instant -- confirms the earlier failure really
was edge/cache propagation lag, not a defect in the P0 fix. This is real evidence from GitHub's own
network (not this sandbox) that the live homepage now serves all 20 real races.

**Still not verified**: the fuller checklist from the original report (featured race, populated
season/category/driver filters, at least three working race reports, archive populated, an OG
image returning 200, sitemap listing every race URL) -- the automated deploy check only confirms
homepage card count, not the full list. This sandbox's egress policy blocks `*.workers.dev`
directly (confirmed again this session: `connect_rejected`, HTTP 403 via
`$HTTPS_PROXY/__agentproxy/status`), the same restriction already documented here for FastF1's
hosts, so this session cannot complete the fuller checklist itself. Per explicit instruction, this
fix is not considered complete and Bryan OS is not updated until a human (or a network-unrestricted
session) directly checks the live URL against that full list -- see "Exact next action" below.

### Phase 2: RaceIQ Showcase Rebuild

Transforms RaceIQ from a technical report viewer into a visually-led showcase, without touching
the Python engine, the analysis contract, generated data, or the Cloudflare deployment path.

- **New homepage** (`apps/web/app/page.tsx`): a cinematic hero (`components/Hero.tsx`,
  `components/RacingLineBackdrop.tsx` -- an abstract SVG motif, no logos or trademarked graphics)
  with the exact required message ("The finishing order tells you who won. RaceIQ shows you how
  the race was won."), one featured real race shown with its actual generated metrics
  (`components/FeaturedRaceSpotlight.tsx`), the full Legendary Race Library, and a short Crouch
  Development tie-in with one CTA. The old dropdown-first selector (`SeasonRaceSelector`), the
  "How it works" grid, and the long "Why this exists" paragraph are gone from the homepage.
- **Legendary Race Library** (`components/RaceLibrary.tsx`, replacing `ArchiveGrid.tsx`): every
  real generated race, filterable by season, editorial category, driver, and featured status.
  Used identically on the homepage (`#library` section) and `/archive` (now titled "Legendary
  Race Library") -- one filtering implementation, not two. Only ever receives already-generated
  races; there is no on-demand generation and no empty season is ever offered. Each card shows the
  race name and year, its editorial category, circuit, one evidence-backed insight
  (`lib/raceInsight.ts::getPrimaryInsight`), featured status, and a direct report link.
- **"What Decided The Race"** (`components/WhatDecidedTheRace.tsx`, race report pages): leads
  every report with the four headline stats (restyled, more prominent `SummaryCards`) and up to
  three evidence-backed takeaways (`lib/raceInsight.ts::getTakeaways`). Both are generated only
  from `analysis.summary` and `analysis.evidence` -- the same verified metrics the charts render,
  never a new computation. The charts follow under a plain "The Evidence" heading; Evidence &
  Methodology detail is now collapsed by default (`components/CollapsibleSection.tsx`, a native
  `<details>`), present but visually secondary.
- **RaceIQ Weekend Brief hidden from the public experience.** `WeekendBriefForm` is no longer
  rendered on the homepage or race report pages. The component, the `/api/subscribe` route, and
  the Brevo integration code are untouched and still in the repository -- nothing was deleted, it
  is just not shown, pending an explicit decision to reconnect it (see `docs/DECISIONS.md`).
- **Accurate language throughout.** "Analyze a Race" (implying arbitrary/on-demand generation) is
  replaced with "Explore Race Intelligence" in the header CTA and hero; "Archive" is relabeled
  "Race Library" in navigation. No page claims a visitor can generate or analyze an arbitrary race.
- **A real join bug found and fixed**: `apps/web/lib/raceManifest.ts`'s race-to-manifest join used
  a plain substring check, which silently failed for 7 of the 20 real races because a manifest
  query is a country name ("Germany") but FastF1's real EventName often uses the demonym
  ("German Grand Prix") -- "germany" is not a substring of "german". Fixed with a small, verified
  alias table (`EVENT_NAME_ALIASES`); see `docs/DECISIONS.md`. Caught by comparing the "Featured
  only" filter's rendered count (6) against the manifest's actual featured count (8) during
  Playwright verification, not assumed correct from code review alone.
- **Featured-race spotlight chart fixed the same way the social card already was**: the
  homepage's mini pace-chart preview initially showed every driver's raw, unfiltered ranking --
  exactly the decontextualized-chart risk `docs/DECISIONS.md` (2026-08-16) already fixed for the
  OG image. Reused the existing `filterEligibleForHeadline` helper (no new logic) so the spotlight
  chart only shows headline-eligible drivers with gaps recomputed relative to the eligible leader.
- **Design**: dark, cinematic palette (unchanged design tokens), Oswald display type pushed
  harder for scale/hierarchy, subtle CSS-only entrance motion and a racing-line shimmer
  (`prefers-reduced-motion` respected, no new dependency -- no motion library was added).
  Mobile verified independently designed (stacked stat cards, full-width CTAs, touch-sized
  filters), not a shrunk desktop layout.

### Phase 1: Race Library Engine (local, Windows entry point)

- A version-controlled curated manifest of 20 notable races (`data/race-manifest.json`,
  2018-2024, each with a FastF1 event query, display name, editorial category, featured flag, and
  a short neutral, publicly sourced description -- see `docs/DECISIONS.md`) drives generation
  instead of a hardcoded list. `scripts/generate_batch.py` resolves each entry against FastF1's
  own schedule (`fastf1.get_event`) before attempting a full session load, so a bad identifier
  fails fast with FastF1's own reason instead of downloading anything; skips races that already
  have a schema-valid committed analysis unless `--force` is passed; supports a single race via
  `--year`/`--event`; never lets one race's failure stop the batch; and prints a final
  generated/skipped/failed summary. `scripts/validate_generated.py` re-validates every committed
  file against the existing `raceiq.schemas.validate_analysis` contract. None of this touches
  `analysis/raceiq/` (the engine) or its contract.
  `scripts\build-race-library.ps1` is the Windows entry point: creates/reuses `.venv`, installs
  `analysis/requirements.txt`, creates/reuses `cache/`, runs the manifest-driven generation, runs
  JSON validation, runs `pytest`, then runs the frontend's test/typecheck/lint/build -- and prints
  one final PASS/FAIL/SKIP report per stage.
- **All 20 curated races are real, generated, and committed** (`data/generated/raceiq/v1.1.1/`).
  Bryan ran `scripts\build-race-library.ps1` on a network-unrestricted machine on 2026-08-17;
  every manifest entry resolved and generated successfully. This was previously blocked in any
  sandboxed environment (no FastF1 network access) -- see "Real data status" below.

### Analysis engine and contract (unchanged by Phase 1 or Phase 2)

- **Python analysis engine** (`analysis/raceiq/`): `engine.py`, `metrics.py`, `narrative.py`,
  `schemas.py`, `availability.py`. `ANALYSIS_VERSION = "1.1.1"`. Original `main.py` and root
  `requirements.txt` are untouched and still work standalone.
- **Headline-eligibility filter** (`narrative.py`, added in v1.1.0): the four `summary` headline
  picks require a driver's quick-lap sample to be at least half the field's largest before they're
  eligible. Real data surfaced this: Monaco 2024's Logan Sargeant (14 quick laps before an early
  incident, field high ~50) topped the raw average-pace and degradation-decline rankings.
- **Decline-sign fix** (`narrative.py`, v1.1.1): `largestPaceDeclineDriver` only populates when the
  pick's delta is actually positive (a genuine slowdown), not the least-bad improvement.
- **Social-card and spotlight-chart consistency fix** (`apps/web/lib/headlineEligibility.ts`,
  frontend-only): any surface that independently re-derives a "top N" from the raw `paceRanking`
  (the OG image, and now the homepage spotlight chart) applies the same eligibility filter and
  recomputes gaps relative to the eligible leader.
- **Team-color identity swatches**: real per-season team colors from FastF1's own color mapping,
  never a team logo.

## Verified

- `cd analysis && python3 -m pytest -q` -- 29 passed.
- `python scripts/validate_generated.py` -- 21/21 committed JSON files valid (all 20 real races
  plus the demo fixture) against `raceiq.schemas.validate_analysis`.
- `cd apps/web && npm run typecheck` -- passes.
- `cd apps/web && npx eslint .` -- passes, zero messages (including the OG image route; no
  `<img>`-element warning was actually emitted in this build to "treat as understood" -- confirmed
  via `eslint --format=json`, not assumed).
- `cd apps/web && npm run test` -- 71 passed across 16 files: the existing suite plus new coverage
  for `lib/raceInsight.ts` (insight/takeaway generation, featured-race selection),
  `components/RaceLibrary.tsx` (season/category/driver/featured/search filtering, including that
  the season list never includes a season with no real race), `components/WhatDecidedTheRace.tsx`,
  `components/CollapsibleSection.tsx`, `components/Hero.tsx` (locks in the exact required hero
  copy and that no "generate"/"analyze a race" language is present), and a regression test for the
  manifest demonym-alias join fix.
- `cd apps/web && npm run build` -- production build succeeds; all 20 real race routes and their
  OG image routes statically generated (`/race/[year]/[event]` and
  `/race/[year]/[event]/opengraph-image`, `● (SSG)`), alongside `/`, `/archive`, `/methodology`,
  `/about`, `/sitemap.xml`, `/robots.txt`.
- `cd apps/web && npm run cf:build` -- succeeds; verified `data/race-manifest.json` and
  `data/generated/**` are both present in `.open-next/data/` (the Cloudflare bundle), so the
  Worker can read them at request time exactly like the existing `data/generated` trace.
- **Browser verification** (Playwright, desktop 1440x900 and mobile 390x844, against `next start`
  serving the real production build): homepage, `/archive`, and three real race reports (2024
  Monaco, 2018 Germany -- a genuine pace-decline race, 2021 Abu Dhabi -- a title decider) all
  rendered with zero browser console errors at both sizes. Confirmed: the hero message and CTA
  text are exact; zero "Weekend Brief" mentions anywhere in the public flow; the Featured-only
  filter returns exactly 8 cards (the manifest's real featured count, after the join fix above);
  the season filter only ever lists seasons with a real race; the archive page renders all 20
  cards; "What Decided The Race" renders on every report; Evidence & Methodology renders collapsed
  (`open` attribute absent) by default; the OG image route returns `200 image/png`; the sitemap
  returns `200` with 24 URLs (4 static pages + 20 real races); robots returns `200`. Screenshots
  reviewed directly, not just asserted programmatically -- this is how the manifest-join bug and
  the spotlight chart's unfiltered-driver bug (see above) were actually found.

## Race Library Engine: how to run it

```powershell
.\scripts\build-race-library.ps1              # generate every manifest race not already committed
.\scripts\build-race-library.ps1 -Year 2024 -Event Monaco   # one race
.\scripts\build-race-library.ps1 -Force        # regenerate every manifest race from scratch
```

Requires Python 3.11+ and Node.js 22 on `PATH`, and real network access to FastF1's data sources
for the generation step. Generates into `data/generated/raceiq/v1.1.1/<year>/<event
slug>/R.json` -- review with `git status`/`git diff`, then commit; the script never commits
anything itself.

## Real data status

**All 20 curated manifest races are real, generated, and committed** under
`data/generated/raceiq/v1.1.1/`, generated on Bryan's machine (network-unrestricted) via
`scripts\build-race-library.ps1` on 2026-08-17. 2024 Monaco Grand Prix remains the
most-scrutinized file (confirmed correct after three rounds of fixes, each caught by actually
reading the output rather than trusting the arithmetic -- see the Phase 1 entries in
`docs/DECISIONS.md` for the full history: Sargeant's unrepresentative sample, the decline-sign
bug, and the social card's unfiltered bar chart). The other 19 races generated cleanly against the
already-fixed v1.1.1 engine and were spot-checked in the browser during Phase 2 verification
(headline text, warnings, and chart rendering all internally consistent for every race checked).

## Deployment state

- **Frontend provider**: Cloudflare Workers, Worker `raceiq-web`, deployed automatically by
  `.github/workflows/deploy-cloudflare.yml` on push to `main`.
- **Underlying infrastructure URL**: `https://raceiq-web.bryan-7df.workers.dev`. This is the
  Worker's own subdomain -- it always exists and always answers regardless of custom-domain
  routing, which is exactly why `deploy-cloudflare.yml`'s first post-deploy check targets it
  directly (see docs/DECISIONS.md, 2026-08-17). Not the public-facing URL; documented here only as
  underlying infrastructure, per Phase 3's domain-reconciliation requirement.
- **Production domain**: `https://raceiq.crouchdevelopment.com`, attached in the Cloudflare
  dashboard (Worker Settings -> Domains & Routes -> Add Custom Domain) and reported
  production-verified by Bryan as of 2026-08-18. The application itself has used this domain as its
  `SITE_URL` (canonical URLs, sitemap, OG metadata, robots) since Phase 1/2 -- see
  `apps/web/app/layout.tsx`, `sitemap.ts`, `robots.ts`, and the race report page -- so no frontend
  code changed for the domain reconciliation; the P0 fix (below) and this domain attachment were
  the two things actually keeping it from serving correctly. `deploy-cloudflare.yml` now also runs
  a dedicated custom-domain post-deploy check (homepage card count, archive, a real race report's
  200 status and content, canonical/`og:url` metadata pointing at this domain, an OG image, and a
  sitemap that lists only this domain, never `workers.dev`) on every future deploy -- this is real,
  repeatable evidence from GitHub's own network, not a one-time manual claim.
- **P0 fix (runtime `fs` -> static import, `dynamicParams` fix) is merged and deployed**: PR #3
  merged 2026-08-17; the redeploy after the follow-up retry-loop fix (PR #4) passed on the first
  attempt -- Worker version `d83c7deb-2ca1-4577-b740-a533d82cf353` served 20 real race cards on the
  homepage, confirmed via GitHub's own network. See docs/DECISIONS.md for the full incident
  writeup.
- **This session still cannot directly curl or browse either URL** -- this sandbox's egress policy
  blocks both `*.workers.dev` and `crouchdevelopment.com` (confirmed again this session:
  `connect_rejected`, HTTP 403 via `$HTTPS_PROXY/__agentproxy/status`), the same class of
  restriction already documented here for FastF1's data hosts. The new custom-domain post-deploy
  check in CI is this session's best available evidence; a direct human browser check remains the
  final outstanding verification step for this phase (see "Exact next action").
- **Analysis provider**: none (precomputed artifacts committed to this repository).
- **Email**: `BREVO_API_KEY` is not configured, so `/api/subscribe` still fails safely with HTTP
  503 if called directly. This is now moot for real visitors in the default flow -- the Weekend
  Brief form is not rendered anywhere in Phase 2's public UI (see above).
- **Analytics**: Cloudflare Web Analytics is not confirmed enabled from this session (no API tool
  available to query zone-level Web Analytics state, and the dashboard itself is unreachable from
  here). `apps/web/app/layout.tsx` includes an inert, code-owned manual beacon activation path
  (renders nothing unless `NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN` is set) as a secondary option. See
  `docs/GROWTH.md` for the one-time dashboard action, what is and is not measurable, and why.

## Bryan OS registration

- Registered `raceiq` in `bdc-os/registry/apps.yaml` as an evolution of
  `bdcrouch79/f1-race-insights`.
- `bash scripts/check-control-plane.sh` was run against `bdc-os` after each update: 0 errors.

## Exact next action

1. ~~Generate and commit the curated race library.~~ Done -- all 20 races are real and committed.
2. ~~Deploy the frontend.~~ Done -- `raceiq-web` is live and auto-deploys on push to `main`.
3. ~~Rebuild the showcase experience (Phase 2).~~ Done -- see above.
4. ~~Fix the P0 zero-races production bug.~~ Done -- confirmed via automated evidence (20 real
   cards on the homepage, GitHub's own network). See `docs/DECISIONS.md` (2026-08-17).
5. ~~Attach the `raceiq.crouchdevelopment.com` custom domain.~~ Done -- reported production-verified
   by Bryan 2026-08-18. `deploy-cloudflare.yml`'s new custom-domain check (added this phase)
   provides ongoing automated confirmation on every future deploy.
6. **A human (or a network-unrestricted session) should still directly browse
   `https://raceiq.crouchdevelopment.com`** at least once and confirm: hero shows 20 races, a
   featured race, populated season/category/driver filters, and social-share links (LinkedIn, X,
   copy link) work as expected on a real race report. This sandbox's egress policy blocks
   `crouchdevelopment.com` entirely (confirmed again this session), so this is evidence only a
   human browser check or an unrestricted session can add on top of the automated CI checks above.
7. Enable Cloudflare Web Analytics for `raceiq.crouchdevelopment.com` (and `crouchdevelopment.com`
   if not already on) via the dashboard's one-click automatic setup -- see `docs/GROWTH.md` for the
   exact steps and what becomes measurable. Not done from this session (no dashboard access, no API
   tool for zone-level Web Analytics state).
8. When Bryan explicitly decides to resume the Weekend Brief: create the Brevo list, sender, and
   attributes; add `BREVO_API_KEY` as a GitHub secret; and re-render `WeekendBriefForm` in a
   follow-up change. Not started -- out of scope for this phase by explicit instruction.


## 2026-12-19 — Phase 8A Intelligence Brief review branch (not production)

Owner authorized a fictional-data preview only. Preview route `/intelligence-preview` is isolated, unlinked and noindex; three deterministic fictional references and a denied fourth case, with sample counts, evidence IDs, editorial focus, limitations, source and lab proof. No model output retained or claimed; no paid/model requests or production change. See latest `docs/DECISIONS.md` for exact lab evidence, source pin and scope. Branch implementation is not a deployed application milestone. Current production main remains the existing 20-race application until owner reviews and explicitly authorizes release. Verify CI and local Worker route, then visual review using a trusted local checkout (`cd apps/web && npm ci && npm run dev`, open `http://localhost:3000/intelligence-preview`). Do not dispatch the deployment workflow or merge until that gate. Real historical API transfer, live publication and actual model-selected artifact remain separately gated.


### 2026-12-19 — AI Lab Phase 8B: supported web baseline (maintenance candidate)

Owner authorized isolated infrastructure remediation after reviewing the fictional intelligence preview (PR #11); production release is a separate gate. This candidate is based on production main `62341a87bed0f57972d7087d48fedda23847d9bd`, not the preview branch, with no race data, UI, deployment target, Worker configuration, credentials, database, or historical provider-data changes. No model calls or additional services.

- Pin Next.js 16.5.3 / React 19.3.1 / OpenNext Cloudflare 1.21.2 / Wrangler 4.176.0; preserve webpack and standalone output explicitly. Use native Next 16 flat ESLint config; remove obsolete Next eslint option.
- Upgrade ECharts 6.1.0 + wrapper 3.1.0, Zod 4.6.7, Vitest 4.1.12, Vite 8.4.4, React plugin 5.2.0, jsdom 31.3.0, PostCSS 8.5.35 and ESLint 9.39.5. Vitest config uses explicit ESM extension. Regenerate npm lockfile; narrow build-time Terser override 5.51.4 under @node-minify/terser to patch its exact vulnerable dependency without force-downgrading adapter. Revisit override at upstream upgrade.
- Local npm advisory audit on old lock: 36 findings (6 critical, 11 high, 19 moderate); candidate audit: 0 (including dev). Advisory database snapshot 2026-12-19, not proof of absence of vulnerabilities. Clean npm ci on local Node 24; TypeScript, ESLint and 85/85 baseline tests passed before config extension rename (rerun in CI). CI Node 22 remains authoritative. Lockfile blob verified `fc37e9c90523013f403ff77822dfba9d8659a424`.
- CI and candidate deploy use lockfile-enforced npm ci and fail on high/critical npm audit findings. Workflow token contents-read, checkout credentials not persisted. Production deployment job refuses non-main refs even if manually dispatched. Existing main push deploy and real Worker smoke checks preserved; no deployment initiated. Existing GitHub cost guardrails remain untouched; CI is metered separately.

Before merge: verify candidate CI, real OpenNext build and Worker smoke; reconcile preview PR with supported baseline and retest preview. Obtain explicit production approval; main merge automatically deploys to existing Worker and custom domain. No RADAR changes. See Bryan OS control-plane maintenance for cross-project evidence and API cost ledger.


## 2026-12-19 — Phase 8C combined release candidate (not deployed)

Owner directed continuation after infrastructure remediation; this authorizes branch integration and checks, **not production merge/deploy**. [PR #11](https://github.com/bdcrouch79/f1-race-insights/pull/11) is now the single intended integration candidate: preview head `f3400c0f66009997154b321f4a11d69c893101f3` and maintenance [PR #12](https://github.com/bdcrouch79/f1-race-insights/pull/12) head `648056d6a2b7ae7eeefd2fd4370b65f6bb5cc7d9` combined with both parents preserved, append-only decision records reconciled, and Next 16-generated TypeScript JSX `react-jsx` and dev types include captured. No new application UI changes in this integration. The exact approved fictional reference JSON SHA256 `bedb2b3591e1e5db8fd874143bdd39a750fc78fd88aa561519253e6a7282070a` and verified lockfile Git blob `fc37e9c90523013f403ff77822dfba9d8659a424` are preserved. PR #12 is retained for evidence; do not merge separately once the combined candidate is accepted.

Phase 8B [CI 50565987681](https://github.com/bdcrouch79/f1-race-insights/actions/runs/50565987681) fully passed: Python 29, frontend 85, audit zero, Next 16 build, OpenNext bundle, real Workers smoke 12/12. Local combined Node 24 TypeScript, ESLint, frontend 89/89 (20 files) passed; Node 22 CI is the release authority, including expected 14 real Worker smoke assertions (12 baseline plus two preview checks). Local Worker startup previously blocked by environment network-interface enumeration, not reproduced in CI. Combined CI and build results pending at this commit; see PR #11 verification comment and checks for exact outcome. No additional paid model calls or new service; cumulative lab 102 requests / $0.02645225 estimated unchanged; ordinary CI usage metered separately. Existing budgets unchanged.

**Release gate:** after green combined CI and owner visual review (previously reviewed Phase 8A; optional fresh local review of combined branch with `cd apps/web && npm ci && npm run dev` then `http://localhost:3000/intelligence-preview`), seek explicit production authorization for this exact combined PR. Route is unlinked and noindex/nofollow, not authentication; if deployed it is reachable by anyone with the URL. Never describe it as private or live model-generated work. Do not expose any real historical model artifacts, use historical provider data with model calls, or activate per-visitor inference. Before merging confirm unchanged main, exact green head, and rollback point (current production main `62341a87bed0f57972d7087d48fedda23847d9bd`); merge only combined candidate once, then confirm deploy workflow and actual Cloudflare custom domain, real race pages and fictional route/noindex/absence from sitemap; keep rollback decision explicit. No production, credentials, registry, database, or RADAR modifications here. Production infrastructure remains Worker `raceiq-web` on `raceiq.crouchdevelopment.com`.

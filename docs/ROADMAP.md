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


## 2026-12-19 — Proposed RaceIQ content intelligence upgrade and CD showcase

Owner now requests a substantial planned upgrade centered on social content generation and featuring RaceIQ in Crouch Development, without interrupting current RADAR Intelligence build. This expands the prior deferred revival note; it does not authorize a production release, paid infrastructure, public posting, live email, or AI-generated race narratives before separate decision. Direct public browser verification today: homepage rendered 20 Grand Prix (2018–2024), 2024 Monaco featured real metrics, populated season/category/driver selectors and report links. Individual route and share tests not repeated. Actual tree contains one generated package (2021 Abu Dhabi: five Markdown formats, three PNG cards, manifest with claims and evidence references) plus launch campaign. Reuse rather than rebuild. Earlier frontend Cloudflare CI build compatibility failure must be resolved before release.

**Proposed Phase 4A — reliability/season intelligence:** inspect build error and pin/upgrade compatible Next/OpenNext pair with full Python + frontend tests and actual Workers runtime checks; verify live reports/cards/archive and analytics. Assess FastF1 availability/license for 2025–2026 before claims. Generate a bounded selection of actual 2026 race analyses; build cross-race season aggregates only with documented comparability, coverage, eligible lap and missing-data rules. Start with one driver/team comparison and one evidence-backed 2026 recap. Keep existing Python engine and versioned artifact contract; no live timing, simulations or predictions. Use original charts, avoid unlicensed race footage/photos/logos, clarify independent status.

**Proposed Phase 4B — content intelligence:** keep deterministic numbers, rankings, charts and canonical evidence IDs; use Responses API + structured output in a reviewed, cost-limited owner-only batch/workflow to transform an approved evidence packet into LinkedIn personal/data angles, X thread, Instagram/Facebook caption, 30/60-sec script and suggested original carousel. Each factual claim must reference real evidence; validate metric/value/unit, race identity, sample and qualifying language against canonical data; reject unsupported claims and store prompt/model/schema version, input hash, cost and human review state. Compare against existing deterministic output on a small set of races; publish no drafts automatically. Render charts/cards from verified numeric data, optional AI-designed background only after asset/license checks. Optional TTS narration using disclosed synthetic voice, approved script; do not imitate commentators or Bryan. Precompute approved outputs so public readers generate no API expense. Existing content manifest and share tools remain the foundation; update docs/CONTENT_ENGINE.md when actual implementation reconciles its old Phase 1 status. Start with $5/month AI Engineering Lab for controlled experiments (no credential yet); separate production credential/budget only upon authorization. No new CMS/database or social scheduler unless proven necessary. RaceIQ owns analysis-derived packages; broad brand editorial and publication state can reference them in Bryan Content Engine rather than duplicating content truth.

**Proposed Phase 4C — portfolio and distribution:** create selected public race report/season dashboard with source and methodology, a tangible before/after content pipeline case study in CD, verified gallery link and compelling visual. Links from approved social posts go to race report and CD case study where appropriate. Human-approved initial campaign and repeatable weekly off-season cadence; monitor actual referral/pageviews and approved post engagement, not invented conversion figures. Revisit Weekend Brief separately. Acceptance: 1 verified season/race story, 1 validated multi-channel package, explainable evidence and cost logs, production runtime and mobile tests, working CD portfolio link, no new unattended spending. Feature build may start only when owner selects scope and priority; no model call or publication in this planning checkpoint.

#!/usr/bin/env node
/**
 * Production regression gate: boots the ACTUAL Cloudflare Workers
 * runtime (`wrangler dev`, using workerd/Miniflare -- the same engine
 * that runs the deployed Worker) against the built `.open-next` output,
 * then fetches the real routes a visitor would and asserts real race
 * content is present.
 *
 * WHY THIS EXISTS: the 2026-08-17 production incident (zero races
 * rendered on the deployed site) passed every previous check --
 * `next build`, `next start`, and manual browser verification against
 * `next start` -- because none of those exercise the Workers runtime.
 * `next start` runs a real Node.js server with a real filesystem;
 * Cloudflare Workers do not. This script is the check that actually
 * would have caught it: it runs `cf:build`'s output inside workerd and
 * checks the response bytes, not just an HTTP status code (a broken
 * page can still return 200 with an empty body -- see
 * docs/DECISIONS.md, 2026-08-17).
 *
 * Usage:
 *   npm run cf:build && npm run verify:worker
 *
 * Requires the Cloudflare Worker bundle to already be built
 * (`.open-next/`); this script does not build it.
 */

import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_ROOT = path.resolve(__dirname, "..");
const PORT = process.env.RACEIQ_VERIFY_PORT ?? "8799";
const BASE = `http://localhost:${PORT}`;
const READY_TIMEOUT_MS = 60_000;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForServer(url, timeoutMs) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      await fetch(url);
      return true;
    } catch {
      await sleep(500);
    }
  }
  return false;
}

async function textOf(url) {
  const res = await fetch(url);
  return { status: res.status, body: await res.text() };
}

async function main() {
  console.log(`RaceIQ: starting the real Cloudflare Workers runtime (wrangler dev) on port ${PORT}...`);
  const proc = spawn("npx", ["wrangler", "dev", "--local", "--port", PORT], {
    cwd: APP_ROOT,
    stdio: ["ignore", "pipe", "pipe"],
  });

  let stderrTail = "";
  proc.stderr?.on("data", (chunk) => {
    stderrTail = (stderrTail + chunk.toString()).slice(-4000);
  });

  const checks = [];
  let exitCode = 0;

  try {
    const up = await waitForServer(`${BASE}/`, READY_TIMEOUT_MS);
    if (!up) {
      throw new Error(`Local Workers runtime did not respond within ${READY_TIMEOUT_MS}ms.\nRecent stderr:\n${stderrTail}`);
    }
    // wrangler reports the socket as open slightly before the Worker is
    // fully ready to serve; give it a brief moment.
    await sleep(1000);

    const home = await textOf(`${BASE}/`);
    const homeCardCount = (home.body.match(/View Report/g) ?? []).length;
    checks.push([
      "homepage renders real race cards",
      home.status === 200 && homeCardCount > 0,
      `status ${home.status}, found ${homeCardCount} "View Report" cards (expected status 200 and > 0)`,
    ]);
    checks.push(["homepage shows the Legendary Race Library", home.body.includes("Legendary Race Library"), "heading not found in response body"]);
    checks.push(["homepage shows a Featured Race", home.body.includes("Featured Race"), "spotlight not found in response body"]);

    const archive = await textOf(`${BASE}/archive`);
    const archiveCardCount = (archive.body.match(/View Report/g) ?? []).length;
    checks.push([
      "archive renders real race cards",
      archive.status === 200 && archiveCardCount > 0,
      `status ${archive.status}, found ${archiveCardCount} cards (expected status 200 and > 0)`,
    ]);

    const sitemapRes = await textOf(`${BASE}/sitemap.xml`);
    const urlCount = (sitemapRes.body.match(/<url>/g) ?? []).length;
    checks.push([
      "sitemap includes real race routes",
      sitemapRes.status === 200 && urlCount > 4,
      `status ${sitemapRes.status}, found ${urlCount} <url> entries (expected > 4 static routes)`,
    ]);

    // Verify every declared search destination on the actual Worker runtime.
    const canonicalOrigin = "https://raceiq.crouchdevelopment.com";
    const sitemapLocations = [...sitemapRes.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const normalizeUrl = (value) => value.replace(/\/$/, "");
    const tags = (html, tag) => [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>`, "gi"))].map((m) => m[0]);
    const attr = (tag, name) => tag.match(new RegExp(`\\b${name}="([^"]*)"`, "i"))?.[1];
    const imageChartNames = (html) => tags(html, "div").filter((tag) =>
      attr(tag, "role") === "img" && (attr(tag, "class") ?? "").includes("echarts-for-react")
    ).map((tag) => attr(tag, "aria-label"));
    const homeActions = tags(home.body, "a").filter((tag) =>
      (attr(tag, "class") ?? "").split(" ").includes("bg-riq-red-action") &&
      (attr(tag, "class") ?? "").split(" ").includes("hover:bg-riq-red-action-hover")
    );
    checks.push(["homepage primary and feature actions have accessible contrast tokens",
      homeActions.length === 2 && home.body.includes("text-riq-red-text"), `found ${homeActions.length} accessible red action links`]);
    checks.push(["homepage spotlight chart has an explicit image role and accessible name",
      imageChartNames(home.body).includes("Average race pace by driver"), "named pace chart not found"]);
    checks.push(["sitemap has unique public-origin locations",
      sitemapLocations.length === urlCount && new Set(sitemapLocations).size === urlCount &&
        sitemapLocations.every((url) => new URL(url).origin === canonicalOrigin),
      `${sitemapLocations.length} locations; expected unique canonical host`]);
    for (const url of sitemapLocations) {
      const path = new URL(url).pathname;
      const response = path === "/" ? home : path === "/archive" ? archive : await textOf(BASE + path);
      const canonicals = tags(response.body, "link").filter((tag) => attr(tag, "rel") === "canonical").map((tag) => attr(tag, "href"));
      const ogUrls = tags(response.body, "meta").filter((tag) => attr(tag, "property") === "og:url").map((tag) => attr(tag, "content"));
      const robots = tags(response.body, "meta").filter((tag) => ["robots", "googlebot"].includes(attr(tag, "name"))).map((tag) => attr(tag, "content"));
      checks.push([`sitemap URL ${path} is indexable with exact canonical and Open Graph URL`,
        response.status === 200 && canonicals.length === 1 && ogUrls.length === 1 &&
          normalizeUrl(canonicals[0] ?? "") === normalizeUrl(url) &&
          normalizeUrl(ogUrls[0] ?? "") === normalizeUrl(url) &&
          !robots.some((value) => /noindex/i.test(value ?? "")),
        `status ${response.status}; canonical=${canonicals.join(",")}; og=${ogUrls.join(",")}; robots=${robots.join(",")}`]);
    }
    const demoPath = "/race/2026/raceiq-demo-grand-prix";
    const demo = await textOf(BASE + demoPath);
    checks.push(["demo fixture stays noindex and outside sitemap",
      demo.status === 200 && /<meta[^>]+name="robots"[^>]+content="noindex/i.test(demo.body) &&
        !sitemapLocations.some((url) => new URL(url).pathname === demoPath),
      `status ${demo.status}; expected noindex and no sitemap entry`]);

    const intelligence = await textOf(`${BASE}/intelligence-preview`);
    checks.push([
      "fictional intelligence reference renders and is not indexed",
      intelligence.status === 200 && intelligence.body.includes("Fictional data") &&
        intelligence.body.includes("61.500 s") && intelligence.body.includes("Verified lab evidence") &&
        /<meta[^>]+name="robots"[^>]+content="noindex, nofollow"/i.test(intelligence.body),
      `status ${intelligence.status}; expected reference content and noindex/nofollow`,
    ]);
    checks.push([
      "intelligence preview is absent from public discovery",
      !sitemapRes.body.includes("/intelligence-preview") && !home.body.includes('href="/intelligence-preview"'),
      "unexpected preview link or sitemap entry",
    ]);

    // Spot-check real race routes pulled from the sitemap itself, rather
    // than hardcoding a slug that could drift from the manifest.
    const raceUrls = [...sitemapRes.body.matchAll(/<loc>[^<]*\/race\/(\d{4})\/([a-z0-9-]+)<\/loc>/g)].map((m) => [m[1], m[2]]);
    checks.push(["found at least one real race route in the sitemap to spot-check", raceUrls.length > 0, "no /race/<year>/<slug> URL found in sitemap.xml"]);

    for (const [year, slug] of raceUrls.slice(0, 3)) {
      const report = await textOf(`${BASE}/race/${year}/${slug}`);
      checks.push([`race report /race/${year}/${slug} responds 200 with real content`, report.status === 200 && report.body.includes("What Decided The Race"), `status ${report.status}`]);

      checks.push([`head-to-head evidence /race/${year}/${slug} renders`,
        report.status === 200 && report.body.includes("Race Intelligence · Head to Head") &&
          report.body.includes("Who had faster average pace?") && report.body.includes("Evidence source") &&
          report.body.includes("No AI-generated conclusions"),
        `status ${report.status}; expected deterministic comparison controls and limitations`]);

      const expectedCharts = ["Average race pace by driver", "Driver consistency (lap-time standard deviation)",
        "Lap-by-lap pace for the top drivers by average pace", "Opening versus closing average pace delta by driver"];
      const chartNames = imageChartNames(report.body);
      checks.push([`named chart roles /race/${year}/${slug}`,
        expectedCharts.every((label) => chartNames.includes(label)), `found ${chartNames.length} named chart roles`]);

      const ogRes = await fetch(`${BASE}/race/${year}/${slug}/opengraph-image`);
      checks.push([`OG image for /race/${year}/${slug} responds 200`, ogRes.status === 200, `status ${ogRes.status}`]);
    }
  } catch (err) {
    checks.push(["local Workers runtime started and responded", false, String(err instanceof Error ? err.message : err)]);
  } finally {
    proc.kill("SIGKILL");
  }

  console.log("");
  for (const [label, ok, detail] of checks) {
    console.log(`  ${ok ? "PASS" : "FAIL"}  ${label}${ok ? "" : ` -- ${detail}`}`);
    if (!ok) exitCode = 1;
  }
  console.log("");
  console.log(exitCode === 0 ? "verify:worker: all checks passed against the real Workers runtime." : "verify:worker: FAILED -- see above.");

  process.exit(exitCode);
}

main();

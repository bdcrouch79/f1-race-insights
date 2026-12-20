"use client";

import { useState } from "react";
import { compareDrivers, comparisonQuestions, formatComparisonValue, type ComparisonCatalog, type ComparisonQuestion } from "@/lib/raceComparison";

export function RaceComparison({ catalog }: { catalog: ComparisonCatalog }) {
  const available = (Object.keys(comparisonQuestions) as ComparisonQuestion[]).filter(q => catalog[q].length >= 2);
  // Component state is keyed by question, so choosing another metric
  // cannot carry stale driver IDs into a different evidence subset.
  const [selection, setSelection] = useState<{question: ComparisonQuestion; first: string; second: string}>(() => {
    const question = available[0] ?? "pace";
    return {question, first:catalog[question][0]?.driver ?? "", second:catalog[question][1]?.driver ?? ""};
  });
  if (!available.length) return null;
  const {question,first,second} = selection;
  const info = comparisonQuestions[question];
  const rows = catalog[question];
  const result = compareDrivers(catalog, question, first, second);
  const selectClass = "mt-2 w-full rounded-md border riq-divider bg-riq-black px-3 py-3 text-sm text-riq-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-riq-cyan";
  return (
    <section aria-labelledby="riq-comparison" className="riq-panel flex flex-col gap-5 p-5 sm:p-7">
      <div>
        <h2 id="riq-comparison" className="font-display text-3xl tracking-wide text-riq-white">Race Intelligence · Head to Head</h2>
        <p className="mt-2 max-w-3xl text-sm text-riq-gray">Ask a question about two drivers and see the answer from RaceIQ&apos;s recorded race metrics. No AI-generated conclusions.</p>
      </div>
      <div role="group" aria-label="Comparison question" className="grid gap-2 sm:grid-cols-3">
        {available.map(q => <button key={q} type="button" aria-pressed={q === question}
          onClick={() => setSelection({question:q, first:catalog[q][0]?.driver ?? "",second:catalog[q][1]?.driver ?? ""})}
          className={`rounded-md border p-3 text-left text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-riq-cyan ${q === question ? "border-riq-cyan bg-riq-black text-riq-cyan" : "riq-divider text-riq-white"}`}>
          {comparisonQuestions[q].question}
        </button>)}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold text-riq-white">Driver one
          <select className={selectClass} value={first} onChange={e => setSelection({...selection,first:e.target.value})}>
            {rows.map(r => <option key={r.driver} value={r.driver} disabled={r.driver === second}>{r.label}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold text-riq-white">Driver two
          <select className={selectClass} value={second} onChange={e => setSelection({...selection,second:e.target.value})}>
            {rows.map(r => <option key={r.driver} value={r.driver} disabled={r.driver === first}>{r.label}</option>)}
          </select>
        </label>
      </div>
      <div aria-live="polite" aria-atomic="true">
        {result.status === "unavailable" ? <p role="status" className="text-riq-gray">Not enough distinct driver evidence for this comparison.</p> : <>
          <div className="grid gap-3 sm:grid-cols-2">
            {result.rows.map(r => <div key={r.driver} className="rounded-md border riq-divider bg-riq-black/60 p-4">
              <p className="text-sm text-riq-gray">{r.label}</p>
              <p className="mt-2 font-display text-4xl tabular-nums text-riq-white">{formatComparisonValue(r.valueMs,question === "closing")} <span className="text-base text-riq-gray">{info.unit}</span></p>
              <p className="mt-1 text-xs text-riq-gray">{info.label} · {question === "closing" ? `${r.sampleSize} quick laps per window; ${r.totalQuickLaps} total` : `${r.sampleSize} quick laps`}</p>
            </div>)}
          </div>
          <div className="mt-3 rounded-md border border-riq-cyan/40 p-4">
            <p className="font-semibold text-riq-cyan">{result.lowerDriver === null ? "Equal at displayed precision" : `${result.rows.find(r=>r.driver===result.lowerDriver)?.label} · ${formatComparisonValue(result.differenceMs)} ${info.unit} ${question === "pace" ? "faster on average" : question === "consistency" ? "less variation" : "lower closing-versus-opening change"}`}</p>
            {result.shortSample && <p className="mt-2 text-sm text-riq-orange">Short sample: one driver has fewer than half the largest recorded quick-lap sample. Treat the difference cautiously.</p>}
            {result.unequalSamples && <p className="mt-2 text-sm text-riq-gray">Sample sizes differ. These are not like-for-like matched laps.</p>}
          </div>
        </>}
      </div>
      <details className="rounded-md border riq-divider p-4 text-sm text-riq-gray">
        <summary className="cursor-pointer font-semibold text-riq-white">Evidence source &amp; limitations</summary>
        <p className="mt-3">{info.context}</p>
        <p className="mt-2 break-words">Source: committed race analysis, <code>{info.source}</code>, driver ID and sample count. Differences are display arithmetic on the published values rounded to milliseconds; no new race metric is computed.</p>
      </details>
    </section>
  );
}

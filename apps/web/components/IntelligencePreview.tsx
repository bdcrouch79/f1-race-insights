"use client";

import { useState } from "react";

import { formatPreviewValue, type PreviewCase, type PreviewFact } from "@/lib/intelligencePreview";

const LABELS = {
  pace: { title: "Average quick-lap pace", context: "Lower average lap time is faster." },
  consistency: { title: "Lap-time consistency", context: "Lower standard deviation means less variation." },
  closing: { title: "Opening-to-closing pace", context: "Negative change means a faster closing window. Not a tire model." },
};

const CASE_LABELS = {
  B01: "Aurora · Overview",
  B02: "Aurora · Driver comparison",
  B03: "Zenith · Overview",
  B04: "Zenith · Driver comparison (blocked)",
};

function EvidenceCard({ fact, focus }: { fact: PreviewFact; focus: boolean }) {
  const label = LABELS[fact.metric];
  return (
    <article className={`riq-panel flex flex-col p-5 ${focus ? "border-riq-cyan/50" : ""}`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-riq-gray">
          {fact.kind === "headline" ? "Eligible headline" : "Driver comparison"}
        </span>
        {focus && <span className="text-xs font-semibold text-riq-cyan">Editorial focus</span>}
      </div>
      <h3 className="font-display text-xl text-riq-white">{label.title}</h3>
      <dl className="mt-4 space-y-3">
        {fact.rows.map(r => (
          <div key={r.driver} className="rounded-md bg-riq-black/60 p-3">
            <dt className="text-sm font-semibold text-riq-gray">Driver {r.driver}</dt>
            <dd className="mt-1 font-display text-3xl tabular-nums text-riq-white">
              {formatPreviewValue(fact.metric, r.value_ms)}
            </dd>
            <dd className="mt-1 text-xs text-riq-gray">{r.sample} fictional quick laps{r.window ? ` · first/last ${r.window}` : ""}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm text-riq-gray">{label.context}</p>
      <details className="mt-auto pt-4 text-xs">
        <summary className="cursor-pointer font-medium text-riq-cyan">Evidence references</summary>
        <ul className="mt-2 space-y-1 break-all text-riq-gray">
          {fact.rows.map(r => <li key={r.evidence_id}>{r.evidence_id}</li>)}
        </ul>
      </details>
    </article>
  );
}

export function IntelligencePreview({ cases }: { cases: PreviewCase[] }) {
  const [selected, setSelected] = useState("B01");
  const current = cases.find(c => c.case === selected);
  return (
    <>
      <section className="riq-panel mt-8 p-5 sm:p-6" aria-label="Fictional brief selection">
        <label htmlFor="preview-case" className="block text-sm font-semibold text-riq-white">Choose a fictional briefing</label>
        <select id="preview-case" value={selected} onChange={e => setSelected(e.target.value)}
          className="mt-2 w-full max-w-md rounded-md border riq-divider bg-riq-black px-3 py-3 text-sm text-riq-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-riq-cyan">
          {cases.map(c => <option key={c.case} value={c.case}>{CASE_LABELS[c.case]}</option>)}
        </select>
        <p className="mt-2 text-xs text-riq-gray">Switch examples to see how editorial focus and approval affect the same evidence contract.</p>
      </section>
      <section className="mt-8" aria-live="polite" aria-label="Brief result">
        {!current || current.status === "denied" ? (
          <div className="riq-panel border-riq-red/50 p-6">
            <h2 className="font-display text-2xl text-riq-white">Preview withheld</h2>
            <p className="mt-2 text-riq-gray">Host approval was not supplied in this fictional scenario. No candidate, facts or narrative are released.</p>
            <p className="mt-3 text-sm font-semibold text-riq-red">Approval required · no publication</p>
          </div>
        ) : (
          <>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <h2 className="font-display text-2xl text-riq-white">Evidence brief</h2>
              <span className="text-sm text-riq-gray">Scripted reference · not published</span>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {current.candidate.facts.map(fact => <EvidenceCard key={fact.id} fact={fact} focus={fact.metric === current.focus} />)}
            </div>
            <details className="riq-panel mt-5 p-5">
              <summary className="cursor-pointer font-semibold text-riq-cyan">Limitations and provenance</summary>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-riq-gray">
                <li>All numbers and drivers are invented for this demonstration, not measurements from real races.</li>
                {current.candidate.limitations.map(l => <li key={l}>{l}</li>)}
              </ul>
              <p className="mt-4 break-all text-xs text-riq-gray">Reference key: {current.candidate.candidate_key}</p>
              <p className="mt-1 text-xs text-riq-gray">Policy: {current.candidate.policy_version} · Source: {current.candidate.provenance.source}</p>
            </details>
          </>
        )}
      </section>
    </>
  );
}

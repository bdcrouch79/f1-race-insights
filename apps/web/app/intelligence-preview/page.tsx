import type { Metadata } from "next";

import { IntelligencePreview } from "@/components/IntelligencePreview";
import { loadIntelligencePreview } from "@/lib/intelligencePreview";

export const metadata: Metadata = {
  title: "Intelligence Brief Preview",
  description: "Fictional, unpublished engineering preview of a constrained editorial intelligence brief.",
  robots: { index: false, follow: false },
  openGraph: { title: "RaceIQ Intelligence Brief — Fictional Preview", description: "Unpublished scripted reference. Not actual race data." },
};

export default function IntelligencePreviewPage() {
  const cases = loadIntelligencePreview();
  return (
    <div className="riq-container py-10 sm:py-14">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-riq-cyan">Crouch Development · AI Engineering Lab</p>
        <h1 className="mt-3 font-display text-4xl tracking-wide text-riq-white sm:text-5xl">Intelligence Brief</h1>
        <p className="mt-4 text-lg text-riq-gray">Prioritize racing insights without giving a model authority over the underlying facts or publication.</p>
      </div>
      <aside className="mt-6 rounded-md border border-riq-cyan/40 bg-riq-panel p-4 text-sm text-riq-white" aria-label="Sample data notice">
        <strong>Fictional data · unpublished engineering preview.</strong>{" "}
        These examples are deterministic, scripted references, not AI-generated reports or real race analyses. No API calls are made when you view or switch examples.
      </aside>
      {cases ? <IntelligencePreview cases={cases} /> : <p role="alert" className="riq-panel mt-8 p-5">Reference validation failed. No brief is available.</p>}
      <section className="riq-panel mt-8 p-5 sm:p-6" aria-labelledby="proof-heading">
        <h2 id="proof-heading" className="font-display text-2xl text-riq-white">Verified lab evidence</h2>
        <p className="mt-2 text-sm text-riq-gray">A separate live test used fictional data to validate the model’s editorial selection. It did not retain individual selections; the examples above are independently reproduced, not that model output.</p>
        <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            ["Live scenarios", "4/4"],
            ["Validation checks", "20/20"],
            ["API requests", "4"],
            ["Estimated API cost", "$0.00078675"],
          ].map(([label, value]) => (
            <div key={label} className="min-w-0 rounded-md bg-riq-black/60 p-3">
              <dt className="text-xs text-riq-gray">{label}</dt>
              <dd className="mt-1 break-all font-display text-xl tabular-nums text-riq-cyan">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs text-riq-gray">December 19, 2026 · gpt-6-luna · API estimate only. The checks are derived from the successful aggregate run and runner contract.</p>
        <a href="https://github.com/bdcrouch79/bdc-os/actions/runs/50561735972" className="mt-3 inline-block text-sm font-semibold text-riq-cyan underline underline-offset-4">View lab run evidence</a>
      </section>
    </div>
  );
}

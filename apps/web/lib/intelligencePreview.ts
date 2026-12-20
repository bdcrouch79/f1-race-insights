import { z } from "zod";
import fixture from "./intelligence-preview.json";

// This contract is exclusively for the independently authored Phase 7C fictional
// reference. It is not RaceAnalysis and never enters the real race library.
const event = z.enum(["fictional-aurora", "fictional-zenith"]);
const audience = z.enum(["overview", "driver_comparison"]);
const metric = z.enum(["pace", "consistency", "closing"]);
const row = z.object({
  driver: z.enum(["AAA", "BBB"]),
  evidence_id: z.string(),
  sample: z.literal(20),
  value_ms: z.number().int().min(-10000).max(200000),
  window: z.literal(5).optional(),
}).strict();
const fact = z.object({
  id: z.string(),
  kind: z.enum(["headline", "pair"]),
  max_sample: z.literal(20),
  metric,
  rows: z.array(row).min(1).max(2),
}).strict();
const candidate = z.object({
  schema_version: z.literal(1),
  policy_version: z.literal("raceiq-brief-v1"),
  generation_mode: z.literal("offline_scripted_selection"),
  model_used: z.literal(false),
  publication_status: z.literal("not_approved_for_publication"),
  candidate_key: z.string().regex(/^[a-f0-9]{64}$/),
  provenance: z.object({ source: z.literal("independently-authored-fictional-v1"), event }).strict(),
  event_label: z.string(),
  selection: z.object({ audience, event, selected_fact_ids: z.array(z.string()).length(3) }).strict(),
  facts: z.array(fact).length(3),
  sections: z.array(z.object({ fact_id: z.string(), text: z.string() }).strict()).length(3),
  limitations: z.array(z.string()).length(4),
}).strict();
const base = { case: z.enum(["B01", "B02", "B03", "B04"]), event, audience, focus: metric };
const preview = z.discriminatedUnion("status", [
  z.object({ ...base, status: z.literal("previewed"), reason: z.literal("none"), candidate }).strict(),
  z.object({ ...base, status: z.literal("denied"), reason: z.literal("approval_required"), candidate: z.null() }).strict(),
]);
const bundle = z.object({
  source: z.literal("independently-authored-fictional-v1"),
  mode: z.literal("offline_scripted_selection"),
  model_used: z.literal(false),
  cases: z.array(preview).length(4),
}).strict();

export type PreviewCase = z.infer<typeof preview>;
export type PreviewFact = z.infer<typeof fact>;

const EXPECTED = [
  ["B01", "fictional-aurora", "overview", "pace", "previewed"],
  ["B02", "fictional-aurora", "driver_comparison", "consistency", "previewed"],
  ["B03", "fictional-zenith", "overview", "closing", "previewed"],
  ["B04", "fictional-zenith", "driver_comparison", "pace", "denied"],
];

export function parseIntelligencePreview(input: unknown): PreviewCase[] | null {
  const parsed = bundle.safeParse(input);
  if (!parsed.success) return null;
  for (const [index, c] of parsed.data.cases.entries()) {
    if ([c.case, c.event, c.audience, c.focus, c.status].some((v, i) => v !== EXPECTED[index]?.[i])) return null;
    if (c.status === "denied") continue;
    const p = c.candidate;
    if (p.provenance.event !== c.event || p.selection.event !== c.event ||
        p.selection.audience !== c.audience || p.event_label !== `FICTIONAL ${c.event}` ||
        p.facts[0]?.metric !== c.focus || new Set(p.facts.map(f => f.metric)).size !== 3 ||
        p.facts.filter(f => f.kind === (c.audience === "overview" ? "headline" : "pair")).length < 2) return null;
    for (const [i, f] of p.facts.entries()) {
      if (f.id !== `${c.event}-${f.metric}-${f.kind}` || p.selection.selected_fact_ids[i] !== f.id ||
          p.sections[i]?.fact_id !== f.id || f.rows.length !== (f.kind === "pair" ? 2 : 1) ||
          new Set(f.rows.map(r => r.driver)).size !== f.rows.length) return null;
      for (const r of f.rows) {
        if (r.evidence_id !== `${c.event}-${f.metric}-${r.driver}` ||
            (f.metric === "closing" ? r.window !== 5 : r.window !== undefined || r.value_ms < 0) ||
            (f.metric === "pace" && r.value_ms === 0)) return null;
      }
    }
  }
  return parsed.data.cases;
}

// Bundled source only: no route parameter, network, credentials or raw telemetry.
export function loadIntelligencePreview() {
  return parseIntelligencePreview(fixture);
}

export function formatPreviewValue(metric: PreviewFact["metric"], ms: number) {
  const sign = metric === "closing" && ms > 0 ? "+" : "";
  return `${sign}${(ms / 1000).toFixed(3)} s`;
}

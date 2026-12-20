import { MIN_HEADLINE_SAMPLE_RATIO } from "@/lib/headlineEligibility";
import type { RaceAnalysis } from "@/lib/schema";

export const comparisonQuestions = {
  pace: { question: "Who had faster average pace?", label: "Average quick-lap pace", unit: "s/lap", source: "paceRanking.averageLapTimeSeconds", context: "Lower is faster. Averages cover each driver's own quick laps, not matched laps or race finishing order." },
  consistency: { question: "Who was more consistent?", label: "Lap-time standard deviation", unit: "s", source: "consistency.stdDevSeconds", context: "Lower variation is more consistent. This is not a measure of finishing position or absolute speed." },
  closing: { question: "Who had the lower closing pace change?", label: "Opening-to-closing change", unit: "s/lap", source: "degradation.deltaSeconds", context: "Negative means faster closing quick laps; positive means slower. Only drivers with computed opening/closing windows are offered. This is not a tire, stint, pit-strategy or causal model." },
} as const;

export type ComparisonQuestion = keyof typeof comparisonQuestions;
export type ComparisonRow = {
  driver: string;
  label: string;
  valueMs: number;
  sampleSize: number;
  totalQuickLaps: number;
};
export type ComparisonCatalog = Record<ComparisonQuestion, ComparisonRow[]>;
export type ComparisonAnswer =
  | { status: "unavailable" }
  | { status: "answered"; rows: [ComparisonRow, ComparisonRow]; differenceMs: number; lowerDriver: string | null; shortSample: boolean; unequalSamples: boolean };

const validSample = (n: number) => Number.isSafeInteger(n) && n > 0;

// Project only existing computed scalar evidence. No lap sequences, raw
// telemetry, model inference, user-controlled data source or network calls.
export function buildComparisonCatalog(analysis: RaceAnalysis): ComparisonCatalog {
  const empty: ComparisonCatalog = { pace: [], consistency: [], closing: [] };
  if (!analysis.availability.lapTiming || analysis.dataSource === "demo-fixture" || analysis.event.session !== "R") return empty;
  const drivers = new Map(analysis.drivers.map(d => [d.code, d.fullName || d.code]));
  function project(rows: { driver: string; value: number; sampleSize: number; totalQuickLaps: number }[], question: ComparisonQuestion): ComparisonRow[] {
    const counts = new Map<string, number>();
    for (const row of rows) counts.set(row.driver, (counts.get(row.driver) ?? 0) + 1);
    return rows.flatMap(row => {
      const label = drivers.get(row.driver);
      const valueMs = Math.round(row.value * 1000);
      if (!label || counts.get(row.driver) !== 1 || !Number.isSafeInteger(valueMs) ||
          !validSample(row.sampleSize) || !validSample(row.totalQuickLaps) ||
          row.sampleSize > row.totalQuickLaps ||
          (question === "pace" && valueMs <= 0) ||
          (question === "consistency" && (valueMs < 0 || row.sampleSize < 2)) ||
          (question === "closing" && (row.sampleSize > 5 || row.sampleSize * 2 > row.totalQuickLaps))) return [];
      return [{ driver: row.driver, label: label === row.driver ? label : `${label} (${row.driver})`,
        valueMs, sampleSize: row.sampleSize, totalQuickLaps: row.totalQuickLaps }];
    }).sort((a,b) => a.valueMs - b.valueMs || a.driver.localeCompare(b.driver));
  }
  return {
    pace: project(analysis.paceRanking.map(r => ({driver:r.driver, value:r.averageLapTimeSeconds, sampleSize:r.sampleSize, totalQuickLaps:r.sampleSize})), "pace"),
    consistency: project(analysis.consistency.map(r => ({driver:r.driver, value:r.stdDevSeconds, sampleSize:r.sampleSize, totalQuickLaps:r.sampleSize})), "consistency"),
    closing: project(analysis.degradation.filter(r => r.heuristic === true).map(r => ({driver:r.driver, value:r.deltaSeconds, sampleSize:r.sampleSize, totalQuickLaps:r.totalQuickLaps})), "closing"),
  };
}

// Fixed question identifiers + exact driver allowlist; reject missing or
// identical selections rather than invent evidence or a comparison.
export function compareDrivers(catalog: ComparisonCatalog, question: string, first: string, second: string): ComparisonAnswer {
  if (!Object.hasOwn(comparisonQuestions, question) || first === second) return { status: "unavailable" };
  const rows = catalog[question as ComparisonQuestion];
  const a = rows.find(r => r.driver === first), b = rows.find(r => r.driver === second);
  if (!a || !b) return { status: "unavailable" };
  const max = Math.max(...catalog.pace.map(r => r.totalQuickLaps), ...rows.map(r => r.totalQuickLaps));
  const differenceMs = Math.abs(a.valueMs - b.valueMs);
  if (!Number.isSafeInteger(differenceMs)) return { status: "unavailable" };
  return {
    status: "answered", rows: [a,b], differenceMs,
    lowerDriver: a.valueMs === b.valueMs ? null : a.valueMs < b.valueMs ? a.driver : b.driver,
    shortSample: Math.min(a.totalQuickLaps,b.totalQuickLaps) < max * MIN_HEADLINE_SAMPLE_RATIO,
    unequalSamples: a.sampleSize !== b.sampleSize || a.totalQuickLaps !== b.totalQuickLaps,
  };
}

export function formatComparisonValue(valueMs: number, signed = false): string {
  return `${signed && valueMs > 0 ? "+" : ""}${(valueMs / 1000).toFixed(3)}`;
}

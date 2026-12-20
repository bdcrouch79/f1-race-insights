import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import IntelligencePreviewPage, { metadata } from "@/app/intelligence-preview/page";
import fixture from "@/lib/intelligence-preview.json";
import { formatPreviewValue, loadIntelligencePreview, parseIntelligencePreview } from "@/lib/intelligencePreview";

afterEach(cleanup);

describe("fictional intelligence preview", () => {
  it("pins the exact exported lab fixture", () => {
    const hash = createHash("sha256").update(readFileSync(resolve(process.cwd(), "lib/intelligence-preview.json"))).digest("hex");
    expect(hash).toBe("bedb2b3591e1e5db8fd874143bdd39a750fc78fd88aa561519253e6a7282070a");
    expect(loadIntelligencePreview()?.map(c => c.status)).toEqual(["previewed", "previewed", "previewed", "denied"]);
  });
  it("rejects modified scope, flags, order and approval", () => {
    for (const mutate of [
      (x: typeof fixture) => { x.cases[0]!.event = "historical"; },
      (x: typeof fixture) => { x.model_used = true; },
      (x: typeof fixture) => { x.cases[0]!.candidate!.facts.reverse(); },
      (x: typeof fixture) => { x.cases[3]!.candidate = x.cases[0]!.candidate; },
      (x: typeof fixture) => { x.cases[0]!.candidate!.facts[0]!.rows[0]!.evidence_id = "foreign"; },
    ]) {
      const copy = JSON.parse(JSON.stringify(fixture)) as typeof fixture;
      mutate(copy);
      expect(parseIntelligencePreview(copy)).toBeNull();
    }
  });
  it("preserves numeric units and signed closing comparison", () => {
    expect(formatPreviewValue("pace", 61500)).toBe("61.500 s");
    expect(formatPreviewValue("closing", -1800)).toBe("-1.800 s");
    expect(formatPreviewValue("closing", 400)).toBe("+0.400 s");
  });
  it("renders the noindex scripted reference, changes examples, and withholds a denied brief", () => {
    expect(metadata.robots).toEqual({ index: false, follow: false });
    render(<IntelligencePreviewPage />);
    expect(screen.getByText(/Fictional data · unpublished engineering preview/)).toBeTruthy();
    expect(screen.getByText("61.500 s")).toBeTruthy();
    expect(screen.getByText("20/20")).toBeTruthy();
    const select = screen.getByLabelText("Choose a fictional briefing");
    fireEvent.change(select, { target: { value: "B02" } });
    expect(screen.getByText("62.200 s")).toBeTruthy();
    expect(screen.getAllByText("Editorial focus")).toHaveLength(1);
    fireEvent.change(select, { target: { value: "B03" } });
    expect(screen.getByText("-1.800 s")).toBeTruthy();
    fireEvent.change(select, { target: { value: "B04" } });
    expect(screen.getByText("Preview withheld")).toBeTruthy();
    expect(screen.queryByText("Evidence brief")).toBeNull();
    expect(screen.queryByText("-1.800 s")).toBeNull();
    expect(screen.getByText("Verified lab evidence")).toBeTruthy();
  });
});

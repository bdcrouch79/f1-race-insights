import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PaceChart } from "@/components/charts/PaceChart";
import { ConsistencyChart } from "@/components/charts/ConsistencyChart";
import { LapEvolutionChart } from "@/components/charts/LapEvolutionChart";
import { DegradationChart } from "@/components/charts/DegradationChart";
import { buildDriverInfo } from "@/lib/driverInfo";
import config from "../tailwind.config";

const drivers = buildDriverInfo([{ code: "AAA", fullName: "Synthetic Driver", team: null }]);
const charts = [
  { label: "Average race pace by driver", element: <PaceChart drivers={drivers} pace={[{ driver: "AAA", rank: 1, averageLapTimeSeconds: 61, gapToFastestSeconds: 0, sampleSize: 20 }]} /> },
  { label: "Driver consistency (lap-time standard deviation)", element: <ConsistencyChart drivers={drivers} consistency={[{ driver: "AAA", rank: 1, stdDevSeconds: 0.2, sampleSize: 20 }]} /> },
  { label: "Lap-by-lap pace for the top drivers by average pace", element: <LapEvolutionChart drivers={drivers} lapTrends={[{ driver: "AAA", sampleSize: 1, laps: [{ lapNumber: 1, lapTimeSeconds: 61 }] }]} /> },
  { label: "Opening versus closing average pace delta by driver", element: <DegradationChart drivers={drivers} degradation={[{ driver: "AAA", openingAverageSeconds: 61.5, closingAverageSeconds: 61, deltaSeconds: -0.5, sampleSize: 5, totalQuickLaps: 20, heuristic: true }]} /> },
];

function luminance(hex: string) {
  const channel = (index: number) => {
    const srgb = Number.parseInt(hex.slice(index, index + 2), 16) / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  };
  return channel(1) * 0.2126 + channel(3) * 0.7152 + channel(5) * 0.0722;
}
function contrast(a: string, b: string) {
  const first = luminance(a);
  const second = luminance(b);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

describe("chart and action accessibility", () => {
  it.each(charts)("server renders the actual chart element with an image role and name: $label", ({ element, label }) => {
    // Real echarts-for-react SSR markup, no mocked role forwarding or canvas initialization.
    const container = document.createElement("div");
    container.innerHTML = renderToStaticMarkup(element);
    const chart = container.querySelector(".echarts-for-react");
    expect(chart?.getAttribute("role")).toBe("img");
    expect(chart?.getAttribute("aria-label")).toBe(label);
  });

  it("keeps normal and hover action text and featured badge at WCAG AA contrast", () => {
    const colors = config.theme?.extend?.colors as Record<string, string>;
    const color = (name: string) => {
      const value = colors[name];
      if (!value || !/^#[0-9A-Fa-f]{6}$/.test(value)) throw new Error(`Missing or invalid color token: ${name}`);
      return value;
    };
    expect(contrast(color("riq-white"), color("riq-red-action"))).toBeGreaterThanOrEqual(4.5);
    expect(contrast(color("riq-white"), color("riq-red-action-hover"))).toBeGreaterThanOrEqual(4.5);
    expect(contrast(color("riq-red-text"), color("riq-panel"))).toBeGreaterThanOrEqual(4.5);
  });
});

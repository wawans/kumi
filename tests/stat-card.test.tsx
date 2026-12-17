import * as React from "react";
import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import {
  StatCard,
  StatCardDelta,
  StatCardDescription,
  StatCardFooter,
  StatCardHeader,
  StatCardLabel,
  StatCardSparkline,
  StatCardValue,
} from "@/components/ui/stat-card";

function assertValidSvgPaths(container: HTMLElement) {
  const paths = container.querySelectorAll("svg path");
  for (const path of paths) {
    const d = path.getAttribute("d") ?? "";
    expect(d.length).toBeGreaterThan(0);
    expect(d).not.toMatch(/NaN|Infinity/i);
  }
  return paths;
}

describe("StatCard", () => {
  it("renders cleanly during SSR with renderToString", () => {
    const html = renderToString(
      <StatCard variant="secondary" density="compact">
        <StatCardHeader>
          <StatCardLabel>Requests / s</StatCardLabel>
          <StatCardDelta trend="up">+12.4%</StatCardDelta>
        </StatCardHeader>
        <StatCardValue>14,280</StatCardValue>
        <StatCardDescription>Across 3 edge regions</StatCardDescription>
        <StatCardSparkline
          data={[10, 14, 12, 18, 22]}
          tone="primary"
          ariaLabel="Requests per second trend"
        />
        <StatCardFooter>
          <span>24h window</span>
          <span>99.98% ok</span>
        </StatCardFooter>
      </StatCard>,
    );

    expect(html).toContain('data-slot="stat-card"');
    expect(html).toContain('data-variant="secondary"');
    expect(html).toContain('data-density="compact"');
    expect(html).toContain('data-slot="stat-card-header"');
    expect(html).toContain('data-slot="stat-card-label"');
    expect(html).toContain('data-slot="stat-card-value"');
    expect(html).toContain('data-slot="stat-card-delta"');
    expect(html).toContain('data-slot="stat-card-description"');
    expect(html).toContain('data-slot="stat-card-sparkline"');
    expect(html).toContain('data-slot="stat-card-footer"');
    expect(html).toContain("14,280");
    expect(html).not.toMatch(/NaN|Infinity/);
  });

  it("maps StatCardDelta default tones and supports inverse trend/tone overrides", () => {
    const { container } = render(
      <div>
        <StatCardDelta trend="up">+12.4%</StatCardDelta>
        <StatCardDelta trend="down">-3.2%</StatCardDelta>
        <StatCardDelta trend="neutral">0.0%</StatCardDelta>
        <StatCardDelta trend="down" tone="positive">
          -18.2%
        </StatCardDelta>
        <StatCardDelta trend="up" tone="negative">
          +0.04%
        </StatCardDelta>
        <StatCardDelta trend="up" showIcon={false}>
          No icon
        </StatCardDelta>
      </div>,
    );

    const deltas = container.querySelectorAll('[data-slot="stat-card-delta"]');
    expect(deltas).toHaveLength(6);

    // Default mappings
    expect(deltas[0]).toHaveAttribute("data-trend", "up");
    expect(deltas[0]).toHaveAttribute("data-tone", "positive");
    expect(deltas[0]).toHaveClass("bg-success-tint", "text-success-tint-foreground");
    expect(deltas[0].querySelector("svg")).toHaveAttribute("aria-hidden", "true");

    expect(deltas[1]).toHaveAttribute("data-trend", "down");
    expect(deltas[1]).toHaveAttribute("data-tone", "negative");
    expect(deltas[1]).toHaveClass(
      "bg-destructive-tint",
      "text-destructive-tint-foreground",
    );
    expect(deltas[1].querySelector("svg")).toHaveAttribute("aria-hidden", "true");

    expect(deltas[2]).toHaveAttribute("data-trend", "neutral");
    expect(deltas[2]).toHaveAttribute("data-tone", "neutral");
    expect(deltas[2]).toHaveClass("bg-muted", "text-muted-foreground");
    expect(deltas[2].querySelector("svg")).toHaveAttribute("aria-hidden", "true");

    // Inverse metric overrides (e.g., p99 latency down is positive, error rate up is negative)
    expect(deltas[3]).toHaveAttribute("data-trend", "down");
    expect(deltas[3]).toHaveAttribute("data-tone", "positive");
    expect(deltas[3]).toHaveClass("bg-success-tint", "text-success-tint-foreground");

    expect(deltas[4]).toHaveAttribute("data-trend", "up");
    expect(deltas[4]).toHaveAttribute("data-tone", "negative");
    expect(deltas[4]).toHaveClass(
      "bg-destructive-tint",
      "text-destructive-tint-foreground",
    );

    // Optional hidden icon
    expect(deltas[5].querySelector("svg")).toBeNull();
  });

  it("renders StatCardSparkline for normal data and handles empty, single-point, flat, and non-finite edge cases without NaN", () => {
    // Normal data with area
    const { container, rerender } = render(
      <StatCardSparkline
        data={[12, 18, 15, 24, 21, 30]}
        tone="success"
        height={36}
        ariaLabel="Throughput over 6 intervals"
      />,
    );

    let svg = screen.getByRole("img", { name: "Throughput over 6 intervals" });
    expect(svg).toHaveAttribute("data-slot", "stat-card-sparkline");
    expect(svg).toHaveAttribute("data-tone", "success");
    expect(svg).not.toHaveAttribute("aria-hidden");
    expect(svg).toHaveStyle({ height: "36px" });

    let paths = assertValidSvgPaths(container);
    expect(paths).toHaveLength(2);
    expect(
      container.querySelector('[data-slot="stat-card-sparkline-area"]'),
    ).toHaveClass("fill-success/15");
    expect(
      container.querySelector('[data-slot="stat-card-sparkline-line"]'),
    ).toHaveClass("stroke-success");

    // showArea={false} and decorative (no ariaLabel)
    rerender(
      <StatCardSparkline data={[10, 20, 30]} tone="warning" showArea={false} />,
    );
    svg = container.querySelector('[data-slot="stat-card-sparkline"]')!;
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).not.toHaveAttribute("role");
    paths = assertValidSvgPaths(container);
    expect(paths).toHaveLength(1);
    expect(paths[0]).toHaveClass("stroke-warning");

    // Empty array []
    rerender(<StatCardSparkline data={[]} tone="muted" />);
    svg = container.querySelector('[data-slot="stat-card-sparkline"]')!;
    expect(svg).toHaveAttribute("data-empty", "true");
    expect(svg.querySelectorAll("path")).toHaveLength(0);
    expect(svg.outerHTML).not.toMatch(/NaN|Infinity/);

    // Single point [42]
    rerender(<StatCardSparkline data={[42]} tone="info" />);
    svg = container.querySelector('[data-slot="stat-card-sparkline"]')!;
    expect(svg).not.toHaveAttribute("data-empty");
    paths = assertValidSvgPaths(container);
    expect(paths).toHaveLength(2);

    // Flat constant array [5, 5, 5]
    rerender(<StatCardSparkline data={[5, 5, 5]} tone="destructive" />);
    paths = assertValidSvgPaths(container);
    expect(paths).toHaveLength(2);

    // Mixed non-finite values
    rerender(
      <StatCardSparkline
        data={[Number.NaN, Number.POSITIVE_INFINITY, 10, 10, Number.NEGATIVE_INFINITY]}
        tone="primary"
      />,
    );
    paths = assertValidSvgPaths(container);
    expect(paths).toHaveLength(2);
  });

  it("passes axe accessibility checks across variants, densities, and sparkline modes", async () => {
    const { container } = render(
      <main>
        <div className="grid grid-cols-2 gap-3">
          <StatCard variant="base">
            <StatCardHeader>
              <StatCardLabel>Requests / s</StatCardLabel>
              <StatCardDelta trend="up">+12.4%</StatCardDelta>
            </StatCardHeader>
            <StatCardValue>14,280</StatCardValue>
            <StatCardDescription>Edge gateway throughput</StatCardDescription>
            <StatCardSparkline
              data={[9800, 11200, 12800, 14280]}
              tone="primary"
              ariaLabel="Requests per second rising"
            />
            <StatCardFooter>
              <span>24h window</span>
              <span>99.98% ok</span>
            </StatCardFooter>
          </StatCard>

          <StatCard variant="recessed" density="compact">
            <StatCardHeader>
              <StatCardLabel>p99 Latency</StatCardLabel>
              <StatCardDelta trend="down" tone="positive">
                -18.2%
              </StatCardDelta>
            </StatCardHeader>
            <StatCardValue>42 ms</StatCardValue>
            <StatCardSparkline data={[64, 54, 48, 42]} tone="success" />
            <StatCardFooter>
              <span>SLO target &lt; 80 ms</span>
              <span>p50 11 ms</span>
            </StatCardFooter>
          </StatCard>
        </div>
      </main>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});

import {
  ClockIcon,
  CpuIcon,
  PulseIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Skeleton } from "@/components/ui/skeleton";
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

const REQUESTS_SERIES = [9800, 10400, 11200, 10900, 12100, 12800, 13450, 14280];
const LATENCY_SERIES = [64, 59, 61, 54, 51, 48, 45, 42];
const ERROR_SERIES = [0.11, 0.12, 0.1, 0.13, 0.14, 0.15, 0.17, 0.18];
const WORKERS_SERIES = [64, 62, 64, 64, 66, 64, 64, 64];

const doc: ComponentDoc = {
  slug: "stat-card",
  usage: `import {
  StatCard,
  StatCardHeader,
  StatCardLabel,
  StatCardValue,
  StatCardDelta,
  StatCardDescription,
  StatCardSparkline,
  StatCardFooter,
} from "@/components/ui/stat-card";

export function Example() {
  return (
    <StatCard>
      <StatCardHeader>
        <StatCardLabel>Requests / s</StatCardLabel>
        <StatCardDelta trend="up">+12.4%</StatCardDelta>
      </StatCardHeader>
      <StatCardValue>14,280</StatCardValue>
      <StatCardSparkline
        data={[9800, 10400, 11200, 10900, 12100, 13450, 14280]}
        tone="primary"
        ariaLabel="Requests per second over the last 24 hours"
      />
      <StatCardFooter>
        <span>Edge gateway</span>
        <span>24h window</span>
      </StatCardFooter>
    </StatCard>
  );
}`,
  hero: {
    description:
      "Composable KPI metric card for developer dashboards and operational consoles, pairing tabular values, semantic trend deltas, and lightweight zero-dependency SVG sparklines.",
    layout: "padded",
    code: `<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
  <StatCard>
    <StatCardHeader>
      <StatCardLabel className="flex items-center gap-1.5">
        <PulseIcon className="size-3.5 text-muted-foreground" aria-hidden />
        Requests / s
      </StatCardLabel>
      <StatCardDelta trend="up">+12.4%</StatCardDelta>
    </StatCardHeader>
    <StatCardValue>14,280</StatCardValue>
    <StatCardDescription>Peak 16.1k across 3 edge regions</StatCardDescription>
    <StatCardSparkline
      data={[9800, 10400, 11200, 10900, 12100, 12800, 13450, 14280]}
      tone="primary"
      ariaLabel="Requests per second trending upward"
    />
    <StatCardFooter>
      <span>vs. previous 24h</span>
      <span className="tabular-nums text-foreground">99.98% ok</span>
    </StatCardFooter>
  </StatCard>

  <StatCard>
    <StatCardHeader>
      <StatCardLabel className="flex items-center gap-1.5">
        <ClockIcon className="size-3.5 text-muted-foreground" aria-hidden />
        p99 Latency
      </StatCardLabel>
      <StatCardDelta trend="down" tone="positive">
        -18.2%
      </StatCardDelta>
    </StatCardHeader>
    <StatCardValue>42 ms</StatCardValue>
    <StatCardDescription>Down from 51 ms after index rollout</StatCardDescription>
    <StatCardSparkline
      data={[64, 59, 61, 54, 51, 48, 45, 42]}
      tone="success"
      ariaLabel="p99 latency decreasing steadily"
    />
    <StatCardFooter>
      <span>SLO target &lt; 80 ms</span>
      <span className="tabular-nums text-foreground">p50 11 ms</span>
    </StatCardFooter>
  </StatCard>

  <StatCard>
    <StatCardHeader>
      <StatCardLabel className="flex items-center gap-1.5">
        <WarningCircleIcon className="size-3.5 text-muted-foreground" aria-hidden />
        Error Rate
      </StatCardLabel>
      <StatCardDelta trend="up" tone="negative">
        +0.04%
      </StatCardDelta>
    </StatCardHeader>
    <StatCardValue>0.18%</StatCardValue>
    <StatCardDescription>Elevated 502s from upstream webhook</StatCardDescription>
    <StatCardSparkline
      data={[0.11, 0.12, 0.1, 0.13, 0.14, 0.15, 0.17, 0.18]}
      tone="destructive"
      ariaLabel="Error rate rising slightly"
    />
    <StatCardFooter>
      <span>Budget remaining</span>
      <span className="tabular-nums text-foreground">82.0%</span>
    </StatCardFooter>
  </StatCard>

  <StatCard>
    <StatCardHeader>
      <StatCardLabel className="flex items-center gap-1.5">
        <CpuIcon className="size-3.5 text-muted-foreground" aria-hidden />
        Active Workers
      </StatCardLabel>
      <StatCardDelta trend="neutral">0.0%</StatCardDelta>
    </StatCardHeader>
    <StatCardValue>64</StatCardValue>
    <StatCardDescription>Autoscaler steady at min pool</StatCardDescription>
    <StatCardSparkline
      data={[64, 62, 64, 64, 66, 64, 64, 64]}
      tone="info"
      ariaLabel="Active worker count holding steady"
    />
    <StatCardFooter>
      <span>Avg utilization</span>
      <span className="tabular-nums text-foreground">48% CPU</span>
    </StatCardFooter>
  </StatCard>
</div>`,
    render: () => (
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard>
          <StatCardHeader>
            <StatCardLabel className="flex items-center gap-1.5">
              <PulseIcon className="size-3.5 text-muted-foreground" aria-hidden />
              Requests / s
            </StatCardLabel>
            <StatCardDelta trend="up">+12.4%</StatCardDelta>
          </StatCardHeader>
          <StatCardValue>14,280</StatCardValue>
          <StatCardDescription>Peak 16.1k across 3 edge regions</StatCardDescription>
          <StatCardSparkline
            data={REQUESTS_SERIES}
            tone="primary"
            ariaLabel="Requests per second trending upward"
          />
          <StatCardFooter>
            <span>vs. previous 24h</span>
            <span className="tabular-nums text-foreground">99.98% ok</span>
          </StatCardFooter>
        </StatCard>

        <StatCard>
          <StatCardHeader>
            <StatCardLabel className="flex items-center gap-1.5">
              <ClockIcon className="size-3.5 text-muted-foreground" aria-hidden />
              p99 Latency
            </StatCardLabel>
            <StatCardDelta trend="down" tone="positive">
              -18.2%
            </StatCardDelta>
          </StatCardHeader>
          <StatCardValue>42 ms</StatCardValue>
          <StatCardDescription>Down from 51 ms after index rollout</StatCardDescription>
          <StatCardSparkline
            data={LATENCY_SERIES}
            tone="success"
            ariaLabel="p99 latency decreasing steadily"
          />
          <StatCardFooter>
            <span>SLO target &lt; 80 ms</span>
            <span className="tabular-nums text-foreground">p50 11 ms</span>
          </StatCardFooter>
        </StatCard>

        <StatCard>
          <StatCardHeader>
            <StatCardLabel className="flex items-center gap-1.5">
              <WarningCircleIcon className="size-3.5 text-muted-foreground" aria-hidden />
              Error Rate
            </StatCardLabel>
            <StatCardDelta trend="up" tone="negative">
              +0.04%
            </StatCardDelta>
          </StatCardHeader>
          <StatCardValue>0.18%</StatCardValue>
          <StatCardDescription>Elevated 502s from upstream webhook</StatCardDescription>
          <StatCardSparkline
            data={ERROR_SERIES}
            tone="destructive"
            ariaLabel="Error rate rising slightly"
          />
          <StatCardFooter>
            <span>Budget remaining</span>
            <span className="tabular-nums text-foreground">82.0%</span>
          </StatCardFooter>
        </StatCard>

        <StatCard>
          <StatCardHeader>
            <StatCardLabel className="flex items-center gap-1.5">
              <CpuIcon className="size-3.5 text-muted-foreground" aria-hidden />
              Active Workers
            </StatCardLabel>
            <StatCardDelta trend="neutral">0.0%</StatCardDelta>
          </StatCardHeader>
          <StatCardValue>64</StatCardValue>
          <StatCardDescription>Autoscaler steady at min pool</StatCardDescription>
          <StatCardSparkline
            data={WORKERS_SERIES}
            tone="info"
            ariaLabel="Active worker count holding steady"
          />
          <StatCardFooter>
            <span>Avg utilization</span>
            <span className="tabular-nums text-foreground">48% CPU</span>
          </StatCardFooter>
        </StatCard>
      </div>
    ),
  },
  examples: [
    {
      id: "compact-density",
      title: "Compact Density",
      description:
        'Use density="compact" for tight overview bars and sidebars. StatCardValue and StatCardFooter scale down automatically via parent data-density styling.',
      layout: "padded",
      code: `<div className="grid gap-2.5 sm:grid-cols-3">
  <StatCard density="compact">
    <StatCardHeader>
      <StatCardLabel>Queue Depth</StatCardLabel>
      <StatCardDelta trend="down" tone="positive">-24%</StatCardDelta>
    </StatCardHeader>
    <StatCardValue>184</StatCardValue>
    <StatCardDescription>jobs waiting in default</StatCardDescription>
  </StatCard>

  <StatCard density="compact">
    <StatCardHeader>
      <StatCardLabel>Cache Hit Ratio</StatCardLabel>
      <StatCardDelta trend="up">+1.8%</StatCardDelta>
    </StatCardHeader>
    <StatCardValue>96.4%</StatCardValue>
    <StatCardDescription>Redis primary cluster</StatCardDescription>
  </StatCard>

  <StatCard density="compact">
    <StatCardHeader>
      <StatCardLabel>Ingest Throughput</StatCardLabel>
      <StatCardDelta trend="neutral">0.0%</StatCardDelta>
    </StatCardHeader>
    <StatCardValue>312 MB/s</StatCardValue>
    <StatCardDescription>15m rolling average</StatCardDescription>
  </StatCard>
</div>`,
      render: () => (
        <div className="grid gap-2.5 sm:grid-cols-3">
          <StatCard density="compact">
            <StatCardHeader>
              <StatCardLabel>Queue Depth</StatCardLabel>
              <StatCardDelta trend="down" tone="positive">-24%</StatCardDelta>
            </StatCardHeader>
            <StatCardValue>184</StatCardValue>
            <StatCardDescription>jobs waiting in default</StatCardDescription>
          </StatCard>

          <StatCard density="compact">
            <StatCardHeader>
              <StatCardLabel>Cache Hit Ratio</StatCardLabel>
              <StatCardDelta trend="up">+1.8%</StatCardDelta>
            </StatCardHeader>
            <StatCardValue>96.4%</StatCardValue>
            <StatCardDescription>Redis primary cluster</StatCardDescription>
          </StatCard>

          <StatCard density="compact">
            <StatCardHeader>
              <StatCardLabel>Ingest Throughput</StatCardLabel>
              <StatCardDelta trend="neutral">0.0%</StatCardDelta>
            </StatCardHeader>
            <StatCardValue>312 MB/s</StatCardValue>
            <StatCardDescription>15m rolling average</StatCardDescription>
          </StatCard>
        </div>
      ),
    },
    {
      id: "surface-variants",
      title: "Surface Variants",
      description:
        "Switch between base (bg-card), secondary (bg-elevated), and recessed (bg-recessed) surfaces to nest KPI summaries cleanly inside panels and drawers.",
      layout: "padded",
      code: `<div className="grid gap-3 sm:grid-cols-3">
  <StatCard variant="base">
    <StatCardHeader>
      <StatCardLabel>Base Surface</StatCardLabel>
      <StatCardDelta trend="up">+8.1%</StatCardDelta>
    </StatCardHeader>
    <StatCardValue>4.82M</StatCardValue>
    <StatCardDescription>Default bg-card surface on canvas.</StatCardDescription>
  </StatCard>

  <StatCard variant="secondary">
    <StatCardHeader>
      <StatCardLabel>Secondary Surface</StatCardLabel>
      <StatCardDelta trend="up">+2.4%</StatCardDelta>
    </StatCardHeader>
    <StatCardValue>99.95%</StatCardValue>
    <StatCardDescription>Elevated bg-elevated layer for callouts.</StatCardDescription>
  </StatCard>

  <StatCard variant="recessed">
    <StatCardHeader>
      <StatCardLabel>Recessed Surface</StatCardLabel>
      <StatCardDelta trend="down">-4.6%</StatCardDelta>
    </StatCardHeader>
    <StatCardValue>18.4 GB</StatCardValue>
    <StatCardDescription>Sunken bg-recessed well for grouped sub-metrics.</StatCardDescription>
  </StatCard>
</div>`,
      render: () => (
        <div className="grid gap-3 sm:grid-cols-3">
          <StatCard variant="base">
            <StatCardHeader>
              <StatCardLabel>Base Surface</StatCardLabel>
              <StatCardDelta trend="up">+8.1%</StatCardDelta>
            </StatCardHeader>
            <StatCardValue>4.82M</StatCardValue>
            <StatCardDescription>Default bg-card surface on canvas.</StatCardDescription>
          </StatCard>

          <StatCard variant="secondary">
            <StatCardHeader>
              <StatCardLabel>Secondary Surface</StatCardLabel>
              <StatCardDelta trend="up">+2.4%</StatCardDelta>
            </StatCardHeader>
            <StatCardValue>99.95%</StatCardValue>
            <StatCardDescription>Elevated bg-elevated layer for callouts.</StatCardDescription>
          </StatCard>

          <StatCard variant="recessed">
            <StatCardHeader>
              <StatCardLabel>Recessed Surface</StatCardLabel>
              <StatCardDelta trend="down">-4.6%</StatCardDelta>
            </StatCardHeader>
            <StatCardValue>18.4 GB</StatCardValue>
            <StatCardDescription>Sunken bg-recessed well for grouped sub-metrics.</StatCardDescription>
          </StatCard>
        </div>
      ),
    },
    {
      id: "loading-skeleton",
      title: "Loading Skeleton State",
      description:
        "Compose StatCard with Skeleton placeholders to preserve exact layout geometry while telemetry queries resolve.",
      layout: "padded",
      code: `<div className="grid gap-3 sm:grid-cols-3">
  {[0, 1, 2].map((index) => (
    <StatCard key={index} aria-busy="true">
      <StatCardHeader>
        <Skeleton className="h-3.5 w-24" />
        <Skeleton className="h-5 w-14 rounded-md" />
      </StatCardHeader>
      <Skeleton className="h-7 w-28" />
      <Skeleton className="h-8 w-full" />
      <StatCardFooter>
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-12" />
      </StatCardFooter>
    </StatCard>
  ))}
</div>`,
      render: () => (
        <div className="grid gap-3 sm:grid-cols-3">
          {[0, 1, 2].map((index) => (
            <StatCard key={index} aria-busy="true">
              <StatCardHeader>
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-5 w-14 rounded-md" />
              </StatCardHeader>
              <Skeleton className="h-7 w-28" />
              <Skeleton className="h-8 w-full" />
              <StatCardFooter>
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-3 w-12" />
              </StatCardFooter>
            </StatCard>
          ))}
        </div>
      ),
    },
  ],
  exports: [
    "StatCard",
    "StatCardHeader",
    "StatCardLabel",
    "StatCardValue",
    "StatCardDelta",
    "StatCardDescription",
    "StatCardSparkline",
    "StatCardFooter",
    "statCardVariants",
    "statCardDeltaVariants",
  ],
  api: [
    {
      name: "StatCard",
      description:
        "Root KPI container rendered as a <div> with semantic surface and density variants.",
      props: [
        {
          name: "variant",
          type: '"base" | "secondary" | "recessed"',
          default: '"base"',
          description: "Surface fill token for the metric card container.",
        },
        {
          name: "density",
          type: '"default" | "compact"',
          default: '"default"',
          description:
            "Controls padding, vertical spacing, and automatic value/footer scaling.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional Tailwind classes merged onto the root element.",
        },
      ],
    },
    {
      name: "StatCardValue",
      description:
        "Primary numeric metric display styled with tabular-nums for aligned scanning.",
      props: [
        {
          name: "density",
          type: '"default" | "compact"',
          description:
            "Optional size override; when omitted, automatically scales down inside density=\"compact\" StatCards.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the value element.",
        },
      ],
    },
    {
      name: "StatCardDelta",
      description:
        "Semantic trend badge rendered as a <span> with Phosphor directional icon and tint surface.",
      props: [
        {
          name: "trend",
          type: '"up" | "down" | "neutral"',
          default: '"neutral"',
          description:
            "Selects the Phosphor direction icon (TrendUpIcon, TrendDownIcon, MinusIcon) and default tone.",
        },
        {
          name: "tone",
          type: '"positive" | "negative" | "neutral"',
          description:
            "Overrides the semantic color independently of direction — e.g. trend=\"down\" tone=\"positive\" for latency reductions.",
        },
        {
          name: "showIcon",
          type: "boolean",
          default: "true",
          description: "Toggles the leading directional icon.",
        },
      ],
    },
    {
      name: "StatCardSparkline",
      description:
        "Responsive zero-dependency inline SVG sparkline with safe handling for empty, single-point, and flat series.",
      props: [
        {
          name: "data",
          type: "number[]",
          description: "Ordered numeric data points plotted left-to-right.",
        },
        {
          name: "tone",
          type: '"primary" | "success" | "warning" | "destructive" | "info" | "muted"',
          default: '"primary"',
          description: "Semantic stroke and translucent area fill token.",
        },
        {
          name: "height",
          type: "number",
          default: "32",
          description: "Rendered height of the SVG in pixels.",
        },
        {
          name: "showArea",
          type: "boolean",
          default: "true",
          description: "Draws a translucent semantic area fill beneath the stroke.",
        },
        {
          name: "ariaLabel",
          type: "string",
          description:
            "When provided, exposes role=\"img\" with aria-label; when omitted, marks the SVG aria-hidden.",
        },
      ],
    },
    {
      name: "StatCardHeader / StatCardLabel / StatCardDescription / StatCardFooter",
      description: "Structural layout and metadata slots for metric cards.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Optional Tailwind classes merged with each slot's styles.",
        },
        {
          name: "children",
          type: "React.ReactNode",
          description: "Slot content rendered inside the metric card.",
        },
      ],
    },
  ],
  notes: [
    "StatCard and all subcomponents are pure server-safe components with no client hooks or browser globals, so they render cleanly in React Server Components and SSR.",
    "Decouple direction from sentiment on inverse metrics (latency, error rate, burn rate) by pairing trend=\"down\" with tone=\"positive\" or trend=\"up\" with tone=\"negative\".",
    "StatCardSparkline filters non-finite values and safely handles empty arrays, single-point arrays, and flat constant series without producing NaN SVG coordinates.",
    "Leave ariaLabel omitted on purely decorative sparklines so they remain aria-hidden; provide ariaLabel when the trend shape conveys information not already stated in StatCardDelta.",
    "All values and deltas use tabular-nums so stacked cards and live polling updates never jitter horizontally.",
  ],
};

export default doc;

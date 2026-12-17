import * as React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { LayerCard } from "@/components/ui/layer-card";

const trafficChartData = [
  { time: "00:00", requests: 420, errors: 12 },
  { time: "04:00", requests: 380, errors: 9 },
  { time: "08:00", requests: 790, errors: 18 },
  { time: "12:00", requests: 1180, errors: 24 },
  { time: "16:00", requests: 1340, errors: 31 },
  { time: "20:00", requests: 960, errors: 15 },
];

const trafficChartConfig = {
  requests: { label: "Requests (k)", color: "var(--color-chart-1)" },
  errors: { label: "5xx Errors", color: "var(--color-chart-5)" },
} satisfies ChartConfig;

const cacheChartData = [
  { day: "Mon", cached: 820, origin: 140 },
  { day: "Tue", cached: 910, origin: 125 },
  { day: "Wed", cached: 870, origin: 160 },
  { day: "Thu", cached: 1040, origin: 118 },
  { day: "Fri", cached: 980, origin: 132 },
  { day: "Sat", cached: 720, origin: 95 },
];

const cacheChartConfig = {
  cached: { label: "Edge Hit", color: "var(--color-chart-3)" },
  origin: { label: "Origin Fetch", color: "var(--color-chart-2)" },
} satisfies ChartConfig;

const latencyChartData = [
  { time: "00:00", iad: 1.4, lhr: 2.1 },
  { time: "04:00", iad: 1.3, lhr: 1.9 },
  { time: "08:00", iad: 1.8, lhr: 2.6 },
  { time: "12:00", iad: 2.2, lhr: 3.1 },
  { time: "16:00", iad: 2.0, lhr: 2.8 },
  { time: "20:00", iad: 1.6, lhr: 2.2 },
];

const latencyChartConfig = {
  iad: { label: "IAD (ms)", color: "var(--color-chart-1)" },
  lhr: { label: "LHR (ms)", color: "var(--color-chart-4)" },
} satisfies ChartConfig;

function TrafficAreaDemo() {
  const gradientId = React.useId().replace(/:/g, "");

  return (
    <LayerCard>
      <LayerCard.Secondary className="justify-between">
        <span className="text-foreground">
          Service Requests &amp; 5xx Errors (AreaChart)
        </span>
        <Badge appearance="dot" variant="success">
          Last 24h
        </Badge>
      </LayerCard.Secondary>
      <LayerCard.Primary>
        <ChartContainer config={trafficChartConfig} className="h-56 w-full">
          <AreaChart
            data={trafficChartData}
            margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-requests)"
                  stopOpacity={0.28}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-requests)"
                  stopOpacity={0.02}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Area
              type="monotone"
              dataKey="requests"
              stroke="var(--color-requests)"
              strokeWidth={2}
              fill={`url(#${gradientId})`}
            />
            <Area
              type="monotone"
              dataKey="errors"
              stroke="var(--color-errors)"
              strokeWidth={1.75}
              fill="var(--color-errors)"
              fillOpacity={0.12}
            />
          </AreaChart>
        </ChartContainer>
      </LayerCard.Primary>
    </LayerCard>
  );
}

function CacheBarDemo() {
  return (
    <LayerCard>
      <LayerCard.Secondary className="justify-between">
        <span className="text-foreground">Edge Cache Ratio (BarChart)</span>
        <span className="text-xs font-normal text-muted-foreground">
          87.4% hit rate
        </span>
      </LayerCard.Secondary>
      <LayerCard.Primary>
        <ChartContainer config={cacheChartConfig} className="h-52 w-full">
          <BarChart
            data={cacheChartData}
            margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar
              dataKey="cached"
              fill="var(--color-cached)"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="origin"
              fill="var(--color-origin)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </LayerCard.Primary>
    </LayerCard>
  );
}

function LatencyLineDemo() {
  return (
    <LayerCard>
      <LayerCard.Secondary className="justify-between">
        <span className="text-foreground">P99 CPU Latency (LineChart)</span>
        <Badge variant="outline">IAD vs LHR</Badge>
      </LayerCard.Secondary>
      <LayerCard.Primary>
        <ChartContainer config={latencyChartConfig} className="h-52 w-full">
          <LineChart
            data={latencyChartData}
            margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  indicator="line"
                  valueFormatter={(val) => `${val} ms`}
                />
              }
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Line
              type="monotone"
              dataKey="iad"
              stroke="var(--color-iad)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="lhr"
              stroke="var(--color-lhr)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </LayerCard.Primary>
    </LayerCard>
  );
}

function AnalyticsGridDemo() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="lg:col-span-2">
        <TrafficAreaDemo />
      </div>
      <CacheBarDemo />
      <LatencyLineDemo />
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "chart",
  usage: `import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const chartConfig = {
  requests: { label: "Requests", color: "var(--color-chart-1)" },
} satisfies ChartConfig;

export function Example({ data }: { data: { time: string; requests: number }[] }) {
  return (
    <ChartContainer config={chartConfig} className="h-56 w-full">
      <AreaChart data={data}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="time" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Area dataKey="requests" stroke="var(--color-requests)" fill="var(--color-requests)" />
      </AreaChart>
    </ChartContainer>
  );
}`,
  hero: {
    description:
      "Recharts wrapper with semantic color token injection, responsive sizing, and themed tooltips and legends.",
    layout: "padded",
    expandable: true,
    code: `import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { LayerCard } from "@/components/ui/layer-card";

const trafficChartData = [
  { time: "00:00", requests: 420, errors: 12 },
  { time: "04:00", requests: 380, errors: 9 },
  { time: "08:00", requests: 790, errors: 18 },
  { time: "12:00", requests: 1180, errors: 24 },
  { time: "16:00", requests: 1340, errors: 31 },
  { time: "20:00", requests: 960, errors: 15 },
];

const trafficChartConfig = {
  requests: { label: "Requests (k)", color: "var(--color-chart-1)" },
  errors: { label: "5xx Errors", color: "var(--color-chart-5)" },
} satisfies ChartConfig;

export function TrafficAreaChart() {
  return (
    <LayerCard>
      <LayerCard.Secondary className="justify-between">
        <span className="text-foreground">
          Service Requests & 5xx Errors (AreaChart)
        </span>
        <Badge appearance="dot" variant="success">Last 24h</Badge>
      </LayerCard.Secondary>
      <LayerCard.Primary>
        <ChartContainer config={trafficChartConfig} className="h-56 w-full">
          <AreaChart data={trafficChartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="fillRequests" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-requests)" stopOpacity={0.28} />
                <stop offset="95%" stopColor="var(--color-requests)" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="time" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Area
              type="monotone"
              dataKey="requests"
              stroke="var(--color-requests)"
              strokeWidth={2}
              fill="url(#fillRequests)"
            />
            <Area
              type="monotone"
              dataKey="errors"
              stroke="var(--color-errors)"
              strokeWidth={1.75}
              fill="var(--color-errors)"
              fillOpacity={0.12}
            />
          </AreaChart>
        </ChartContainer>
      </LayerCard.Primary>
    </LayerCard>
  );
}`,
    render: () => <TrafficAreaDemo />,
  },
  examples: [
    {
      id: "bar-chart",
      title: "Grouped Bar Chart",
      description:
        "Compare side-by-side daily metrics using rounded Recharts bars mapped to --color-chart-* variables.",
      layout: "padded",
      expandable: true,
      code: `import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { LayerCard } from "@/components/ui/layer-card";

const cacheChartConfig = {
  cached: { label: "Edge Hit", color: "var(--color-chart-3)" },
  origin: { label: "Origin Fetch", color: "var(--color-chart-2)" },
} satisfies ChartConfig;

export function CacheBarChart({ data }: { data: { day: string; cached: number; origin: number }[] }) {
  return (
    <LayerCard>
      <LayerCard.Secondary className="justify-between">
        <span className="text-foreground">Edge Cache Ratio (BarChart)</span>
        <span className="text-xs font-normal text-muted-foreground">87.4% hit rate</span>
      </LayerCard.Secondary>
      <LayerCard.Primary>
        <ChartContainer config={cacheChartConfig} className="h-52 w-full">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="cached" fill="var(--color-cached)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="origin" fill="var(--color-origin)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </LayerCard.Primary>
    </LayerCard>
  );
}`,
      render: () => <CacheBarDemo />,
    },
    {
      id: "line-chart-with-formatter",
      title: "Line Chart & Custom Tooltip Formatting",
      description:
        "Switch ChartTooltipContent to indicator=\"line\" and pass valueFormatter to append units cleanly.",
      layout: "padded",
      expandable: true,
      code: `import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { LayerCard } from "@/components/ui/layer-card";

const latencyChartConfig = {
  iad: { label: "IAD (ms)", color: "var(--color-chart-1)" },
  lhr: { label: "LHR (ms)", color: "var(--color-chart-4)" },
} satisfies ChartConfig;

export function LatencyLineChart({ data }: { data: { time: string; iad: number; lhr: number }[] }) {
  return (
    <LayerCard>
      <LayerCard.Secondary className="justify-between">
        <span className="text-foreground">P99 CPU Latency (LineChart)</span>
        <Badge variant="outline">IAD vs LHR</Badge>
      </LayerCard.Secondary>
      <LayerCard.Primary>
        <ChartContainer config={latencyChartConfig} className="h-52 w-full">
          <LineChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="time" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  indicator="line"
                  valueFormatter={(val) => \`\${val} ms\`}
                />
              }
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Line type="monotone" dataKey="iad" stroke="var(--color-iad)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="lhr" stroke="var(--color-lhr)" strokeWidth={2} dot={false} />
          </LineChart>
        </ChartContainer>
      </LayerCard.Primary>
    </LayerCard>
  );
}`,
      render: () => <LatencyLineDemo />,
    },
    {
      id: "analytics-grid",
      title: "Multi-Chart Dashboard Grid",
      description:
        "Combine area, bar, and line charts inside a responsive two-column grid. Click expand to inspect at full width.",
      layout: "padded",
      expandable: true,
      code: `<div className="grid gap-4 lg:grid-cols-2">
  <div className="lg:col-span-2">
    <TrafficAreaChart />
  </div>
  <CacheBarChart data={cacheChartData} />
  <LatencyLineChart data={latencyChartData} />
</div>`,
      render: () => <AnalyticsGridDemo />,
    },
  ],
  exports: [
    "ChartContainer",
    "ChartTooltip",
    "ChartTooltipContent",
    "ChartLegend",
    "ChartLegendContent",
    "ChartStyle",
  ],
  api: [
    {
      name: "ChartContainer",
      description:
        "Responsive Recharts wrapper that creates a scoped [data-chart] CSS variable context and styles axis ticks, gridlines, and hover cursors using semantic tokens.",
      props: [
        {
          name: "config",
          type: "ChartConfig",
          description:
            "Map of series keys to label, optional icon, and either a single color or light/dark theme color pair.",
        },
        {
          name: "id",
          type: "string",
          description:
            "Optional stable chart identifier used in the scoped [data-chart] selector. Defaults to a generated React useId.",
        },
        {
          name: "children",
          type: "ReactElement",
          description:
            "A single Recharts chart element (AreaChart, BarChart, LineChart, PieChart, etc.) rendered inside ResponsiveContainer.",
        },
        {
          name: "className",
          type: "string",
          description:
            "Container classes; defaults to aspect-video unless overridden with an explicit height such as h-56 w-full.",
        },
      ],
    },
    {
      name: "ChartTooltipContent",
      description:
        "Themed popover tooltip passed to <ChartTooltip content={<ChartTooltipContent />} />.",
      props: [
        {
          name: "indicator",
          type: '"dot" | "line" | "dashed"',
          default: '"dot"',
          description:
            "Shape of the series color swatch rendered beside each tooltip row.",
        },
        {
          name: "hideLabel",
          type: "boolean",
          default: "false",
          description: "Hides the top heading label inside the tooltip card.",
        },
        {
          name: "hideIndicator",
          type: "boolean",
          default: "false",
          description: "Hides the color swatch beside each data row.",
        },
        {
          name: "nameKey",
          type: "string",
          description:
            "Payload property key used to look up each series label in ChartConfig.",
        },
        {
          name: "labelKey",
          type: "string",
          description:
            "Payload property key used to look up the tooltip header label in ChartConfig.",
        },
        {
          name: "labelFormatter",
          type: "(label: ReactNode, payload: ReadonlyArray<ChartTooltipPayloadItem>) => ReactNode",
          description: "Custom formatter for the tooltip header label.",
        },
        {
          name: "valueFormatter",
          type: "(value: number | string) => ReactNode",
          description:
            "Custom formatter for each numeric or string value (defaults to toLocaleString() for numbers).",
        },
      ],
    },
    {
      name: "ChartLegendContent",
      description:
        "Themed legend list passed to <ChartLegend content={<ChartLegendContent />} />.",
      props: [
        {
          name: "verticalAlign",
          type: '"top" | "bottom" | "middle"',
          default: '"bottom"',
          description:
            "Controls spacing padding above or below the legend row.",
        },
        {
          name: "hideIcon",
          type: "boolean",
          default: "false",
          description: "Hides the color swatch or custom series icon.",
        },
        {
          name: "nameKey",
          type: "string",
          description:
            "Optional key used to resolve series labels and icons from ChartConfig.",
        },
      ],
    },
    {
      name: "ChartStyle",
      description:
        "Injects scoped --color-<key> CSS custom properties for light and .dark themes. Automatically rendered inside ChartContainer.",
      props: [
        {
          name: "id",
          type: "string",
          description: "Scoped data-chart attribute identifier.",
        },
        {
          name: "config",
          type: "ChartConfig",
          description: "Series color definitions.",
        },
      ],
    },
  ],
  notes: [
    "Each key in ChartConfig becomes a scoped CSS custom property named --color-<key>, so Recharts elements can reference stroke=\"var(--color-requests)\" without hardcoding hex values.",
    "Use Kumi's built-in palette tokens (var(--color-chart-1) through var(--color-chart-5)) so charts automatically adapt when toggling between light and dark themes.",
    "ChartTooltip and ChartLegend are direct re-exports of Recharts' Tooltip and Legend primitives, giving you full access to Recharts positioning and animation props.",
    "Always give ChartContainer either an explicit height (like h-56 w-full) or rely on its default aspect-video class so Recharts' ResponsiveContainer can measure dimensions.",
  ],
};

export default doc;

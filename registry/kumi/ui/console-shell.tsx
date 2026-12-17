"use client";

import * as React from "react";
import {
  ChartLineUpIcon,
  GearSixIcon,
  GlobeIcon,
  HouseIcon,
  LightningIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  RocketLaunchIcon,
  TerminalIcon,
} from "@phosphor-icons/react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  CommandPalette,
  CommandPaletteCollection,
  CommandPaletteContent,
  CommandPaletteEmpty,
  CommandPaletteFooter,
  CommandPaletteGroup,
  CommandPaletteGroupLabel,
  CommandPaletteInput,
  CommandPaletteItem,
  CommandPaletteList,
  CommandPaletteSeparator,
  CommandPaletteShortcut,
  CommandPaletteTrigger,
} from "@/components/ui/command-palette";
import {
  DataTable,
  DataTableColumnHeader,
  type DataTableColumnDef,
} from "@/components/ui/data-table";
import { Kbd } from "@/components/ui/kbd";
import { LayerCard } from "@/components/ui/layer-card";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  StatCard,
  StatCardDelta,
  StatCardDescription,
  StatCardHeader,
  StatCardLabel,
  StatCardSparkline,
  StatCardValue,
  type StatCardSparklineTone,
  type StatCardTone,
  type StatCardTrend,
} from "@/components/ui/stat-card";
import { cn } from "@/lib/utils";

export interface ConsoleNavItem {
  id: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  badge?: string;
  shortcut?: string;
}

export interface ConsoleNavGroup {
  label: string;
  items: ConsoleNavItem[];
}

export interface ConsoleKpi {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: StatCardTrend;
  tone?: StatCardTone;
  description: string;
  sparkline: number[];
  sparklineTone?: StatCardSparklineTone;
}

export interface ConsoleTrafficPoint {
  time: string;
  requests: number;
  errors: number;
}

export type ConsoleDeploymentStatus =
  | "Live"
  | "Building"
  | "Failed"
  | "Rolled back";

export interface ConsoleDeployment {
  id: string;
  service: string;
  commit: string;
  branch: string;
  environment: "Production" | "Preview" | "Staging";
  status: ConsoleDeploymentStatus;
  region: string;
  latencyMs: number;
  deployedAt: string;
}

export interface ConsoleShellProps
  extends Omit<React.ComponentProps<"div">, "children"> {
  /** Workspace name shown in the sidebar header and top bar. */
  workspaceName?: string;
  /** Environment badge shown in the top utility bar (e.g. "Production"). */
  environment?: string;
  /** Grouped sidebar navigation items. Defaults to a developer console hierarchy. */
  navGroups?: ConsoleNavGroup[];
  /** Controlled active view id. */
  activeView?: string;
  /** Initial active view id when uncontrolled (default `"overview"`). */
  defaultView?: string;
  /** Callback fired when navigation changes via sidebar or command palette. */
  onActiveViewChange?: (viewId: string) => void;
  /** KPI cards rendered in the 4-up overview row. */
  kpis?: ConsoleKpi[];
  /** Timeseries points rendered in the traffic area chart. */
  traffic?: ConsoleTrafficPoint[];
  /** Deployments rendered in the searchable DataTable. */
  deployments?: ConsoleDeployment[];
  /** Callback fired when the primary Deploy action is clicked. */
  onDeploy?: () => void;
  /**
   * Optional custom view renderer for consumer routes. Return `undefined` to
   * fall back to the built-in console view.
   */
  renderView?: (viewId: string) => React.ReactNode;
  /**
   * Compact showcase framing for docs and preview canvases: renders inside a
   * bordered container without forcing `min-h-svh` viewport overflow and
   * disables global keyboard shortcuts unless `enableShortcuts` is set.
   */
  embedded?: boolean;
  /** Initial desktop sidebar open state (defaults to `!embedded`). */
  defaultSidebarOpen?: boolean;
  /** Enable global `⌘B` / `⌘K` shortcuts (defaults to `!embedded`). */
  enableShortcuts?: boolean;
}

export const DEFAULT_CONSOLE_KPIS: ConsoleKpi[] = [
  {
    id: "requests",
    label: "Requests (24h)",
    value: "1.48M",
    delta: "+12.4%",
    trend: "up",
    tone: "positive",
    description: "Across 18 edge regions",
    sparkline: [82, 91, 88, 104, 118, 129, 142, 148],
    sparklineTone: "primary",
  },
  {
    id: "p99-latency",
    label: "P99 Latency",
    value: "18.4 ms",
    delta: "-3.1 ms",
    trend: "down",
    tone: "positive",
    description: "Global median 6.2 ms",
    sparkline: [24, 23, 22, 21, 20, 19.5, 19, 18.4],
    sparklineTone: "success",
  },
  {
    id: "error-rate",
    label: "5xx Error Rate",
    value: "0.04%",
    delta: "-0.02%",
    trend: "down",
    tone: "positive",
    description: "SLA target < 0.10%",
    sparkline: [0.09, 0.08, 0.07, 0.06, 0.08, 0.05, 0.04, 0.04],
    sparklineTone: "info",
  },
  {
    id: "deployments",
    label: "Deployments (7d)",
    value: "42",
    delta: "+6",
    trend: "up",
    tone: "neutral",
    description: "98.1% build success rate",
    sparkline: [4, 6, 5, 7, 8, 5, 7],
    sparklineTone: "primary",
  },
];

export const DEFAULT_CONSOLE_TRAFFIC: ConsoleTrafficPoint[] = [
  { time: "00:00", requests: 410, errors: 9 },
  { time: "03:00", requests: 365, errors: 7 },
  { time: "06:00", requests: 590, errors: 11 },
  { time: "09:00", requests: 1020, errors: 18 },
  { time: "12:00", requests: 1290, errors: 22 },
  { time: "15:00", requests: 1480, errors: 25 },
  { time: "18:00", requests: 1180, errors: 16 },
  { time: "21:00", requests: 870, errors: 12 },
];

export const DEFAULT_CONSOLE_DEPLOYMENTS: ConsoleDeployment[] = [
  {
    id: "dep-94a1",
    service: "api-gateway",
    commit: "a3f91c2",
    branch: "main",
    environment: "Production",
    status: "Live",
    region: "Global",
    latencyMs: 14,
    deployedAt: "3m ago",
  },
  {
    id: "dep-94a0",
    service: "auth-worker",
    commit: "8d21e0b",
    branch: "main",
    environment: "Production",
    status: "Live",
    region: "US East",
    latencyMs: 9,
    deployedAt: "24m ago",
  },
  {
    id: "dep-93ff",
    service: "billing-webhooks",
    commit: "c401ab9",
    branch: "fix/retry-backoff",
    environment: "Staging",
    status: "Building",
    region: "EU West",
    latencyMs: 32,
    deployedAt: "1h ago",
  },
  {
    id: "dep-93fe",
    service: "search-indexer",
    commit: "5b77d4e",
    branch: "feat/vector-v2",
    environment: "Preview",
    status: "Failed",
    region: "US West",
    latencyMs: 118,
    deployedAt: "2h ago",
  },
  {
    id: "dep-93fd",
    service: "media-proxy",
    commit: "91e04fa",
    branch: "main",
    environment: "Production",
    status: "Live",
    region: "EU Central",
    latencyMs: 19,
    deployedAt: "5h ago",
  },
  {
    id: "dep-93fc",
    service: "edge-router",
    commit: "2a08c71",
    branch: "main",
    environment: "Production",
    status: "Rolled back",
    region: "Global",
    latencyMs: 11,
    deployedAt: "1d ago",
  },
];

const DEFAULT_NAV_GROUPS: ConsoleNavGroup[] = [
  {
    label: "Platform",
    items: [
      {
        id: "overview",
        label: "Overview",
        description:
          "Real-time traffic, latency telemetry, and recent service deployments across edge regions.",
        icon: <HouseIcon aria-hidden />,
        shortcut: "G O",
      },
      {
        id: "deployments",
        label: "Deployments",
        description:
          "Inspect live releases, preview builds, rollback history, and per-service edge latency.",
        icon: <RocketLaunchIcon aria-hidden />,
        badge: "6",
        shortcut: "G D",
      },
      {
        id: "analytics",
        label: "Analytics",
        description:
          "Request volume, 5xx error distribution, and percentile latency metrics over the past 24 hours.",
        icon: <ChartLineUpIcon aria-hidden />,
        shortcut: "G A",
      },
    ],
  },
  {
    label: "Operations",
    items: [
      {
        id: "domains",
        label: "Domains",
        description:
          "Custom hostnames, TLS certificate provisioning, and edge routing policies.",
        icon: <GlobeIcon aria-hidden />,
        shortcut: "G M",
      },
      {
        id: "logs",
        label: "Runtime Logs",
        description:
          "Live structured stdout and edge invocation traces filtered by service and status.",
        icon: <TerminalIcon aria-hidden />,
        shortcut: "G L",
      },
    ],
  },
];

const SETTINGS_NAV_ITEM: ConsoleNavItem = {
  id: "settings",
  label: "Settings",
  description:
    "Workspace configuration, API credentials, member permissions, and security policies.",
  icon: <GearSixIcon aria-hidden />,
  shortcut: "G S",
};

const TRAFFIC_CHART_CONFIG = {
  requests: { label: "Requests (k)", color: "var(--color-chart-1)" },
  errors: { label: "5xx Errors", color: "var(--color-chart-5)" },
} satisfies ChartConfig;

const DEPLOYMENT_STATUS_OPTIONS = [
  { label: "Live", value: "Live" },
  { label: "Building", value: "Building" },
  { label: "Failed", value: "Failed" },
  { label: "Rolled back", value: "Rolled back" },
];

function getDeploymentBadgeVariant(
  status: ConsoleDeploymentStatus,
): "success" | "info" | "danger" | "warning" {
  switch (status) {
    case "Live":
      return "success";
    case "Building":
      return "info";
    case "Failed":
      return "danger";
    case "Rolled back":
      return "warning";
  }
}

interface ConsoleCommandEntry {
  id: string;
  label: string;
  kind: "view" | "action";
  targetId: string;
  shortcut?: string;
  icon?: React.ReactNode;
}

interface ConsoleCommandGroup {
  value: string;
  items: ConsoleCommandEntry[];
}

const deploymentColumns: DataTableColumnDef<ConsoleDeployment>[] = [
  {
    accessorKey: "service",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Service" />
    ),
    meta: { label: "Service" },
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span className="font-mono text-xs font-medium text-foreground">
          {row.original.service}
        </span>
        <span className="font-mono text-[11px] text-muted-foreground">
          {row.original.commit} · {row.original.branch}
        </span>
      </div>
    ),
  },
  {
    accessorKey: "environment",
    header: "Environment",
    cell: ({ row }) => (
      <Badge variant="outline">{row.original.environment}</Badge>
    ),
  },
  {
    accessorKey: "status",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
    meta: { label: "Status" },
    cell: ({ row }) => (
      <Badge
        appearance="dot"
        variant={getDeploymentBadgeVariant(row.original.status)}
      >
        {row.original.status}
      </Badge>
    ),
  },
  {
    accessorKey: "region",
    header: "Region",
    cell: ({ row }) => (
      <span className="text-xs text-muted-foreground">
        {row.original.region}
      </span>
    ),
  },
  {
    accessorKey: "latencyMs",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="P99" align="right" />
    ),
    meta: {
      label: "P99 Latency",
      headerClassName: "text-right",
      cellClassName: "text-right",
    },
    cell: ({ row }) => (
      <span className="font-mono text-xs text-foreground tabular-nums">
        {row.original.latencyMs} ms
      </span>
    ),
  },
  {
    accessorKey: "deployedAt",
    header: "Updated",
    meta: {
      label: "Updated",
      headerClassName: "text-right",
      cellClassName: "text-right",
    },
    cell: ({ row }) => (
      <span className="text-xs text-muted-foreground">
        {row.original.deployedAt}
      </span>
    ),
  },
];

/**
 * Full-page responsive developer console shell block composing Sidebar,
 * CommandPalette (⌘K), PageHeader, 4-up StatCard KPI row, Recharts AreaChart
 * inside LayerCard, and a searchable/sortable Deployments DataTable.
 */
function ConsoleShell({
  workspaceName = "acme-cloud",
  environment = "Production",
  navGroups = DEFAULT_NAV_GROUPS,
  activeView: controlledActiveView,
  defaultView = "overview",
  onActiveViewChange,
  kpis = DEFAULT_CONSOLE_KPIS,
  traffic = DEFAULT_CONSOLE_TRAFFIC,
  deployments: initialDeployments = DEFAULT_CONSOLE_DEPLOYMENTS,
  onDeploy,
  renderView,
  embedded = false,
  defaultSidebarOpen,
  enableShortcuts,
  className,
  ...props
}: ConsoleShellProps) {
  const [uncontrolledView, setUncontrolledView] = React.useState(defaultView);
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [deployments, setDeployments] =
    React.useState<ConsoleDeployment[]>(initialDeployments);

  React.useEffect(() => {
    setDeployments(initialDeployments);
  }, [initialDeployments]);

  const isControlled = controlledActiveView !== undefined;
  const activeView = isControlled ? controlledActiveView : uncontrolledView;
  const shortcutsEnabled = enableShortcuts ?? !embedded;
  const sidebarInitiallyOpen = defaultSidebarOpen ?? !embedded;
  const gradientId = React.useId().replace(/:/g, "");

  const setActiveView = React.useCallback(
    (nextView: string) => {
      if (!isControlled) {
        setUncontrolledView(nextView);
      }
      onActiveViewChange?.(nextView);
    },
    [isControlled, onActiveViewChange],
  );

  const allNavItems = React.useMemo(() => {
    const flattened = navGroups.flatMap((group) => group.items);
    const hasSettings = flattened.some((item) => item.id === "settings");
    return hasSettings ? flattened : [...flattened, SETTINGS_NAV_ITEM];
  }, [navGroups]);

  const currentNavItem = React.useMemo(
    () =>
      allNavItems.find((item) => item.id === activeView) ?? {
        id: activeView,
        label: activeView.charAt(0).toUpperCase() + activeView.slice(1),
        description: "Workspace telemetry, deployments, and operational status.",
      },
    [allNavItems, activeView],
  );

  const handleDeploy = React.useCallback(() => {
    if (onDeploy) {
      onDeploy();
      return;
    }
    setDeployments((prev) => {
      const nextNum = prev.length + 1;
      const newDeployment: ConsoleDeployment = {
        id: `dep-live-${nextNum}`,
        service: "api-gateway",
        commit: `f${(100000 + nextNum * 7919).toString(16).slice(0, 6)}`,
        branch: "main",
        environment: "Production",
        status: "Building",
        region: "Global",
        latencyMs: 12,
        deployedAt: "Just now",
      };
      return [newDeployment, ...prev];
    });
  }, [onDeploy]);

  const commandGroups = React.useMemo<ConsoleCommandGroup[]>(
    () => [
      {
        value: "Navigation",
        items: allNavItems.map((item) => ({
          id: `nav-${item.id}`,
          label: `Go to ${item.label}`,
          kind: "view",
          targetId: item.id,
          shortcut: item.shortcut,
          icon: item.icon,
        })),
      },
      {
        value: "Actions",
        items: [
          {
            id: "action-deploy",
            label: "Trigger new deployment",
            kind: "action",
            targetId: "deploy",
            shortcut: "⌘D",
            icon: <RocketLaunchIcon aria-hidden />,
          },
          {
            id: "action-logs",
            label: "Inspect runtime logs",
            kind: "view",
            targetId: "logs",
            icon: <TerminalIcon aria-hidden />,
          },
        ],
      },
    ],
    [allNavItems],
  );

  const handleCommandSelect = React.useCallback(
    (entry: ConsoleCommandEntry) => {
      if (entry.kind === "view") {
        setActiveView(entry.targetId);
      } else if (entry.targetId === "deploy") {
        handleDeploy();
      }
    },
    [setActiveView, handleDeploy],
  );

  const liveCount = React.useMemo(
    () => deployments.filter((item) => item.status === "Live").length,
    [deployments],
  );

  const renderKpiRow = () => (
    <section
      aria-label="Key metrics"
      className="grid min-w-0 grid-cols-1 gap-3 @md:grid-cols-2 @4xl:grid-cols-4"
    >
      {kpis.map((kpi) => (
        <StatCard key={kpi.id} density="compact" className="min-w-0">
          <StatCardHeader className="flex-wrap gap-1.5">
            <StatCardLabel className="min-w-0 truncate">
              {kpi.label}
            </StatCardLabel>
            <StatCardDelta
              trend={kpi.trend}
              tone={kpi.tone}
              className="shrink-0"
            >
              {kpi.delta}
            </StatCardDelta>
          </StatCardHeader>
          <StatCardValue>{kpi.value}</StatCardValue>
          <StatCardSparkline
            data={kpi.sparkline}
            tone={kpi.sparklineTone ?? "primary"}
            height={28}
          />
          <StatCardDescription>{kpi.description}</StatCardDescription>
        </StatCard>
      ))}
    </section>
  );

  const renderTrafficChart = () => (
    <LayerCard>
      <LayerCard.Secondary className="justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-medium text-foreground">
            Edge Requests &amp; 5xx Errors
          </h2>
          <Badge appearance="dot" variant="success">
            Last 24h
          </Badge>
        </div>
        <span className="text-xs font-normal text-muted-foreground tabular-nums">
          Peak 1.48M req/h
        </span>
      </LayerCard.Secondary>
      <LayerCard.Primary>
        <ChartContainer config={TRAFFIC_CHART_CONFIG} className="h-52 w-full">
          <AreaChart
            data={traffic}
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

  const renderDeploymentsTable = () => (
    <section aria-label="Recent deployments" className="grid min-w-0 gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-foreground">
            Recent Deployments
          </h2>
          <Badge variant="neutral" className="tabular-nums">
            {deployments.length}
          </Badge>
        </div>
        <span className="text-xs text-muted-foreground tabular-nums">
          {liveCount} live across edge regions
        </span>
      </div>
      <DataTable
        data={deployments}
        columns={deploymentColumns}
        getRowId={(row) => row.id}
        density="compact"
        searchable
        searchPlaceholder="Filter deployments…"
        facetedFilter={{
          columnId: "status",
          title: "Status",
          options: DEPLOYMENT_STATUS_OPTIONS,
        }}
        enablePagination={deployments.length > 6}
        pageSize={6}
        aria-label="Recent deployments"
      />
    </section>
  );

  const renderActiveContent = () => {
    const customView = renderView?.(activeView);
    if (customView !== undefined) {
      return customView;
    }

    if (activeView === "deployments") {
      return <div className="grid min-w-0 gap-5">{renderDeploymentsTable()}</div>;
    }

    if (activeView === "analytics") {
      return (
        <div className="grid min-w-0 gap-5">
          {renderKpiRow()}
          {renderTrafficChart()}
        </div>
      );
    }

    if (activeView === "overview") {
      return (
        <div className="grid min-w-0 gap-5">
          {renderKpiRow()}
          {renderTrafficChart()}
          {renderDeploymentsTable()}
        </div>
      );
    }

    return (
      <div className="grid min-w-0 gap-5">
        <LayerCard>
          <LayerCard.Secondary className="justify-between">
            <h2 className="text-sm font-medium text-foreground">
              {currentNavItem.label} Workspace
            </h2>
            <Badge appearance="dot" variant="success">
              Healthy
            </Badge>
          </LayerCard.Secondary>
          <LayerCard.Primary className="gap-3">
            <p className="text-sm text-muted-foreground">
              {currentNavItem.description ??
                "Active console section ready for operational telemetry and resource management."}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setActiveView("overview")}
              >
                Back to overview
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setActiveView("deployments")}
              >
                View deployments
              </Button>
            </div>
          </LayerCard.Primary>
        </LayerCard>
        {renderKpiRow()}
      </div>
    );
  };

  return (
    <div
      data-slot="console-shell"
      data-embedded={embedded || undefined}
      data-view={activeView}
      className={cn(
        embedded
          ? "overflow-hidden rounded-lg bg-background text-foreground ring-1 ring-border"
          : "min-h-svh w-full bg-background text-foreground",
        className,
      )}
      {...props}
    >
      <SidebarProvider
        defaultOpen={sidebarInitiallyOpen}
        shortcut={shortcutsEnabled}
        className={embedded ? "min-h-[600px]" : "min-h-svh"}
      >
        <Sidebar collapsible="icon">
          <SidebarHeader className="flex-row items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2 group-data-[collapsible=icon]/sidebar:hidden">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <LightningIcon aria-hidden weight="fill" className="size-3.5" />
              </span>
              <span className="truncate text-xs font-semibold tracking-tight text-foreground">
                {workspaceName}
              </span>
            </div>
            <SidebarTrigger />
          </SidebarHeader>

          <SidebarContent>
            <nav aria-label="Console navigation" className="flex flex-col gap-2">
              {navGroups.map((group) => (
                <SidebarGroup key={group.label}>
                  <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
                  <SidebarMenu>
                    {group.items.map((item) => (
                      <SidebarMenuItem key={item.id}>
                        <SidebarMenuButton
                          icon={item.icon}
                          tooltip={item.label}
                          isActive={activeView === item.id}
                          onClick={() => setActiveView(item.id)}
                        >
                          {item.label}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroup>
              ))}
            </nav>
          </SidebarContent>

          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  icon={SETTINGS_NAV_ITEM.icon}
                  tooltip={SETTINGS_NAV_ITEM.label}
                  isActive={activeView === SETTINGS_NAV_ITEM.id}
                  onClick={() => setActiveView(SETTINGS_NAV_ITEM.id)}
                >
                  {SETTINGS_NAV_ITEM.label}
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>

        <SidebarInset className="min-w-0 @container">
          <div
            data-slot="console-shell-topbar"
            className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-border bg-card px-3 @md:px-4"
          >
            <div className="flex min-w-0 items-center gap-2">
              <SidebarTrigger className="md:hidden" />
              <span className="hidden truncate text-xs font-medium text-muted-foreground @sm:inline">
                {workspaceName}
              </span>
              <span
                aria-hidden
                className="hidden text-xs text-muted-foreground @sm:inline"
              >
                /
              </span>
              <span className="truncate text-xs font-semibold text-foreground">
                {currentNavItem.label}
              </span>
              <Badge
                appearance="dot"
                variant="success"
                className="hidden shrink-0 @lg:inline-flex"
              >
                {environment}
              </Badge>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <CommandPalette
                open={paletteOpen}
                onOpenChange={setPaletteOpen}
                shortcut={shortcutsEnabled}
              >
                <CommandPaletteTrigger
                  render={
                    <Button
                      variant="secondary"
                      size="sm"
                      aria-label="Quick jump"
                      className="gap-2 text-muted-foreground hover:text-foreground"
                    >
                      <MagnifyingGlassIcon aria-hidden className="size-3.5" />
                      <span className="hidden @sm:inline">Quick jump…</span>
                      <Kbd>⌘K</Kbd>
                    </Button>
                  }
                />
                <CommandPaletteContent
                  items={commandGroups}
                  label="Console Command Palette"
                  itemToStringValue={(item) =>
                    typeof item === "object" &&
                    item !== null &&
                    "label" in item
                      ? String((item as ConsoleCommandEntry).label)
                      : String(item)
                  }
                >
                  <CommandPaletteInput placeholder="Jump to view or run an action…" />
                  <CommandPaletteEmpty>
                    No matching views or actions.
                  </CommandPaletteEmpty>
                  <CommandPaletteList>
                    {(group: ConsoleCommandGroup, idx: number) => (
                      <CommandPaletteGroup key={group.value} items={group.items}>
                        {idx > 0 && <CommandPaletteSeparator />}
                        <CommandPaletteGroupLabel>
                          {group.value}
                        </CommandPaletteGroupLabel>
                        <CommandPaletteCollection>
                          {(item: ConsoleCommandEntry) => (
                            <CommandPaletteItem
                              key={item.id}
                              value={item}
                              onSelect={() => handleCommandSelect(item)}
                            >
                              {item.icon}
                              <span className="truncate">{item.label}</span>
                              {item.shortcut && (
                                <CommandPaletteShortcut>
                                  {item.shortcut}
                                </CommandPaletteShortcut>
                              )}
                            </CommandPaletteItem>
                          )}
                        </CommandPaletteCollection>
                      </CommandPaletteGroup>
                    )}
                  </CommandPaletteList>
                  <CommandPaletteFooter>
                    <span className="flex items-center gap-1.5">
                      <Kbd>↑</Kbd>
                      <Kbd>↓</Kbd>
                      <span>Navigate</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Kbd>↵</Kbd>
                      <span>Select</span>
                    </span>
                  </CommandPaletteFooter>
                </CommandPaletteContent>
              </CommandPalette>
            </div>
          </div>

          <div
            data-slot="console-shell-body"
            className="flex min-w-0 flex-1 flex-col gap-5 p-4 @md:p-6"
          >
            <PageHeader>
              <PageHeaderRow className="flex-wrap gap-3">
                <PageHeaderHeading className="min-w-0">
                  <PageHeaderTitle className="flex-wrap">
                    <span>{currentNavItem.label}</span>
                    <Badge variant="info" className="font-normal">
                      {environment}
                    </Badge>
                  </PageHeaderTitle>
                  {currentNavItem.description && (
                    <PageHeaderDescription>
                      {currentNavItem.description}
                    </PageHeaderDescription>
                  )}
                </PageHeaderHeading>
                <PageHeaderActions className="flex-wrap">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setPaletteOpen(true)}
                  >
                    Command palette
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    icon={<PlusIcon aria-hidden />}
                    onClick={handleDeploy}
                  >
                    Deploy release
                  </Button>
                </PageHeaderActions>
              </PageHeaderRow>
            </PageHeader>

            {renderActiveContent()}
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

export { ConsoleShell };

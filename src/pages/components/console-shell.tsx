import * as React from "react";
import {
  ChartLineUpIcon,
  CpuIcon,
  DatabaseIcon,
  GearSixIcon,
  GlobeIcon,
  HouseIcon,
  PlusIcon,
  RocketLaunchIcon,
  TerminalIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ConsoleShell,
  type ConsoleNavGroup,
  type ConsoleNavItem,
} from "@/components/ui/console-shell";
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
  StatCard,
  StatCardDelta,
  StatCardDescription,
  StatCardHeader,
  StatCardLabel,
  StatCardSparkline,
  StatCardValue,
} from "@/components/ui/stat-card";

const SAMPLE_NAV_GROUPS: ConsoleNavGroup[] = [
  {
    label: "Platform",
    items: [
      {
        id: "overview",
        label: "Overview",
        icon: <HouseIcon aria-hidden />,
        shortcut: "G O",
      },
      {
        id: "deployments",
        label: "Deployments",
        icon: <RocketLaunchIcon aria-hidden />,
        badge: "6",
        shortcut: "G D",
      },
      {
        id: "analytics",
        label: "Analytics",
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
        icon: <GlobeIcon aria-hidden />,
        shortcut: "G M",
      },
      {
        id: "logs",
        label: "Runtime Logs",
        icon: <TerminalIcon aria-hidden />,
        shortcut: "G L",
      },
    ],
  },
];

const SAMPLE_FOOTER_ITEMS: ConsoleNavItem[] = [
  {
    id: "settings",
    label: "Settings",
    icon: <GearSixIcon aria-hidden />,
    shortcut: "G S",
  },
];

const SAMPLE_KPIS = [
  {
    id: "requests",
    label: "Requests (24h)",
    value: "1.48M",
    delta: "+12.4%",
    trend: "up" as const,
    tone: "positive" as const,
    description: "Across 18 edge regions",
    sparkline: [82, 91, 88, 104, 118, 129, 142, 148],
    sparklineTone: "primary" as const,
  },
  {
    id: "latency",
    label: "P99 Latency",
    value: "18.4 ms",
    delta: "-3.1 ms",
    trend: "down" as const,
    tone: "positive" as const,
    description: "Global median 6.2 ms",
    sparkline: [24, 23, 22, 21, 20, 19.5, 19, 18.4],
    sparklineTone: "success" as const,
  },
  {
    id: "errors",
    label: "5xx Error Rate",
    value: "0.04%",
    delta: "-0.02%",
    trend: "down" as const,
    tone: "positive" as const,
    description: "SLA target < 0.10%",
    sparkline: [0.09, 0.08, 0.07, 0.06, 0.08, 0.05, 0.04, 0.04],
    sparklineTone: "info" as const,
  },
  {
    id: "deployments",
    label: "Deployments (7d)",
    value: "42",
    delta: "+6",
    trend: "up" as const,
    tone: "neutral" as const,
    description: "98.1% build success rate",
    sparkline: [4, 6, 5, 7, 8, 5, 7],
    sparklineTone: "primary" as const,
  },
];

const SAMPLE_SERVICES = [
  {
    name: "api-gateway",
    commit: "a3f91c2 · main",
    region: "Global",
    latency: "14 ms",
    status: "Live" as const,
    variant: "success" as const,
  },
  {
    name: "auth-worker",
    commit: "8d21e0b · main",
    region: "US East",
    latency: "9 ms",
    status: "Live" as const,
    variant: "success" as const,
  },
  {
    name: "billing-webhooks",
    commit: "c401ab9 · fix/retry-backoff",
    region: "EU West",
    latency: "32 ms",
    status: "Building" as const,
    variant: "info" as const,
  },
];

const customNavGroups: ConsoleNavGroup[] = [
  {
    label: "Core",
    items: [
      {
        id: "overview",
        label: "Overview",
        icon: <HouseIcon aria-hidden />,
        shortcut: "G O",
      },
      {
        id: "releases",
        label: "Releases",
        icon: <RocketLaunchIcon aria-hidden />,
        badge: "4",
        shortcut: "G R",
      },
      {
        id: "compute",
        label: "Compute Nodes",
        icon: <CpuIcon aria-hidden />,
        shortcut: "G C",
      },
    ],
  },
  {
    label: "Data & Edge",
    items: [
      {
        id: "databases",
        label: "Databases",
        icon: <DatabaseIcon aria-hidden />,
      },
      {
        id: "domains",
        label: "Edge Routes",
        icon: <GlobeIcon aria-hidden />,
      },
    ],
  },
];

function ConsoleShellHeroDemo() {
  const [activeNavId, setActiveNavId] = React.useState("overview");

  return (
    <ConsoleShell
      embedded
      workspaceName="acme-cloud"
      environment="Production"
      navGroups={SAMPLE_NAV_GROUPS}
      footerItems={SAMPLE_FOOTER_ITEMS}
      activeNavId={activeNavId}
      onNavSelect={(item) => setActiveNavId(item.id)}
    >
      <PageHeader>
        <PageHeaderRow className="flex-wrap gap-3">
          <PageHeaderHeading className="min-w-0">
            <PageHeaderTitle className="flex-wrap">
              <span>Overview</span>
              <Badge variant="info" className="font-normal">
                Production
              </Badge>
            </PageHeaderTitle>
            <PageHeaderDescription>
              Single-page application shell example. Sidebar links update active
              state while your router supplies page children.
            </PageHeaderDescription>
          </PageHeaderHeading>
          <PageHeaderActions className="flex-wrap">
            <Button variant="primary" size="sm" icon={<PlusIcon aria-hidden />}>
              Deploy release
            </Button>
          </PageHeaderActions>
        </PageHeaderRow>
      </PageHeader>

      <section
        aria-label="Key metrics"
        className="grid min-w-0 grid-cols-1 gap-3 @md:grid-cols-2 @4xl:grid-cols-4"
      >
        {SAMPLE_KPIS.map((kpi) => (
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
              tone={kpi.sparklineTone}
              height={28}
            />
            <StatCardDescription>{kpi.description}</StatCardDescription>
          </StatCard>
        ))}
      </section>

      <LayerCard>
        <LayerCard.Secondary className="justify-between gap-2">
          <h2 className="text-sm font-medium text-foreground">
            Active Edge Services
          </h2>
          <Badge appearance="dot" variant="success">
            3 healthy
          </Badge>
        </LayerCard.Secondary>
        <LayerCard.Primary className="gap-0 p-0">
          {SAMPLE_SERVICES.map((service, index) => (
            <div
              key={service.name}
              className={
                index < SAMPLE_SERVICES.length - 1
                  ? "flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3"
                  : "flex flex-wrap items-center justify-between gap-3 px-4 py-3"
              }
            >
              <div className="min-w-0">
                <div className="font-mono text-xs font-medium text-foreground">
                  {service.name}
                </div>
                <div className="font-mono text-[11px] text-muted-foreground">
                  {service.commit}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground">
                  {service.region}
                </span>
                <span className="font-mono text-xs text-foreground tabular-nums">
                  {service.latency}
                </span>
                <Badge appearance="dot" variant={service.variant}>
                  {service.status}
                </Badge>
              </div>
            </div>
          ))}
        </LayerCard.Primary>
      </LayerCard>
    </ConsoleShell>
  );
}

function ExpandedCustomConsoleDemo() {
  const [activeNavId, setActiveNavId] = React.useState("overview");

  return (
    <ConsoleShell
      embedded
      defaultSidebarOpen
      workspaceName="northstar-ops"
      environment="Staging"
      navGroups={customNavGroups}
      footerItems={SAMPLE_FOOTER_ITEMS}
      activeNavId={activeNavId}
      onNavSelect={(item) => setActiveNavId(item.id)}
      headerActions={
        <Button variant="secondary" size="sm">
          Invite
        </Button>
      }
    >
      <LayerCard>
        <LayerCard.Secondary className="justify-between gap-2">
          <h2 className="text-sm font-medium text-foreground">
            Route Canvas Slot
          </h2>
          <Badge variant="neutral">children</Badge>
        </LayerCard.Secondary>
        <LayerCard.Primary className="gap-2.5">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Mount your Next.js App Router{" "}
            <code className="font-mono text-xs text-foreground">children</code>{" "}
            or React Router{" "}
            <code className="font-mono text-xs text-foreground">
              &lt;Outlet /&gt;
            </code>{" "}
            directly inside{" "}
            <code className="font-mono text-xs text-foreground">
              ConsoleShell
            </code>
            . Pass{" "}
            <code className="font-mono text-xs text-foreground">
              renderNavLink
            </code>{" "}
            or{" "}
            <code className="font-mono text-xs text-foreground">href</code> on
            items to wire native client-side navigation.
          </p>
        </LayerCard.Primary>
      </LayerCard>
    </ConsoleShell>
  );
}

const doc: ComponentDoc = {
  slug: "console-shell",
  usage: `import { ConsoleShell, type ConsoleNavGroup } from "@/components/ui/console-shell";

export default function ConsoleLayout({
  navGroups,
  children,
}: {
  navGroups: ConsoleNavGroup[];
  children: React.ReactNode;
}) {
  return (
    <ConsoleShell
      workspaceName="acme-cloud"
      environment="Production"
      navGroups={navGroups}
      activeNavId="overview"
    >
      {children}
    </ConsoleShell>
  );
}`,
  hero: {
    title: "Developer Console Application Shell",
    description:
      "Lightweight, router-agnostic developer console shell composing a collapsible icon-rail Sidebar, top utility bar, ⌘K CommandPalette, and a children workspace canvas. Clicking sidebar items updates active highlight while keeping a single page.",
    layout: "flush",
    expandable: true,
    code: `import * as React from "react";
import { ConsoleShell, type ConsoleNavGroup } from "@/components/ui/console-shell";
import { LayerCard } from "@/components/ui/layer-card";

export function DeveloperConsoleLayout({
  navGroups,
  children,
}: {
  navGroups: ConsoleNavGroup[];
  children?: React.ReactNode;
}) {
  const [activeNavId, setActiveNavId] = React.useState("overview");

  return (
    <ConsoleShell
      embedded
      workspaceName="acme-cloud"
      environment="Production"
      navGroups={navGroups}
      activeNavId={activeNavId}
      onNavSelect={(item) => setActiveNavId(item.id)}
    >
      {children ?? (
        <LayerCard>
          <LayerCard.Secondary>Overview</LayerCard.Secondary>
          <LayerCard.Primary>Your dashboard route content.</LayerCard.Primary>
        </LayerCard>
      )}
    </ConsoleShell>
  );
}`,
    render: () => <ConsoleShellHeroDemo />,
  },
  examples: [
    {
      id: "expanded-custom-shell",
      title: "Expanded Sidebar & Custom Header Actions",
      description:
        "Supply custom navGroups, defaultSidebarOpen, and headerActions while rendering your route page directly through children.",
      layout: "flush",
      expandable: true,
      code: `import * as React from "react";
import { Button } from "@/components/ui/button";
import { ConsoleShell, type ConsoleNavGroup } from "@/components/ui/console-shell";

export function CustomConsoleShell({
  navGroups,
  children,
}: {
  navGroups: ConsoleNavGroup[];
  children: React.ReactNode;
}) {
  const [activeNavId, setActiveNavId] = React.useState("overview");

  return (
    <ConsoleShell
      embedded
      defaultSidebarOpen
      workspaceName="northstar-ops"
      environment="Staging"
      navGroups={navGroups}
      activeNavId={activeNavId}
      onNavSelect={(item) => setActiveNavId(item.id)}
      headerActions={<Button variant="secondary" size="sm">Invite</Button>}
    >
      {children}
    </ConsoleShell>
  );
}`,
      render: () => <ExpandedCustomConsoleDemo />,
    },
  ],
  exports: [
    "ConsoleShell",
    "ConsoleShellProps",
    "ConsoleNavGroup",
    "ConsoleNavItem",
    "ConsoleCommandAction",
    "ConsoleNavLinkRenderProps",
  ],
  api: [
    {
      name: "ConsoleShell",
      description:
        "Responsive developer console application shell with collapsible icon-rail sidebar, top utility bar, ⌘K command palette, and children workspace slot.",
      props: [
        {
          name: "workspaceName",
          type: "string",
          default: '"Workspace"',
          description:
            "Workspace name displayed in the sidebar header and top utility breadcrumb.",
        },
        {
          name: "workspaceIcon",
          type: "React.ReactNode",
          description:
            "Optional custom icon displayed inside the sidebar workspace badge.",
        },
        {
          name: "environment",
          type: "string",
          description:
            "Optional environment status badge displayed in the top utility bar.",
        },
        {
          name: "title",
          type: "string",
          description:
            "Explicit section title shown in the top utility bar. Defaults to the active nav item label.",
        },
        {
          name: "navGroups",
          type: "ConsoleNavGroup[]",
          default: "[]",
          description:
            "Grouped sidebar navigation sections. Items support href, isActive, badge, shortcut, and onClick.",
        },
        {
          name: "footerItems",
          type: "ConsoleNavItem[]",
          default: "[]",
          description:
            "Secondary navigation items rendered in the sidebar footer.",
        },
        {
          name: "activeNavId",
          type: "string",
          description:
            "Active navigation item ID (typically derived from your router pathname).",
        },
        {
          name: "onNavSelect",
          type: "(item: ConsoleNavItem) => void",
          description:
            "Optional callback fired when a nav item is clicked in the sidebar or selected via ⌘K.",
        },
        {
          name: "renderNavLink",
          type: "(item: ConsoleNavItem, props: ConsoleNavLinkRenderProps) => React.ReactNode",
          description:
            "Optional adapter for mounting Next.js Link or React Router Link on sidebar items.",
        },
        {
          name: "headerActions",
          type: "React.ReactNode",
          description:
            "Optional controls rendered in the top bar next to the ⌘K quick-jump button.",
        },
        {
          name: "commandActions",
          type: "ConsoleCommandAction[]",
          description:
            "Optional action commands listed under Actions inside the ⌘K Command Palette.",
        },
        {
          name: "children",
          type: "React.ReactNode",
          description: "Main workspace page content rendered inside SidebarInset.",
        },
        {
          name: "embedded",
          type: "boolean",
          default: "false",
          description:
            "Renders inside a bordered showcase frame without forcing full-viewport min-h-svh height and defaults global keyboard shortcuts off.",
        },
        {
          name: "defaultSidebarOpen",
          type: "boolean",
          default: "!embedded",
          description: "Initial expanded state of the desktop sidebar rail.",
        },
        {
          name: "enableShortcuts",
          type: "boolean",
          default: "!embedded",
          description:
            "Controls whether global ⌘B (sidebar toggle) and ⌘K (command palette) listeners are active.",
        },
      ],
    },
  ],
  notes: [
    "ConsoleShell is a pure application shell: it ships zero hardcoded mock navigation, charts, or tables, keeping installed dependencies minimal.",
    "Wire your router by setting activeNavId from usePathname() / useLocation() and passing href or renderNavLink on nav items.",
    "Set embedded={true} when displaying ConsoleShell inside documentation frames or previews so it avoids min-h-svh overflow and does not hijack global ⌘K / ⌘B shortcuts.",
    "Tapping a sidebar link on mobile automatically dismisses the overlay drawer.",
  ],
};

export default doc;

import * as React from "react";
import {
  CpuIcon,
  DatabaseIcon,
  GlobeIcon,
  HouseIcon,
  RocketLaunchIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ConsoleShell,
  DEFAULT_CONSOLE_DEPLOYMENTS,
  DEFAULT_CONSOLE_KPIS,
  DEFAULT_CONSOLE_TRAFFIC,
  type ConsoleNavGroup,
} from "@/components/ui/console-shell";
import { LayerCard } from "@/components/ui/layer-card";

const customNavGroups: ConsoleNavGroup[] = [
  {
    label: "Core",
    items: [
      {
        id: "overview",
        label: "Overview",
        description: "Cluster throughput, latency SLA, and live releases.",
        icon: <HouseIcon aria-hidden />,
        shortcut: "G O",
      },
      {
        id: "deployments",
        label: "Releases",
        description: "Searchable release history with status filtering.",
        icon: <RocketLaunchIcon aria-hidden />,
        shortcut: "G R",
      },
      {
        id: "compute",
        label: "Compute Nodes",
        description: "Custom consumer view rendered via the renderView prop.",
        icon: <CpuIcon aria-hidden />,
        shortcut: "G C",
      },
    ],
  },
  {
    label: "Data & Edge",
    items: [
      {
        id: "storage",
        label: "Databases",
        description: "Regional primary and read-replica clusters.",
        icon: <DatabaseIcon aria-hidden />,
      },
      {
        id: "domains",
        label: "Edge Routes",
        description: "Anycast TLS hostnames and routing rules.",
        icon: <GlobeIcon aria-hidden />,
      },
    ],
  },
];

function CustomViewConsoleDemo() {
  const [view, setView] = React.useState("compute");

  return (
    <ConsoleShell
      embedded
      workspaceName="northstar-ops"
      environment="Staging"
      navGroups={customNavGroups}
      activeView={view}
      onActiveViewChange={setView}
      renderView={(activeId) => {
        if (activeId !== "compute") return undefined;
        return (
          <LayerCard>
            <LayerCard.Secondary className="justify-between">
              <h2 className="text-sm font-medium text-foreground">
                Regional Compute Pool
              </h2>
              <Badge appearance="dot" variant="success">
                12 / 12 healthy
              </Badge>
            </LayerCard.Secondary>
            <LayerCard.Primary className="gap-3">
              <p className="text-sm text-muted-foreground">
                Pass a <code className="font-mono text-xs text-foreground">renderView</code>{" "}
                callback to mount your own route content inside the shell while
                keeping the built-in overview, deployments, and analytics views
                as fallbacks.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setView("overview")}
                >
                  Switch to Overview
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setView("deployments")}
                >
                  Inspect Releases
                </Button>
              </div>
            </LayerCard.Primary>
          </LayerCard>
        );
      }}
    />
  );
}

const doc: ComponentDoc = {
  slug: "console-shell",
  usage: `import { ConsoleShell } from "@/components/ui/console-shell";

export function DashboardPage() {
  return (
    <ConsoleShell
      workspaceName="acme-cloud"
      environment="Production"
    />
  );
}`,
  hero: {
    title: "Developer Console Shell",
    description:
      "Full-page responsive developer console composing a collapsible Sidebar, ⌘K CommandPalette, PageHeader, 4-up StatCard KPI row with sparklines, Recharts traffic AreaChart, and a searchable Deployments DataTable.",
    layout: "flush",
    expandable: true,
    code: `import { ConsoleShell } from "@/components/ui/console-shell";

export function DeveloperConsole() {
  return (
    <ConsoleShell
      embedded
      workspaceName="acme-cloud"
      environment="Production"
    />
  );
}`,
    render: () => (
      <ConsoleShell
        embedded
        workspaceName="acme-cloud"
        environment="Production"
      />
    ),
  },
  examples: [
    {
      id: "controlled-custom-view",
      title: "Controlled Navigation & Custom Views",
      description:
        "Supply custom navGroups, control activeView from your router, and return custom JSX from renderView while letting built-in views fall through.",
      layout: "flush",
      expandable: true,
      code: `import * as React from "react";
import { ConsoleShell, type ConsoleNavGroup } from "@/components/ui/console-shell";
import { LayerCard } from "@/components/ui/layer-card";

export function CustomRouteConsole({ navGroups }: { navGroups: ConsoleNavGroup[] }) {
  const [view, setView] = React.useState("compute");

  return (
    <ConsoleShell
      embedded
      workspaceName="northstar-ops"
      environment="Staging"
      navGroups={navGroups}
      activeView={view}
      onActiveViewChange={setView}
      renderView={(activeId) => {
        if (activeId !== "compute") return undefined;
        return (
          <LayerCard>
            <LayerCard.Secondary>Regional Compute Pool</LayerCard.Secondary>
            <LayerCard.Primary>Custom view content</LayerCard.Primary>
          </LayerCard>
        );
      }}
    />
  );
}`,
      render: () => <CustomViewConsoleDemo />,
    },
    {
      id: "deployments-focus",
      title: "Starting on Deployments View",
      description:
        "Pass defaultView=\"deployments\" along with custom KPIs, traffic, or deployment rows to open directly on the searchable DataTable view.",
      layout: "flush",
      expandable: true,
      code: `import {
  ConsoleShell,
  DEFAULT_CONSOLE_DEPLOYMENTS,
  DEFAULT_CONSOLE_KPIS,
  DEFAULT_CONSOLE_TRAFFIC,
} from "@/components/ui/console-shell";

export function DeploymentsConsole() {
  return (
    <ConsoleShell
      embedded
      defaultView="deployments"
      kpis={DEFAULT_CONSOLE_KPIS}
      traffic={DEFAULT_CONSOLE_TRAFFIC}
      deployments={DEFAULT_CONSOLE_DEPLOYMENTS}
    />
  );
}`,
      render: () => (
        <ConsoleShell
          embedded
          defaultView="deployments"
          kpis={DEFAULT_CONSOLE_KPIS}
          traffic={DEFAULT_CONSOLE_TRAFFIC}
          deployments={DEFAULT_CONSOLE_DEPLOYMENTS}
        />
      ),
    },
  ],
  exports: [
    "ConsoleShell",
    "DEFAULT_CONSOLE_KPIS",
    "DEFAULT_CONSOLE_TRAFFIC",
    "DEFAULT_CONSOLE_DEPLOYMENTS",
    "ConsoleShellProps",
    "ConsoleNavGroup",
    "ConsoleNavItem",
    "ConsoleKpi",
    "ConsoleTrafficPoint",
    "ConsoleDeployment",
    "ConsoleDeploymentStatus",
  ],
  api: [
    {
      name: "ConsoleShell",
      description:
        "Complete responsive console layout block with sidebar navigation, command palette quick-jump, KPI cards, timeseries AreaChart, and searchable deployments DataTable.",
      props: [
        {
          name: "workspaceName",
          type: "string",
          default: '"acme-cloud"',
          description:
            "Workspace name displayed in the sidebar header and top utility breadcrumb.",
        },
        {
          name: "environment",
          type: "string",
          default: '"Production"',
          description:
            "Environment status label displayed in the top bar and PageHeader badge.",
        },
        {
          name: "navGroups",
          type: "ConsoleNavGroup[]",
          description:
            "Grouped sidebar navigation sections. Defaults to Platform and Operations groups.",
        },
        {
          name: "activeView",
          type: "string",
          description:
            "Controlled active navigation view id (pairs with onActiveViewChange).",
        },
        {
          name: "defaultView",
          type: "string",
          default: '"overview"',
          description: "Initial active view id when uncontrolled.",
        },
        {
          name: "onActiveViewChange",
          type: "(viewId: string) => void",
          description:
            "Callback fired when the user switches views via the sidebar or CommandPalette.",
        },
        {
          name: "kpis",
          type: "ConsoleKpi[]",
          default: "DEFAULT_CONSOLE_KPIS",
          description:
            "Array of KPI metrics rendered inside the 4-column StatCard row.",
        },
        {
          name: "traffic",
          type: "ConsoleTrafficPoint[]",
          default: "DEFAULT_CONSOLE_TRAFFIC",
          description:
            "Timeseries points plotted in the Recharts AreaChart inside ChartContainer.",
        },
        {
          name: "deployments",
          type: "ConsoleDeployment[]",
          default: "DEFAULT_CONSOLE_DEPLOYMENTS",
          description:
            "Deployment rows rendered inside the searchable and sortable DataTable.",
        },
        {
          name: "onDeploy",
          type: "() => void",
          description:
            "Custom handler for the primary Deploy release button. When omitted, appends a simulated Building deployment row.",
        },
        {
          name: "renderView",
          type: "(viewId: string) => React.ReactNode",
          description:
            "Optional view renderer for custom routes; returning undefined falls back to the built-in console view.",
        },
        {
          name: "embedded",
          type: "boolean",
          default: "false",
          description:
            "Renders cleanly inside a bordered showcase frame without forcing full-viewport min-h-svh height and defaults global keyboard shortcuts off.",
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
    "Set embedded={true} when displaying ConsoleShell inside documentation frames, marketing previews, or split panes so it avoids min-h-svh overflow and does not hijack global ⌘K / ⌘B shortcuts.",
    "In full-page app mode (embedded={false}, the default), pressing ⌘K / Ctrl+K opens the quick-jump CommandPalette and ⌘B / Ctrl+B collapses the Sidebar into an icon rail with Base UI tooltips.",
    "Only one primary button (Deploy release) appears per view in keeping with Kumi's emphasis rule; secondary controls use the default secondary or ghost variants.",
    "All chart series, KPI deltas, sparklines, and status badges consume semantic CSS variables so light and dark themes work automatically with zero dark: classes.",
  ],
};

export default doc;

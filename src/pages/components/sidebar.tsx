import * as React from "react";
import {
  DatabaseIcon,
  GearSixIcon,
  GlobeIcon,
  HouseIcon,
  LightningIcon,
  ShieldCheckIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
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

const workspaceDescriptions: Record<string, string> = {
  overview: "Health summary, active deployments, and recent team activity across your workspace.",
  deployments: "Build logs, preview branches, and instant rollback controls for production services.",
  storage: "Managed buckets, database snapshots, and regional replication settings.",
  domains: "Custom hostnames, TLS certificates, and traffic routing rules.",
  security: "Access policies, rate-limit rules, and audit event streams.",
  settings: "Workspace members, API keys, and notification preferences.",
};

function SidebarWorkspaceDemo() {
  const [activeNav, setActiveNav] = React.useState("deployments");

  return (
    <div className="h-[380px] overflow-hidden rounded-lg">
      <SidebarProvider defaultOpen shortcut={false} className="h-full">
        <Sidebar collapsible="icon">
          <SidebarHeader className="flex-row items-center justify-between">
            <span className="truncate text-xs font-semibold tracking-tight group-data-[collapsible=icon]/sidebar:hidden">
              acme-studio
            </span>
            <SidebarTrigger />
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Platform</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    icon={<HouseIcon aria-hidden />}
                    tooltip="Overview"
                    isActive={activeNav === "overview"}
                    onClick={() => setActiveNav("overview")}
                  >
                    Overview
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    icon={<LightningIcon aria-hidden />}
                    tooltip="Deployments"
                    isActive={activeNav === "deployments"}
                    onClick={() => setActiveNav("deployments")}
                  >
                    Deployments
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    icon={<DatabaseIcon aria-hidden />}
                    tooltip="Storage"
                    isActive={activeNav === "storage"}
                    onClick={() => setActiveNav("storage")}
                  >
                    Storage
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>Network</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    icon={<GlobeIcon aria-hidden />}
                    tooltip="Domains"
                    isActive={activeNav === "domains"}
                    onClick={() => setActiveNav("domains")}
                  >
                    Domains
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    icon={<ShieldCheckIcon aria-hidden />}
                    tooltip="Security"
                    isActive={activeNav === "security"}
                    onClick={() => setActiveNav("security")}
                  >
                    Security
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  icon={<GearSixIcon aria-hidden />}
                  tooltip="Settings"
                  isActive={activeNav === "settings"}
                  onClick={() => setActiveNav("settings")}
                >
                  Settings
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>

        <SidebarInset className="p-4">
          <div className="flex items-center justify-between border-b border-border pb-2.5">
            <div className="flex items-center gap-2">
              <SidebarTrigger className="md:hidden" />
              <span className="text-sm font-semibold capitalize text-foreground">
                {activeNav}
              </span>
            </div>
            <Badge variant="info">Icon-rail collapsible</Badge>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            {workspaceDescriptions[activeNav]}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Click the sidebar toggle button or drag-rail edge to collapse into
            icon-only mode with hover tooltips. On narrow viewports, it opens as
            a Base UI Dialog drawer.
          </p>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

function SidebarFloatingDemo() {
  const [activeNav, setActiveNav] = React.useState("overview");

  return (
    <div className="h-[300px] overflow-hidden rounded-lg">
      <SidebarProvider defaultOpen shortcut={false} className="h-full bg-elevated">
        <Sidebar variant="floating" collapsible="offcanvas">
          <SidebarHeader className="flex-row items-center justify-between">
            <span className="text-xs font-semibold text-foreground">Floating Panel</span>
            <SidebarTrigger />
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    size="sm"
                    icon={<HouseIcon aria-hidden />}
                    isActive={activeNav === "overview"}
                    onClick={() => setActiveNav("overview")}
                  >
                    Overview
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    size="sm"
                    icon={<LightningIcon aria-hidden />}
                    isActive={activeNav === "deployments"}
                    onClick={() => setActiveNav("deployments")}
                  >
                    Deployments
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    size="sm"
                    icon={<GearSixIcon aria-hidden />}
                    isActive={activeNav === "settings"}
                    onClick={() => setActiveNav("settings")}
                  >
                    Settings
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="bg-transparent p-4">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <span className="text-sm font-semibold capitalize text-foreground">
              {activeNav}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            With <code className="font-mono text-foreground">variant=&quot;floating&quot;</code>{" "}
            and <code className="font-mono text-foreground">collapsible=&quot;offcanvas&quot;</code>,
            toggling the sidebar hides the entire panel smoothly instead of shrinking to an icon rail.
          </p>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

function SidebarRightSideDemo() {
  const [activeTab, setActiveTab] = React.useState("inspector");

  return (
    <div className="h-[260px] overflow-hidden rounded-lg">
      <SidebarProvider defaultOpen shortcut={false} className="h-full">
        <SidebarInset className="p-4">
          <div className="flex items-center justify-between border-b border-border pb-2.5">
            <span className="text-sm font-semibold text-foreground">Canvas Workspace</span>
            <SidebarTrigger />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Active right-side panel: <span className="font-medium capitalize text-foreground">{activeTab}</span>.
            Pass <code className="font-mono text-foreground">side=&quot;right&quot;</code> to dock an inspector
            or secondary drawer on the trailing edge.
          </p>
        </SidebarInset>
        <Sidebar side="right" collapsible="icon">
          <SidebarHeader className="flex-row items-center justify-between">
            <span className="truncate text-xs font-semibold group-data-[collapsible=icon]/sidebar:hidden">
              Inspector
            </span>
            <SidebarTrigger />
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  size="sm"
                  icon={<GlobeIcon aria-hidden />}
                  tooltip="Inspector"
                  isActive={activeTab === "inspector"}
                  onClick={() => setActiveTab("inspector")}
                >
                  Inspector
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  size="sm"
                  icon={<ShieldCheckIcon aria-hidden />}
                  tooltip="Permissions"
                  isActive={activeTab === "permissions"}
                  onClick={() => setActiveTab("permissions")}
                >
                  Permissions
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarRail />
        </Sidebar>
      </SidebarProvider>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "sidebar",
  usage: `import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";

export function Example() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <SidebarTrigger />
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>App</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive>Overview</SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>Main content</SidebarInset>
    </SidebarProvider>
  );
}`,
  hero: {
    title: "Collapsible Workspace Sidebar",
    description:
      "Responsive application rail supporting icon-only collapse with Base UI tooltips, draggable edge rail toggle, and automatic mobile drawer behavior below the breakpoint.",
    layout: "flush",
    expandable: true,
    code: `function SidebarWorkspaceDemo() {
  const [activeNav, setActiveNav] = React.useState("deployments");

  return (
    <div className="h-[380px] overflow-hidden rounded-lg">
      <SidebarProvider defaultOpen shortcut={false} className="h-full">
        <Sidebar collapsible="icon">
          <SidebarHeader className="flex-row items-center justify-between">
            <span className="truncate text-xs font-semibold group-data-[collapsible=icon]/sidebar:hidden">
              acme-studio
            </span>
            <SidebarTrigger />
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Platform</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    icon={<HouseIcon aria-hidden />}
                    tooltip="Overview"
                    isActive={activeNav === "overview"}
                    onClick={() => setActiveNav("overview")}
                  >
                    Overview
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    icon={<LightningIcon aria-hidden />}
                    tooltip="Deployments"
                    isActive={activeNav === "deployments"}
                    onClick={() => setActiveNav("deployments")}
                  >
                    Deployments
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  icon={<GearSixIcon aria-hidden />}
                  tooltip="Settings"
                  isActive={activeNav === "settings"}
                  onClick={() => setActiveNav("settings")}
                >
                  Settings
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>
        <SidebarInset className="p-4">
          <div className="text-sm font-semibold capitalize">{activeNav}</div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}`,
    render: () => <SidebarWorkspaceDemo />,
  },
  examples: [
    {
      id: "floating-offcanvas",
      title: "Floating & Off-Canvas Collapse",
      description:
        "Pair variant=\"floating\" with collapsible=\"offcanvas\" for a detached card rail that collapses completely out of view.",
      layout: "flush",
      code: `<SidebarProvider defaultOpen shortcut={false} className="h-full bg-elevated">
  <Sidebar variant="floating" collapsible="offcanvas">
    <SidebarHeader className="flex-row items-center justify-between">
      <span className="text-xs font-semibold">Floating Panel</span>
      <SidebarTrigger />
    </SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Workspace</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="sm" icon={<HouseIcon aria-hidden />} isActive>
              Overview
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
  <SidebarInset className="bg-transparent p-4">
    <SidebarTrigger />
  </SidebarInset>
</SidebarProvider>`,
      render: () => <SidebarFloatingDemo />,
    },
    {
      id: "right-side",
      title: "Right-Docked Inspector",
      description:
        "Use side=\"right\" to place a collapsible inspector rail on the trailing edge of a workspace.",
      layout: "flush",
      code: `<SidebarProvider defaultOpen shortcut={false} className="h-full">
  <SidebarInset className="p-4">
    <SidebarTrigger />
  </SidebarInset>
  <Sidebar side="right" collapsible="icon">
    <SidebarHeader className="flex-row items-center justify-between">
      <span className="truncate text-xs font-semibold group-data-[collapsible=icon]/sidebar:hidden">
        Inspector
      </span>
      <SidebarTrigger />
    </SidebarHeader>
    <SidebarContent>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="sm" icon={<GlobeIcon aria-hidden />} tooltip="Inspector" isActive>
            Inspector
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarContent>
    <SidebarRail />
  </Sidebar>
</SidebarProvider>`,
      render: () => <SidebarRightSideDemo />,
    },
  ],
  exports: [
    "SidebarProvider",
    "Sidebar",
    "SidebarHeader",
    "SidebarContent",
    "SidebarFooter",
    "SidebarGroup",
    "SidebarGroupLabel",
    "SidebarMenu",
    "SidebarMenuItem",
    "SidebarMenuButton",
    "SidebarTrigger",
    "SidebarRail",
    "SidebarInset",
    "useSidebar",
    "sidebarMenuButtonVariants",
  ],
  api: [
    {
      name: "SidebarProvider",
      description:
        "Manages desktop expanded/collapsed state, responsive mobile drawer detection, tooltip provider, and optional ⌘B / Ctrl+B keyboard shortcut.",
      props: [
        {
          name: "defaultOpen",
          type: "boolean",
          default: "true",
          description: "Initial desktop expanded state when uncontrolled.",
        },
        {
          name: "open",
          type: "boolean",
          description: "Controlled desktop open state.",
        },
        {
          name: "onOpenChange",
          type: "(open: boolean) => void",
          description: "Called whenever desktop open state changes.",
        },
        {
          name: "mobileBreakpoint",
          type: "number",
          default: "768",
          description: "Viewport width in pixels below which Sidebar renders as a mobile drawer.",
        },
        {
          name: "shortcut",
          type: "boolean",
          default: "true",
          description: "Enables the global ⌘B / Ctrl+B toggle shortcut.",
        },
      ],
    },
    {
      name: "Sidebar",
      description:
        "Renders a collapsible desktop <aside> or a Base UI Dialog drawer on mobile viewports.",
      props: [
        {
          name: "side",
          type: '"left" | "right"',
          default: '"left"',
          description: "Edge to which the sidebar and mobile drawer dock.",
        },
        {
          name: "variant",
          type: '"sidebar" | "floating" | "inset"',
          default: '"sidebar"',
          description: "Visual framing style for the desktop panel.",
        },
        {
          name: "collapsible",
          type: '"icon" | "offcanvas" | "none"',
          default: '"icon"',
          description: "Collapse behavior: shrink to 3rem icon rail, slide fully hidden, or stay fixed.",
        },
      ],
    },
    {
      name: "SidebarMenuButton",
      description:
        "Navigation button with active state, leading icon slot, and automatic Base UI Tooltip when collapsed to icon-rail mode.",
      props: [
        {
          name: "size",
          type: '"sm" | "base"',
          default: '"base"',
          description: "Button height and text density (h-7 vs h-8).",
        },
        {
          name: "isActive",
          type: "boolean",
          default: "false",
          description: "Highlights the item and sets aria-current=\"page\".",
        },
        {
          name: "tooltip",
          type: "string",
          description: "Tooltip text displayed to the right when collapsed on desktop.",
        },
        {
          name: "icon",
          type: "React.ReactNode",
          description: "Leading icon rendered before the label.",
        },
      ],
    },
    {
      name: "useSidebar",
      description:
        "Hook returning { state, open, setOpen, openMobile, setOpenMobile, isMobile, toggleSidebar } from the nearest SidebarProvider.",
      props: [],
    },
  ],
  notes: [
    "Pass `shortcut={false}` on embedded or secondary sidebars so only your primary application shell responds to `⌘B` / `Ctrl+B`.",
    "Below `mobileBreakpoint` (768px by default), Sidebar switches to `@base-ui/react/dialog` with focus trapping, Escape dismissal, and a close button.",
    "When `collapsible=\"icon\"` and collapsed on desktop, SidebarMenuButton visually hides its label with `sr-only` (keeping it accessible to screen readers) and wraps the trigger in a Base UI Tooltip when `tooltip` is provided.",
    "Customize panel widths via CSS custom properties `--sidebar-width` (default `15rem`) and `--sidebar-width-icon` (default `3rem`) on `SidebarProvider`.",
  ],
};

export default doc;

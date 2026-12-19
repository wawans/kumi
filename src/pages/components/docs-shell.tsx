import * as React from "react";
import {
  BookOpenIcon,
  CodeIcon,
  CubeIcon,
  LayoutIcon,
  PaletteIcon,
  RocketLaunchIcon,
  SlidersHorizontalIcon,
  SparkleIcon,
  StackIcon,
  TerminalIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  CodeHighlighted,
  ShikiProvider,
} from "@/components/ui/code-highlighted";
import {
  DocsShell,
  type DocsShellNavGroup,
  type DocsShellTocItem,
} from "@/components/ui/docs-shell";
import { LayerCard } from "@/components/ui/layer-card";
import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header";

const SAMPLE_DOCS_NAV_GROUPS: DocsShellNavGroup[] = [
  {
    id: "getting-started",
    label: "Getting Started",
    collapsible: false,
    defaultOpen: true,
    items: [
      {
        id: "overview",
        title: "Overview",
        badge: "Guide",
        icon: <BookOpenIcon aria-hidden />,
        shortcut: "G O",
      },
      {
        id: "installation",
        title: "Installation",
        badge: "CLI",
        icon: <TerminalIcon aria-hidden />,
        shortcut: "G I",
      },
      {
        id: "design-tokens",
        title: "Design Tokens",
        badge: "Tokens",
        icon: <PaletteIcon aria-hidden />,
        shortcut: "G T",
      },
    ],
  },
  {
    id: "components",
    label: "Components",
    collapsible: true,
    defaultOpen: true,
    items: [
      {
        id: "buttons-and-forms",
        title: "Buttons & Forms",
        icon: <SlidersHorizontalIcon aria-hidden />,
      },
      {
        id: "overlays-and-sheets",
        title: "Overlays & Sheets",
        icon: <StackIcon aria-hidden />,
      },
    ],
  },
  {
    id: "blocks",
    label: "Full-Page Blocks",
    collapsible: true,
    defaultOpen: true,
    items: [
      {
        id: "docs-shell-guide",
        title: "Docs Shell",
        badge: "Block",
        icon: <LayoutIcon aria-hidden />,
      },
      {
        id: "console-shell-guide",
        title: "Console Shell",
        badge: "Block",
        icon: <CubeIcon aria-hidden />,
      },
    ],
  },
];

const HERO_TOC: DocsShellTocItem[] = [
  { id: "docs-demo-architecture", title: "Layered Architecture" },
  { id: "docs-demo-quick-start", title: "Quick Start" },
  { id: "docs-demo-router", title: "Router Integration" },
];

const HERO_SPECS = [
  { label: "Primitives", value: "@base-ui/react", mono: true },
  { label: "Styling", value: "Tailwind CSS v4 · OKLCH tokens", mono: false },
  { label: "Icons", value: "@phosphor-icons/react", mono: true },
  { label: "Theming", value: ".dark class · zero dark: overrides", mono: false },
];

const customDocsNavGroups: DocsShellNavGroup[] = [
  {
    id: "handbook",
    label: "Handbook",
    collapsible: false,
    items: [
      {
        id: "intro",
        title: "Introduction",
        badge: "Guide",
        icon: <BookOpenIcon aria-hidden />,
        shortcut: "G I",
      },
    ],
  },
  {
    id: "reference",
    label: "Reference",
    collapsible: true,
    defaultOpen: true,
    items: [
      {
        id: "sdk-api",
        title: "SDK Reference",
        badge: "v2",
        icon: <CodeIcon aria-hidden />,
      },
      {
        id: "releases",
        title: "Release Notes",
        icon: <RocketLaunchIcon aria-hidden />,
      },
    ],
  },
];

function DocsShellHeroDemo() {
  const [activeNavId, setActiveNavId] = React.useState("overview");

  return (
    <DocsShell
      embedded
      brandName="Kumi Docs"
      version="v0.4.0"
      subtitle="@kumi · documentation"
      footerLabel="Base UI · Tailwind v4"
      navGroups={SAMPLE_DOCS_NAV_GROUPS}
      activeNavId={activeNavId}
      onNavSelect={(item) => setActiveNavId(item.id)}
      toc={HERO_TOC}
      nextPage={{
        title: "Installation",
        onClick: () => setActiveNavId("installation"),
      }}
    >
      <PageHeader>
        <PageHeaderRow className="flex-wrap gap-2">
          <PageHeaderHeading className="min-w-0">
            <PageHeaderTitle className="flex-wrap">
              <span>Overview</span>
              <Badge variant="neutral" className="font-normal">
                Guide
              </Badge>
            </PageHeaderTitle>
            <PageHeaderDescription>
              Single-page documentation shell example. Sidebar links keep active
              state in sync while your router or MDX layout supplies children.
            </PageHeaderDescription>
          </PageHeaderHeading>
        </PageHeaderRow>
      </PageHeader>

      <section
        id="docs-demo-architecture"
        className="flex min-w-0 scroll-mt-16 flex-col gap-3"
      >
        <h2 className="text-sm font-semibold tracking-tight text-foreground">
          Layered Architecture
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Kumi separates elevation into semantic OKLCH surfaces so dense
          documentation and consoles communicate hierarchy with 1px hairlines
          instead of heavy shadows.
        </p>
        <Alert variant="info" title="Application shell only">
          DocsShell renders only layout chrome — sidebar, breadcrumbs, search,
          theme toggle, TOC rail, and pager slots — with zero bundled CMS or
          syntax-highlighter overhead.
        </Alert>
        <LayerCard>
          <LayerCard.Secondary className="justify-between">
            <span className="text-xs font-medium text-foreground">
              Stack Summary
            </span>
            <span className="text-[11px] text-muted-foreground">4 entries</span>
          </LayerCard.Secondary>
          <LayerCard.Primary className="gap-0 p-0">
            {HERO_SPECS.map((spec, idx) => (
              <div
                key={spec.label}
                className={
                  idx < HERO_SPECS.length - 1
                    ? "flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2.5 text-xs"
                    : "flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs"
                }
              >
                <span className="font-mono text-foreground">{spec.label}</span>
                <span
                  className={
                    spec.mono
                      ? "font-mono text-foreground"
                      : "text-muted-foreground"
                  }
                >
                  {spec.value}
                </span>
              </div>
            ))}
          </LayerCard.Primary>
        </LayerCard>
      </section>

      <section
        id="docs-demo-quick-start"
        className="flex min-w-0 scroll-mt-16 flex-col gap-3"
      >
        <h2 className="text-sm font-semibold tracking-tight text-foreground">
          Quick Start
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Install the shell into your repository and wrap your documentation
          routes directly with children.
        </p>
        <ShikiProvider languages={["bash"]}>
          <CodeHighlighted
            title="Terminal"
            lang="bash"
            showCopyButton
            code={`pnpm dlx shadcn@latest add @kumi/theme
pnpm dlx shadcn@latest add @kumi/docs-shell`}
          />
        </ShikiProvider>
      </section>

      <section
        id="docs-demo-router"
        className="flex min-w-0 scroll-mt-16 flex-col gap-3"
      >
        <h2 className="text-sm font-semibold tracking-tight text-foreground">
          Router Integration
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Pass <code className="font-mono text-xs text-foreground">href</code>{" "}
          or{" "}
          <code className="font-mono text-xs text-foreground">
            renderNavLink
          </code>{" "}
          to connect sidebar items to Next.js App Router, React Router, or
          Astro, and pass{" "}
          <code className="font-mono text-xs text-foreground">toc</code>{" "}
          headings from your MDX compiler.
        </p>
      </section>
    </DocsShell>
  );
}

function ExpandedDarkDocsShellDemo() {
  const [activeNavId, setActiveNavId] = React.useState("intro");

  return (
    <DocsShell
      embedded
      defaultSidebarOpen
      defaultTheme="dark"
      brandName="Acme Handbook"
      version="v2.4"
      subtitle="Internal engineering docs"
      footerLabel="Powered by Kumi"
      navGroups={customDocsNavGroups}
      activeNavId={activeNavId}
      onNavSelect={(item) => setActiveNavId(item.id)}
      toc={[
        { id: "handbook-overview", title: "Layout Ownership" },
        { id: "handbook-theming", title: "Scoped Dark Theme" },
      ]}
      nextPage={{
        title: "SDK Reference",
        onClick: () => setActiveNavId("sdk-api"),
      }}
    >
      <PageHeader>
        <PageHeaderRow className="flex-wrap gap-2">
          <PageHeaderHeading className="min-w-0">
            <PageHeaderTitle>Introduction</PageHeaderTitle>
            <PageHeaderDescription>
              Expanded sidebar layout with scoped dark mode rendered cleanly via
              children.
            </PageHeaderDescription>
          </PageHeaderHeading>
        </PageHeaderRow>
      </PageHeader>

      <LayerCard id="handbook-overview">
        <LayerCard.Secondary className="justify-between">
          <span className="flex items-center gap-1.5 text-xs font-medium text-foreground">
            <SparkleIcon
              className="size-3.5 text-muted-foreground"
              aria-hidden
            />
            Direct Children Composition
          </span>
          <Badge variant="info">children</Badge>
        </LayerCard.Secondary>
        <LayerCard.Primary className="gap-2.5">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Render MDX articles, interactive component previews, or OpenAPI
            explorers directly as{" "}
            <code className="font-mono text-xs text-foreground">children</code>{" "}
            inside{" "}
            <code className="font-mono text-xs text-foreground">DocsShell</code>{" "}
            while keeping search, breadcrumbs, TOC, and pagination consistent.
          </p>
        </LayerCard.Primary>
      </LayerCard>

      <section id="handbook-theming" className="flex flex-col gap-2">
        <h2 className="text-sm font-semibold text-foreground">
          Scoped Dark Theme
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Toggling the top-bar theme button applies{" "}
          <code className="font-mono text-xs text-foreground">.dark</code>{" "}
          strictly to the DocsShell container, leaving the surrounding page
          untouched.
        </p>
      </section>
    </DocsShell>
  );
}

const doc: ComponentDoc = {
  slug: "docs-shell",
  usage: `import { DocsShell, type DocsShellNavGroup } from "@/components/ui/docs-shell";

export default function DocsLayout({
  navGroups,
  children,
}: {
  navGroups: DocsShellNavGroup[];
  children: React.ReactNode;
}) {
  return (
    <DocsShell
      brandName="Acme Docs"
      version="v1.0.0"
      navGroups={navGroups}
      activeNavId="overview"
    >
      {children}
    </DocsShell>
  );
}`,
  hero: {
    title: "Documentation Application Shell",
    layout: "flush",
    expandable: true,
    description:
      "Router-agnostic documentation application shell composing collapsible Sidebar groups, sticky Breadcrumbs topbar, ⌘K CommandPalette, scoped light/dark theme toggle, children article canvas, TableOfContents rail, and Prev/Next slots.",
    code: `import * as React from "react";
import { DocsShell, type DocsShellNavGroup } from "@/components/ui/docs-shell";

export function DocsLayout({
  navGroups,
  children,
}: {
  navGroups: DocsShellNavGroup[];
  children: React.ReactNode;
}) {
  const [activeNavId, setActiveNavId] = React.useState("overview");

  return (
    <DocsShell
      embedded
      brandName="Kumi Docs"
      version="v0.4.0"
      navGroups={navGroups}
      activeNavId={activeNavId}
      onNavSelect={(item) => setActiveNavId(item.id)}
      toc={[
        { id: "architecture", title: "Layered Architecture" },
        { id: "quick-start", title: "Quick Start" },
      ]}
    >
      {children}
    </DocsShell>
  );
}`,
    render: () => <DocsShellHeroDemo />,
  },
  examples: [
    {
      id: "expanded-dark-shell",
      title: "Expanded Sidebar & Scoped Dark Theme",
      layout: "flush",
      expandable: true,
      description:
        "Pass defaultSidebarOpen and defaultTheme=\"dark\" with custom navGroups to keep the sidebar open by default while scoping dark mode inside the shell.",
      code: `import * as React from "react";
import { DocsShell, type DocsShellNavGroup } from "@/components/ui/docs-shell";

export function HandbookLayout({
  navGroups,
  children,
}: {
  navGroups: DocsShellNavGroup[];
  children: React.ReactNode;
}) {
  const [activeNavId, setActiveNavId] = React.useState("intro");

  return (
    <DocsShell
      embedded
      defaultSidebarOpen
      defaultTheme="dark"
      brandName="Acme Handbook"
      version="v2.4"
      navGroups={navGroups}
      activeNavId={activeNavId}
      onNavSelect={(item) => setActiveNavId(item.id)}
    >
      {children}
    </DocsShell>
  );
}`,
      render: () => <ExpandedDarkDocsShellDemo />,
    },
  ],
  exports: [
    "DocsShell",
    "DocsShellProps",
    "DocsShellNavGroup",
    "DocsShellNavItem",
    "DocsShellBreadcrumbItem",
    "DocsShellTocItem",
    "DocsShellPagerLink",
    "DocsShellNavLinkRenderProps",
    "DocsShellTheme",
  ],
  api: [
    {
      name: "DocsShell",
      description:
        "Documentation application shell with collapsible sidebar groups, breadcrumbs topbar, ⌘K search palette, scoped theme toggle, children article canvas, TableOfContents rail, and Prev/Next pager slots.",
      props: [
        {
          name: "brandName",
          type: "string",
          default: '"Docs"',
          description: "Brand title rendered in the sidebar header.",
        },
        {
          name: "brandIcon / brandHref / onBrandClick",
          type: "React.ReactNode / string / handler",
          description:
            "Optional custom brand icon, link destination, and click handler for the sidebar brand header.",
        },
        {
          name: "version",
          type: "string",
          description:
            "Optional version badge rendered beside the brand name and in the sidebar footer.",
        },
        {
          name: "subtitle",
          type: "string",
          description:
            "Secondary descriptor rendered under the brand name in the sidebar header.",
        },
        {
          name: "footerLabel",
          type: "string",
          description: "Optional caption displayed in the sidebar footer.",
        },
        {
          name: "navGroups",
          type: "DocsShellNavGroup[]",
          default: "[]",
          description:
            "Categorized navigation groups powering the sidebar, default breadcrumbs, and ⌘K search palette.",
        },
        {
          name: "activeNavId",
          type: "string",
          description:
            "Active navigation item ID (typically derived from your router pathname).",
        },
        {
          name: "onNavSelect",
          type: "(item: DocsShellNavItem, group: DocsShellNavGroup) => void",
          description:
            "Optional callback fired when a nav item is clicked in the sidebar or selected via ⌘K.",
        },
        {
          name: "renderNavLink",
          type: "(item: DocsShellNavItem, props: DocsShellNavLinkRenderProps) => React.ReactNode",
          description:
            "Optional adapter for mounting Next.js Link or React Router Link on sidebar items.",
        },
        {
          name: "breadcrumbs",
          type: "DocsShellBreadcrumbItem[]",
          description:
            "Optional custom breadcrumb trail. Defaults to Docs / <ActiveGroup> / <ActiveItem>.",
        },
        {
          name: "toc / activeTocId / onTocSelect",
          type: "DocsShellTocItem[] / string / (id: string) => void",
          description:
            "Optional right-hand Table of Contents headings with active highlight and smooth anchor scroll.",
        },
        {
          name: "prevPage / nextPage",
          type: "DocsShellPagerLink | null",
          description:
            "Optional Previous and Next navigation cards rendered below children.",
        },
        {
          name: "showThemeToggle / theme / defaultTheme / onThemeChange",
          type: 'boolean / "light" | "dark"',
          default: 'true / "light"',
          description:
            "Controls the scoped local .dark theme toggle strictly inside the DocsShell container.",
        },
        {
          name: "children",
          type: "React.ReactNode",
          description:
            "Documentation page content rendered in the main article column.",
        },
        {
          name: "embedded / defaultSidebarOpen / enableShortcuts",
          type: "boolean",
          default: "false / !embedded / !embedded",
          description:
            "Showcase container framing, initial sidebar state, and global ⌘K / ⌘B shortcut listeners.",
        },
      ],
    },
  ],
  notes: [
    "DocsShell is a pure application shell: it renders layout chrome around children without bundling mock navigation trees, a CMS, or a Shiki syntax highlighter.",
    "Container queries (@container on SidebarInset) scale breadcrumbs, topbar search controls, pagination cards, and the right-hand TableOfContents cleanly inside both full viewports and narrow /blocks preview frames.",
    "Toggling light/dark mode applies .dark strictly to the DocsShell container so embedded previews never mutate document.documentElement.",
    "Connect your router via href or renderNavLink on nav items, and derive activeNavId from your current route pathname.",
  ],
};

export default doc;

import * as React from "react";
import {
  BookOpenIcon,
  CodeIcon,
  RocketLaunchIcon,
  SparkleIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DEFAULT_DOCS_NAV_GROUPS,
  DocsShell,
  type DocsShellNavGroup,
} from "@/components/ui/docs-shell";
import { LayerCard } from "@/components/ui/layer-card";

const customDocsNavGroups: DocsShellNavGroup[] = [
  {
    id: "handbook",
    label: "Handbook",
    collapsible: false,
    pages: [
      {
        id: "intro",
        title: "Introduction",
        group: "Handbook",
        description:
          "Custom knowledge-base route rendered with DocsShell's renderPage slot and scoped dark mode.",
        badge: "Custom",
        icon: <BookOpenIcon aria-hidden />,
        shortcut: "G I",
        sections: [
          {
            id: "why-docs-shell",
            title: "Why DocsShell",
            body: "Keep sidebar search, breadcrumbs, theme switching, and pagination consistent across every guide while injecting your own MDX or custom React components.",
          },
          {
            id: "next-steps",
            title: "Next Steps",
            body: "Explore the API Reference or Changelog entries from the sidebar, command palette, or bottom pagination cards.",
          },
        ],
      },
    ],
  },
  {
    id: "reference",
    label: "Reference",
    collapsible: true,
    defaultOpen: true,
    pages: [
      {
        id: "sdk-api",
        title: "SDK Reference",
        group: "Reference",
        description: "Typed client methods, retries, and webhook signatures.",
        badge: "v2",
        icon: <CodeIcon aria-hidden />,
        sections: [
          {
            id: "client-init",
            title: "Client Initialization",
            body: "Create a single shared client instance per worker process.",
            code: {
              title: "client.ts",
              lang: "tsx",
              value: `import { createClient } from "@acme/sdk";

export const client = createClient({
  region: "eu-central-1",
  retries: 3,
});`,
            },
          },
        ],
      },
      {
        id: "releases",
        title: "Release Notes",
        group: "Reference",
        description: "Recent platform milestones and migration guides.",
        icon: <RocketLaunchIcon aria-hidden />,
        sections: [
          {
            id: "latest-release",
            title: "v2.4 Highlights",
            body: "Added container-responsive docs shells, automatic TOC scroll pinning, and scoped dark theme previews.",
          },
        ],
      },
    ],
  },
];

function CustomDocsShellDemo() {
  const [pageId, setPageId] = React.useState("intro");

  return (
    <DocsShell
      embedded
      defaultTheme="dark"
      brandName="Acme Handbook"
      version="v2.4"
      subtitle="Internal engineering docs"
      footerLabel="Powered by Kumi"
      navGroups={customDocsNavGroups}
      activePageId={pageId}
      onActivePageChange={setPageId}
      renderPage={(page) => {
        if (page.id !== "intro") return undefined;
        return (
          <LayerCard>
            <LayerCard.Secondary className="justify-between">
              <span className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                <SparkleIcon
                  className="size-3.5 text-muted-foreground"
                  aria-hidden
                />
                Custom Route Content
              </span>
              <Badge variant="info">renderPage</Badge>
            </LayerCard.Secondary>
            <LayerCard.Primary className="gap-3">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Pass a{" "}
                <code className="font-mono text-xs text-foreground">
                  renderPage
                </code>{" "}
                callback to mount MDX articles, interactive sandboxes, or live
                API explorers inside the shell while keeping built-in search,
                breadcrumbs, TOC, and pagination active.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => setPageId("sdk-api")}
                >
                  Open SDK Reference
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setPageId("releases")}
                >
                  View Release Notes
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
  slug: "docs-shell",
  usage: `import { DocsShell } from "@/components/ui/docs-shell";

export default function DocsLayoutPage() {
  return (
    <DocsShell
      brandName="Acme Docs"
      version="v1.0.0"
      subtitle="Component & API reference"
    />
  );
}`,
  hero: {
    layout: "flush",
    description:
      "Full-page documentation and showcase shell modeled on Kumi's own docs app. Composes collapsible Sidebar groups, sticky Breadcrumbs topbar, CommandPalette search, scoped light/dark toggle, Shiki code blocks, right-hand TableOfContents, and Prev/Next article pagination.",
    code: `import { DocsShell } from "@/components/ui/docs-shell";

export function DocsShowcase() {
  return <DocsShell embedded />;
}`,
    render: () => <DocsShell embedded />,
  },
  examples: [
    {
      id: "expanded-sidebar",
      title: "Expanded Sidebar Showcase",
      layout: "flush",
      description:
        "Pass defaultSidebarOpen to display the categorized collapsible sidebar navigation and item counts open by default on wide containers.",
      code: `import { DocsShell } from "@/components/ui/docs-shell";

export function ExpandedDocsShell() {
  return (
    <DocsShell
      embedded
      defaultSidebarOpen
      defaultActivePageId="docs-shell-guide"
    />
  );
}`,
      render: () => (
        <DocsShell
          embedded
          defaultSidebarOpen
          defaultActivePageId="docs-shell-guide"
        />
      ),
    },
    {
      id: "custom-page-renderer",
      title: "Custom Content & Scoped Dark Theme",
      layout: "flush",
      description:
        "Provide custom navGroups, defaultTheme=\"dark\", and a renderPage override to mount MDX or interactive pages while scoping dark mode strictly inside the shell.",
      code: `import * as React from "react";
import { DocsShell, type DocsShellNavGroup } from "@/components/ui/docs-shell";
import { LayerCard } from "@/components/ui/layer-card";
import { Button } from "@/components/ui/button";

export function CustomHandbook({ navGroups }: { navGroups: DocsShellNavGroup[] }) {
  const [pageId, setPageId] = React.useState("intro");

  return (
    <DocsShell
      embedded
      defaultTheme="dark"
      brandName="Acme Handbook"
      version="v2.4"
      navGroups={navGroups}
      activePageId={pageId}
      onActivePageChange={setPageId}
      renderPage={(page) =>
        page.id === "intro" ? (
          <LayerCard>
            <LayerCard.Secondary>Custom Route Content</LayerCard.Secondary>
            <LayerCard.Primary>
              <p className="text-sm text-muted-foreground">
                Drop in MDX or live demos while keeping DocsShell chrome.
              </p>
              <Button size="sm" variant="primary" onClick={() => setPageId("sdk-api")}>
                Open SDK Reference
              </Button>
            </LayerCard.Primary>
          </LayerCard>
        ) : undefined
      }
    />
  );
}`,
      render: () => <CustomDocsShellDemo />,
    },
  ],
  exports: ["DocsShell", "DEFAULT_DOCS_NAV_GROUPS"],
  api: [
    {
      name: "DocsShell",
      description:
        "Complete documentation and component showcase shell with collapsible sidebar navigation, breadcrumbs, command palette search, scoped theme toggle, article view, right-hand TableOfContents, and pagination.",
      props: [
        {
          name: "brandName",
          type: "string",
          default: '"Kumi Docs"',
          description: "Brand title rendered in the sidebar header.",
        },
        {
          name: "version",
          type: "string",
          default: '"v0.4.0"',
          description: "Optional version badge rendered beside the brand name and in the sidebar footer.",
        },
        {
          name: "subtitle",
          type: "string",
          default: '"@kumi · interactive showcase"',
          description: "Secondary descriptor under the brand name in the sidebar header.",
        },
        {
          name: "footerLabel",
          type: "string",
          default: '"Base UI · Tailwind v4"',
          description: "Caption displayed in the sidebar footer.",
        },
        {
          name: "navGroups",
          type: "DocsShellNavGroup[]",
          default: "DEFAULT_DOCS_NAV_GROUPS",
          description: "Ordered navigation groups and documentation pages powering sidebar, breadcrumbs, search palette, and pagination.",
        },
        {
          name: "activePageId",
          type: "string",
          description: "Controlled active page ID.",
        },
        {
          name: "defaultActivePageId",
          type: "string",
          default: '"overview"',
          description: "Initial active page ID when uncontrolled.",
        },
        {
          name: "onActivePageChange",
          type: "(pageId: string) => void",
          description: "Fired when navigating via sidebar, search palette, breadcrumbs, or prev/next cards.",
        },
        {
          name: "renderPage",
          type: "(page: DocsShellPage) => React.ReactNode | undefined",
          description: "Optional custom page body renderer; return undefined to use the built-in structured sections view.",
        },
        {
          name: "theme / defaultTheme / onThemeChange",
          type: '"light" | "dark"',
          default: '"light"',
          description: "Controlled or uncontrolled local .dark theme state scoped strictly to the DocsShell container.",
        },
        {
          name: "embedded",
          type: "boolean",
          default: "false",
          description: "Renders inside a bounded rounded container with collapsed default sidebar and disabled global ⌘K/⌘B listeners.",
        },
        {
          name: "defaultSidebarOpen",
          type: "boolean",
          default: "!embedded",
          description: "Initial expanded state of the desktop sidebar.",
        },
        {
          name: "enableShortcuts",
          type: "boolean",
          default: "!embedded",
          description: "Controls whether global ⌘K (command palette) and ⌘B (sidebar toggle) hotkeys are attached.",
        },
      ],
    },
    {
      name: "DocsShellNavGroup / DocsShellPage / DocsShellTocSection",
      description:
        "Typed data structures exported for defining custom documentation trees, callouts, spec tables, and Shiki code blocks.",
      props: [
        {
          name: "DocsShellNavGroup",
          type: "{ id, label, collapsible?, defaultOpen?, pages: DocsShellPage[] }",
          description: "Sidebar navigation section; set collapsible: false for top primary links.",
        },
        {
          name: "DocsShellPage",
          type: "{ id, title, group, description, badge?, icon?, shortcut?, sections: DocsShellTocSection[] }",
          description: "Individual documentation page entry.",
        },
        {
          name: "DocsShellTocSection",
          type: "{ id, title, body, code?, callout?, specs? }",
          description: "Structured article section automatically indexed into the right-hand TableOfContents.",
        },
      ],
    },
  ],
  notes: [
    "Modeled directly on Kumi's own docs showcase layout, but completely decoupled from any router or app context so it installs cleanly into Vite or Next.js projects.",
    "Container queries (@container on SidebarInset) scale breadcrumbs, topbar search controls, pagination cards, and the right-hand TableOfContents cleanly inside both full viewports and narrow /blocks preview frames.",
    "Toggling light/dark mode inside DocsShell applies the .dark class strictly to the shell container, so embedded previews never alter the host page's theme.",
    "Global ⌘K and ⌘B keyboard listeners are disabled automatically when embedded={true}; click-to-open remains active in all modes.",
    `Exported default showcase tree includes ${DEFAULT_DOCS_NAV_GROUPS.reduce((sum, g) => sum + g.pages.length, 0)} interactive sample pages ready for immediate prototyping.`,
  ],
};

export default doc;

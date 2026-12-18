"use client";

import * as React from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CodeIcon,
  CubeIcon,
  LayoutIcon,
  MagnifyingGlassIcon,
  MoonIcon,
  PaletteIcon,
  SlidersHorizontalIcon,
  StackIcon,
  SunIcon,
  TerminalIcon,
} from "@phosphor-icons/react";

import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Breadcrumbs,
} from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import {
  CodeHighlighted,
  ShikiProvider,
} from "@/components/ui/code-highlighted";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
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
import { Kbd } from "@/components/ui/kbd";
import { LayerCard } from "@/components/ui/layer-card";
import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header";
import { Separator } from "@/components/ui/separator";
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
  useSidebar,
} from "@/components/ui/sidebar";
import {
  TableOfContents,
  TableOfContentsItem,
  TableOfContentsList,
  TableOfContentsTitle,
} from "@/components/ui/table-of-contents";
import { cn } from "@/lib/utils";

/* Types -------------------------------------------------------------------- */

export interface DocsShellTocSection {
  id: string;
  title: string;
  body: string;
  code?: {
    title?: string;
    lang: string;
    value: string;
  };
  callout?: {
    variant: "info" | "success" | "warning" | "default";
    title: string;
    body: string;
  };
  specs?: Array<{ label: string; value: string; mono?: boolean }>;
}

export interface DocsShellPage {
  id: string;
  title: string;
  group: string;
  description: string;
  badge?: string;
  icon?: React.ReactNode;
  shortcut?: string;
  sections: DocsShellTocSection[];
}

export interface DocsShellNavGroup {
  id: string;
  label: string;
  collapsible?: boolean;
  defaultOpen?: boolean;
  pages: DocsShellPage[];
}

export type DocsShellTheme = "light" | "dark";

export interface DocsShellProps
  extends Omit<React.ComponentProps<"div">, "children"> {
  /** Product / docs brand name rendered in the sidebar header. */
  brandName?: string;
  /** Optional version badge next to the brand name. */
  version?: string;
  /** Compact metadata line under the brand name. */
  subtitle?: string;
  /** Footer caption displayed at the bottom of the sidebar. */
  footerLabel?: string;
  /** Categorized documentation navigation groups and pages. */
  navGroups?: DocsShellNavGroup[];
  /** Controlled active page ID. */
  activePageId?: string;
  /** Initial active page ID when uncontrolled. */
  defaultActivePageId?: string;
  /** Called whenever the user navigates via sidebar, search palette, breadcrumbs, or pager. */
  onActivePageChange?: (pageId: string) => void;
  /** Optional custom page renderer; return undefined to fall back to the built-in article layout. */
  renderPage?: (page: DocsShellPage) => React.ReactNode | undefined;
  /** Controlled local preview theme (`light` | `dark`). */
  theme?: DocsShellTheme;
  /** Initial local preview theme when uncontrolled. */
  defaultTheme?: DocsShellTheme;
  /** Called when the user clicks the topbar theme toggle. */
  onThemeChange?: (theme: DocsShellTheme) => void;
  /** Compact container-friendly showcase mode (disables min-h-svh and global ⌘K/⌘B shortcuts). */
  embedded?: boolean;
  /** Initial sidebar open state (defaults to `true` standalone, `false` when `embedded`). */
  defaultSidebarOpen?: boolean;
  /** Enable global ⌘K / ⌘B shortcuts (defaults to `!embedded`). */
  enableShortcuts?: boolean;
}

/* Default showcase data ---------------------------------------------------- */

export const DEFAULT_DOCS_NAV_GROUPS: DocsShellNavGroup[] = [
  {
    id: "getting-started",
    label: "Getting Started",
    collapsible: false,
    defaultOpen: true,
    pages: [
      {
        id: "overview",
        title: "Overview",
        group: "Getting Started",
        description:
          "Copy-paste React component registry for compact developer consoles, docs sites, and internal tools built on Base UI and Tailwind CSS v4.",
        badge: "Guide",
        icon: <BookOpenIcon aria-hidden />,
        shortcut: "G O",
        sections: [
          {
            id: "architecture",
            title: "Layered Architecture",
            body: "Kumi separates elevation into four semantic OKLCH surfaces — background, card, elevated, and popover — so complex workspaces communicate hierarchy with 1px hairlines instead of heavy shadows.",
            callout: {
              variant: "info",
              title: "No runtime UI dependency",
              body: "Every component is installed directly into your repository as owned TypeScript source via the shadcn CLI.",
            },
            specs: [
              { label: "Primitives", value: "@base-ui/react", mono: true },
              { label: "Styling", value: "Tailwind CSS v4 · OKLCH tokens" },
              { label: "Icons", value: "@phosphor-icons/react", mono: true },
              { label: "Theming", value: ".dark class · zero dark: overrides" },
            ],
          },
          {
            id: "quick-start",
            title: "Quick Start",
            body: "Register the @kumi namespace once, install the theme tokens, and pull in only the primitives or full-page blocks your application needs.",
            code: {
              title: "Terminal",
              lang: "bash",
              value: `pnpm dlx shadcn@latest add @kumi/theme
pnpm dlx shadcn@latest add @kumi/docs-shell`,
            },
          },
          {
            id: "composition",
            title: "Composable Templates",
            body: "Use DocsShell standalone as a full-viewport documentation site or pass embedded={true} to render interactive previews inside component galleries and sandboxes.",
          },
        ],
      },
      {
        id: "installation",
        title: "Installation",
        group: "Getting Started",
        description:
          "Configure your components.json registry namespace and verify Tailwind v4 token setup in Vite or Next.js App Router.",
        badge: "CLI",
        icon: <TerminalIcon aria-hidden />,
        shortcut: "G I",
        sections: [
          {
            id: "registry-config",
            title: "Register Namespace",
            body: "Add the @kumi registry URL to components.json so every CLI install resolves both components and transitive @kumi/* dependencies automatically.",
            code: {
              title: "components.json",
              lang: "json",
              value: `{
  "registries": {
    "@kumi": "https://wawans.github.io/kumi/r/{name}.json"
  }
}`,
            },
          },
          {
            id: "rsc-support",
            title: "RSC & Portal Layering",
            body: "All interactive components include a \"use client\" directive, and @kumi/theme adds isolation: isolate on your app root so dialogs, popovers, and drawers stack cleanly.",
            callout: {
              variant: "success",
              title: "Verified in Vite & Next.js App Router",
              body: "Registry builds are smoke-tested with real CLI installs across both rsc: false and rsc: true workspaces.",
            },
          },
        ],
      },
      {
        id: "design-tokens",
        title: "Design Tokens",
        group: "Getting Started",
        description:
          "Perceptually uniform OKLCH surface, border, and semantic status tokens that adapt automatically when .dark is toggled.",
        badge: "Tokens",
        icon: <PaletteIcon aria-hidden />,
        shortcut: "G T",
        sections: [
          {
            id: "surface-scale",
            title: "Surface Scale",
            body: "Pair bg-background for the page canvas, bg-card for crisp primary sheets, bg-elevated for recessed header strips, and bg-popover for layered dialog/drawer trays.",
            specs: [
              { label: "--background", value: "Page canvas surface", mono: true },
              { label: "--card", value: "Primary elevated card surface", mono: true },
              { label: "--elevated", value: "Secondary strip & recessed rail", mono: true },
              { label: "--popover", value: "Floating overlay outer tray", mono: true },
            ],
          },
          {
            id: "scoped-dark-mode",
            title: "Scoped Dark Mode",
            body: "Because every component reads CSS custom properties instead of dark:* utility prefixes, applying the .dark class to any subtree switches only that preview container.",
          },
        ],
      },
    ],
  },
  {
    id: "components",
    label: "Components",
    collapsible: true,
    defaultOpen: true,
    pages: [
      {
        id: "buttons-and-forms",
        title: "Buttons & Forms",
        group: "Components",
        description:
          "Secondary-default button hierarchy with beveled primary emphasis and Field-wired accessible form controls.",
        icon: <SlidersHorizontalIcon aria-hidden />,
        sections: [
          {
            id: "button-variants",
            title: "Emphasis Hierarchy",
            body: "Buttons default to secondary so dense toolbars stay calm; reserve primary for the single decisive action in a header, dialog, or drawer footer.",
            code: {
              title: "actions.tsx",
              lang: "tsx",
              value: `import { Button } from "@/components/ui/button";

export function ToolbarActions() {
  return (
    <div className="flex items-center gap-2">
      <Button variant="secondary">Export CSV</Button>
      <Button variant="primary">Create deployment</Button>
    </div>
  );
}`,
            },
          },
          {
            id: "render-prop",
            title: "Base UI Render Prop",
            body: "Compose triggers and links via Base UI's render prop (for example render={<a href=\"/docs\" />}) rather than nesting interactive elements.",
          },
        ],
      },
      {
        id: "overlays-and-sheets",
        title: "Overlays & Sheets",
        group: "Components",
        description:
          "LayerDialog, Sheet, Popover, and CommandPalette built on Base UI portals with keyboard navigation and focus restoration.",
        icon: <StackIcon aria-hidden />,
        sections: [
          {
            id: "layered-drawers",
            title: "Layered Framing",
            body: "Combine bg-popover outer padding with an inner rounded-lg bg-card surface and LayerCard sections to give slide-over sheets the same crisp depth as LayerDialog.",
            callout: {
              variant: "warning",
              title: "Always provide an accessible title",
              body: "Include SheetTitle or LayerDialog.Title inside every dialog/drawer so screen readers announce the overlay via aria-labelledby.",
            },
          },
          {
            id: "keyboard-shortcuts",
            title: "Shortcut Isolation",
            body: "Disable global keyboard listeners (shortcut={false}) whenever rendering CommandPalette or Sidebar inside an embedded gallery or multi-instance sandbox.",
          },
        ],
      },
    ],
  },
  {
    id: "blocks",
    label: "Full-Page Blocks",
    collapsible: true,
    defaultOpen: true,
    pages: [
      {
        id: "docs-shell-guide",
        title: "Docs Shell",
        group: "Full-Page Blocks",
        description:
          "Documentation and knowledge-base layout composing collapsible Sidebar groups, Breadcrumbs, CommandPalette search, TableOfContents, and Prev/Next pagination.",
        badge: "Block",
        icon: <LayoutIcon aria-hidden />,
        sections: [
          {
            id: "slots-and-props",
            title: "Customizing Routes",
            body: "Pass your own navGroups array and optional renderPage callback to bind DocsShell to Next.js, React Router, or MDX content while keeping search and navigation wired.",
            code: {
              title: "app/docs/layout.tsx",
              lang: "tsx",
              value: `import { DocsShell } from "@/components/ui/docs-shell";

export function DocumentationApp() {
  return (
    <DocsShell
      brandName="Acme Docs"
      version="v1.0.0"
      renderPage={(page) => <MdxArticle slug={page.id} />}
    />
  );
}`,
            },
          },
          {
            id: "container-responsiveness",
            title: "Container Queries",
            body: "DocsShell uses @container breakpoints inside SidebarInset so breadcrumbs, search labels, and the right-hand Table of Contents adapt cleanly to both full viewports and narrow preview frames.",
          },
        ],
      },
      {
        id: "console-shell-guide",
        title: "Console Shell",
        group: "Full-Page Blocks",
        description:
          "Operational dashboard shell with collapsible icon rail, KPI StatCard grid, Recharts timeseries, and TanStack DataTable.",
        badge: "Block",
        icon: <CubeIcon aria-hidden />,
        sections: [
          {
            id: "pairing-shells",
            title: "Choosing Between Shells",
            body: "Use ConsoleShell for operational dashboards, telemetry, and resource tables; use DocsShell for guides, API references, and component showcases.",
            specs: [
              { label: "ConsoleShell", value: "KPIs · AreaChart · DataTable" },
              { label: "DocsShell", value: "Collapsible Nav · Code · TableOfContents" },
            ],
          },
        ],
      },
    ],
  },
];

/* Internal command palette types ------------------------------------------ */

interface DocsCommandEntry {
  id: string;
  label: string;
  group: string;
  kind: "page" | "action";
  target: string;
  icon?: React.ReactNode;
  shortcut?: string;
}

interface DocsCommandGroup {
  value: string;
  items: DocsCommandEntry[];
}

/* Sidebar sub-component (uses useSidebar inside SidebarProvider) ----------- */

function DocsShellSidebar({
  brandName,
  version,
  subtitle,
  footerLabel,
  navGroups,
  activePageId,
  onSelectPage,
  onOpenSearch,
  embedded,
}: {
  brandName: string;
  version?: string;
  subtitle?: string;
  footerLabel?: string;
  navGroups: DocsShellNavGroup[];
  activePageId: string;
  onSelectPage: (pageId: string) => void;
  onOpenSearch: () => void;
  embedded: boolean;
}) {
  const { isMobile, setOpenMobile } = useSidebar();

  const handleSelect = (pageId: string) => {
    onSelectPage(pageId);
    if (isMobile) setOpenMobile(false);
  };

  const primaryGroups = navGroups.filter((g) => g.collapsible === false);
  const collapsibleGroups = navGroups.filter((g) => g.collapsible !== false);

  return (
    <Sidebar
      collapsible="offcanvas"
      aria-label={`${brandName} sidebar`}
      className={embedded ? undefined : "md:sticky md:top-0 md:h-svh"}
    >
      <SidebarHeader className="gap-2.5 p-3">
        <button
          type="button"
          onClick={() => {
            const firstPage = navGroups[0]?.pages[0];
            if (firstPage) handleSelect(firstPage.id);
          }}
          className="flex cursor-pointer items-center gap-2.5 rounded-md text-left outline-none focus-visible:ring-[1.5px] focus-visible:ring-ring/50"
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <BookOpenIcon className="size-4" weight="fill" aria-hidden />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="truncate text-sm font-semibold tracking-tight text-foreground">
                {brandName}
              </span>
              {version && (
                <Badge variant="neutral" className="px-1.5 py-0 text-[10px]">
                  {version}
                </Badge>
              )}
            </div>
            {subtitle && (
              <p className="truncate text-[11px] text-muted-foreground">
                {subtitle}
              </p>
            )}
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            if (isMobile) setOpenMobile(false);
            onOpenSearch();
          }}
          className="flex h-8 w-full cursor-pointer items-center justify-between gap-2 rounded-md bg-background px-2.5 text-xs text-muted-foreground ring-1 ring-input transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[1.5px] focus-visible:ring-ring/50"
        >
          <span className="flex items-center gap-2 truncate">
            <MagnifyingGlassIcon className="size-3.5 shrink-0" aria-hidden />
            <span className="truncate">Search docs…</span>
          </span>
          <Kbd className="text-[10px]">⌘K</Kbd>
        </button>
      </SidebarHeader>

      <SidebarContent className="gap-3 px-2 py-2.5">
        <nav aria-label="Documentation navigation" className="flex flex-col gap-3">
          {primaryGroups.map((group) => (
            <SidebarGroup key={group.id}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarMenu>
                {group.pages.map((page) => (
                  <SidebarMenuItem key={page.id}>
                    <SidebarMenuButton
                      size="sm"
                      isActive={activePageId === page.id}
                      icon={page.icon ?? <CodeIcon aria-hidden />}
                      onClick={() => handleSelect(page.id)}
                    >
                      {page.title}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ))}

          {primaryGroups.length > 0 && collapsibleGroups.length > 0 && (
            <Separator />
          )}

          {collapsibleGroups.length > 0 && (
            <div className="flex flex-col gap-2">
              {collapsibleGroups.map((group) => (
                <Collapsible
                  key={group.id}
                  defaultOpen={group.defaultOpen ?? true}
                >
                  <SidebarGroup className="gap-0.5">
                    <CollapsibleTrigger className="flex h-6 w-full cursor-pointer items-center gap-1.5 rounded-md px-2 text-[11px] font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[1.5px] focus-visible:ring-ring/50 [&>svg]:size-3">
                      <span className="truncate">{group.label}</span>
                      <span className="ml-auto text-[10px] tabular-nums text-muted-foreground/75">
                        {group.pages.length}
                      </span>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenu className="mt-0.5 pl-2">
                        {group.pages.map((page) => {
                          const active = activePageId === page.id;
                          return (
                            <SidebarMenuItem key={page.id}>
                              <button
                                type="button"
                                aria-current={active ? "page" : undefined}
                                data-active={active || undefined}
                                onClick={() => handleSelect(page.id)}
                                className="flex h-7 w-full cursor-pointer items-center justify-between gap-2 rounded-md px-2 text-left text-xs font-medium text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[1.5px] focus-visible:ring-ring/50 data-[active=true]:bg-accent data-[active=true]:text-foreground"
                              >
                                <span className="truncate">{page.title}</span>
                                {page.badge && (
                                  <span className="shrink-0 rounded bg-muted px-1 py-0.5 text-[10px] font-normal text-muted-foreground">
                                    {page.badge}
                                  </span>
                                )}
                              </button>
                            </SidebarMenuItem>
                          );
                        })}
                      </SidebarMenu>
                    </CollapsibleContent>
                  </SidebarGroup>
                </Collapsible>
              ))}
            </div>
          )}
        </nav>
      </SidebarContent>

      {footerLabel && (
        <SidebarFooter className="p-2.5">
          <div className="flex items-center justify-between gap-2 px-1 text-[11px] text-muted-foreground">
            <span className="truncate">{footerLabel}</span>
            {version && (
              <span className="shrink-0 font-mono text-[10px] text-muted-foreground/80">
                {version}
              </span>
            )}
          </div>
        </SidebarFooter>
      )}

      <SidebarRail />
    </Sidebar>
  );
}

/* Main DocsShell component ------------------------------------------------- */

/**
 * Full-page documentation & knowledge-base shell modeled on Kumi's own docs
 * showcase. Composes collapsible Sidebar navigation, sticky Breadcrumbs header,
 * CommandPalette quick search, scoped light/dark theme preview, Shiki code
 * snippets, right-hand TableOfContents, and Previous/Next article pagination.
 */
function DocsShell({
  brandName = "Kumi Docs",
  version = "v0.4.0",
  subtitle = "@kumi · interactive showcase",
  footerLabel = "Base UI · Tailwind v4",
  navGroups = DEFAULT_DOCS_NAV_GROUPS,
  activePageId: controlledPageId,
  defaultActivePageId,
  onActivePageChange,
  renderPage,
  theme: controlledTheme,
  defaultTheme = "light",
  onThemeChange,
  embedded = false,
  defaultSidebarOpen,
  enableShortcuts,
  className,
  ...props
}: DocsShellProps) {
  const flatPages = React.useMemo(
    () => navGroups.flatMap((group) => group.pages),
    [navGroups],
  );

  const fallbackPageId = defaultActivePageId ?? flatPages[0]?.id ?? "overview";
  const [uncontrolledPageId, setUncontrolledPageId] =
    React.useState(fallbackPageId);
  const [uncontrolledTheme, setUncontrolledTheme] =
    React.useState<DocsShellTheme>(defaultTheme);
  const [paletteOpen, setPaletteOpen] = React.useState(false);

  const scopeId = React.useId().replace(/:/g, "");

  const isPageControlled = controlledPageId !== undefined;
  const activePageId = isPageControlled ? controlledPageId : uncontrolledPageId;

  const isThemeControlled = controlledTheme !== undefined;
  const resolvedTheme = isThemeControlled ? controlledTheme : uncontrolledTheme;

  const currentIndex = Math.max(
    0,
    flatPages.findIndex((page) => page.id === activePageId),
  );
  const currentPage = flatPages[currentIndex] ?? flatPages[0];
  const prevPage = currentIndex > 0 ? flatPages[currentIndex - 1] : null;
  const nextPage =
    currentIndex < flatPages.length - 1 ? flatPages[currentIndex + 1] : null;

  const [activeSectionId, setActiveSectionId] = React.useState<string>(
    () => currentPage?.sections[0]?.id ?? "",
  );

  React.useEffect(() => {
    setActiveSectionId(currentPage?.sections[0]?.id ?? "");
  }, [currentPage?.id]);

  const setActivePage = React.useCallback(
    (nextId: string) => {
      if (!isPageControlled) {
        setUncontrolledPageId(nextId);
      }
      onActivePageChange?.(nextId);
    },
    [isPageControlled, onActivePageChange],
  );

  const toggleTheme = React.useCallback(() => {
    const next: DocsShellTheme = resolvedTheme === "dark" ? "light" : "dark";
    if (!isThemeControlled) {
      setUncontrolledTheme(next);
    }
    onThemeChange?.(next);
  }, [isThemeControlled, onThemeChange, resolvedTheme]);

  const shortcutsEnabled = enableShortcuts ?? !embedded;
  const sidebarInitiallyOpen = defaultSidebarOpen ?? !embedded;

  const commandGroups = React.useMemo<DocsCommandGroup[]>(() => {
    const pageGroups: DocsCommandGroup[] = navGroups.map((group) => ({
      value: group.label,
      items: group.pages.map((page) => ({
        id: `page:${page.id}`,
        label: page.title,
        group: group.label,
        kind: "page",
        target: page.id,
        icon: page.icon ?? <BookOpenIcon aria-hidden />,
        shortcut: page.shortcut,
      })),
    }));

    return [
      ...pageGroups,
      {
        value: "Preferences",
        items: [
          {
            id: "action:toggle-theme",
            label:
              resolvedTheme === "dark"
                ? "Switch preview to light mode"
                : "Switch preview to dark mode",
            group: "Preferences",
            kind: "action",
            target: "toggle-theme",
            icon:
              resolvedTheme === "dark" ? (
                <SunIcon aria-hidden />
              ) : (
                <MoonIcon aria-hidden />
              ),
          },
        ],
      },
    ];
  }, [navGroups, resolvedTheme]);

  const handleCommandSelect = (entry: DocsCommandEntry) => {
    setPaletteOpen(false);
    if (entry.kind === "page") {
      setActivePage(entry.target);
    } else if (entry.target === "toggle-theme") {
      toggleTheme();
    }
  };

  const handleTocSelect = (sectionId: string) => {
    setActiveSectionId(sectionId);
    if (typeof document === "undefined") return;
    const el = document.getElementById(`${scopeId}-${sectionId}`);
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  const customPage = currentPage ? renderPage?.(currentPage) : undefined;

  return (
    <ShikiProvider languages={["tsx", "bash", "json"]}>
      <div
        data-slot="docs-shell"
        data-embedded={embedded || undefined}
        data-page={currentPage?.id}
        data-theme={resolvedTheme}
        className={cn(
          resolvedTheme === "dark" && "dark",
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
          className={embedded ? "min-h-[560px]" : "min-h-svh"}
        >
          <DocsShellSidebar
            brandName={brandName}
            version={version}
            subtitle={subtitle}
            footerLabel={footerLabel}
            navGroups={navGroups}
            activePageId={currentPage?.id ?? ""}
            onSelectPage={setActivePage}
            onOpenSearch={() => setPaletteOpen(true)}
            embedded={embedded}
          />

          <SidebarInset className="min-w-0 @container">
            <div
              data-slot="docs-shell-header"
              className={cn(
                "z-20 flex h-12 shrink-0 items-center justify-between gap-2 border-b border-border bg-background/95 px-3 backdrop-blur-xs @md:px-4",
                !embedded && "sticky top-0",
              )}
            >
              <div className="flex min-w-0 items-center gap-2">
                <SidebarTrigger />
                <Separator orientation="vertical" className="h-4" />
                {currentPage && (
                  <Breadcrumbs className="min-w-0">
                    <BreadcrumbList className="flex-nowrap overflow-hidden">
                      <BreadcrumbItem className="hidden shrink-0 @md:inline-flex">
                        <BreadcrumbLink
                          href={`#${flatPages[0]?.id ?? "overview"}`}
                          onClick={(e) => {
                            e.preventDefault();
                            if (flatPages[0]) setActivePage(flatPages[0].id);
                          }}
                        >
                          Docs
                        </BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator className="hidden shrink-0 @md:inline-flex" />
                      <BreadcrumbItem className="hidden shrink-0 @sm:inline-flex">
                        <span className="truncate text-muted-foreground">
                          {currentPage.group}
                        </span>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator className="hidden shrink-0 @sm:inline-flex" />
                      <BreadcrumbItem className="min-w-0">
                        <BreadcrumbPage className="truncate">
                          {currentPage.title}
                        </BreadcrumbPage>
                      </BreadcrumbItem>
                    </BreadcrumbList>
                  </Breadcrumbs>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <CommandPalette
                  open={paletteOpen}
                  onOpenChange={setPaletteOpen}
                  shortcut={shortcutsEnabled}
                >
                  <CommandPaletteTrigger
                    render={
                      <Button
                        variant="secondary"
                        size="xs"
                        aria-label="Search documentation"
                        className="gap-2 px-2 text-muted-foreground hover:text-foreground"
                      >
                        <MagnifyingGlassIcon
                          className="size-3.5"
                          aria-hidden
                        />
                        <span className="hidden @sm:inline">Search…</span>
                        <Kbd className="hidden text-[10px] @sm:inline-flex">
                          ⌘K
                        </Kbd>
                      </Button>
                    }
                  />
                  <CommandPaletteContent
                    items={commandGroups}
                    label="Documentation Command Palette"
                    itemToStringValue={(item) =>
                      typeof item === "object" &&
                      item !== null &&
                      "label" in item
                        ? String((item as DocsCommandEntry).label)
                        : String(item)
                    }
                  >
                    <CommandPaletteInput placeholder="Search guides, components, or blocks…" />
                    <CommandPaletteEmpty>
                      No matching documentation pages.
                    </CommandPaletteEmpty>
                    <CommandPaletteList>
                      {(group: DocsCommandGroup, idx: number) => (
                        <CommandPaletteGroup
                          key={group.value}
                          items={group.items}
                        >
                          {idx > 0 && <CommandPaletteSeparator />}
                          <CommandPaletteGroupLabel>
                            {group.value}
                          </CommandPaletteGroupLabel>
                          <CommandPaletteCollection>
                            {(item: DocsCommandEntry) => (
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
                        <span>Open</span>
                      </span>
                    </CommandPaletteFooter>
                  </CommandPaletteContent>
                </CommandPalette>

                <Button
                  variant="ghost"
                  size="xs"
                  shape="square"
                  onClick={toggleTheme}
                  aria-label={
                    resolvedTheme === "dark"
                      ? "Switch to light mode"
                      : "Switch to dark mode"
                  }
                  title={
                    resolvedTheme === "dark"
                      ? "Switch to light mode"
                      : "Switch to dark mode"
                  }
                >
                  {resolvedTheme === "dark" ? (
                    <SunIcon className="size-4" aria-hidden />
                  ) : (
                    <MoonIcon className="size-4" aria-hidden />
                  )}
                </Button>
              </div>
            </div>

            <div
              data-slot="docs-shell-body"
              className="mx-auto grid w-full max-w-5xl min-w-0 flex-1 gap-8 px-4 py-6 @md:px-6 @2xl:grid-cols-[minmax(0,1fr)_11.5rem]"
            >
              <article className="flex min-w-0 flex-col gap-6">
                {currentPage && (
                  <PageHeader>
                    <PageHeaderRow className="flex-wrap gap-2">
                      <PageHeaderHeading className="min-w-0">
                        <PageHeaderTitle className="flex-wrap">
                          <span>{currentPage.title}</span>
                          {currentPage.badge && (
                            <Badge variant="neutral" className="font-normal">
                              {currentPage.badge}
                            </Badge>
                          )}
                        </PageHeaderTitle>
                        <PageHeaderDescription>
                          {currentPage.description}
                        </PageHeaderDescription>
                      </PageHeaderHeading>
                    </PageHeaderRow>
                  </PageHeader>
                )}

                {customPage !== undefined ? (
                  <div className="min-w-0">{customPage}</div>
                ) : (
                  currentPage && (
                    <div className="flex min-w-0 flex-col gap-6">
                      {currentPage.sections.map((section) => (
                        <section
                          key={section.id}
                          id={`${scopeId}-${section.id}`}
                          aria-labelledby={`${scopeId}-${section.id}-heading`}
                          className="flex min-w-0 flex-col gap-3 scroll-mt-16"
                        >
                          <h2
                            id={`${scopeId}-${section.id}-heading`}
                            className="text-sm font-semibold tracking-tight text-foreground"
                          >
                            {section.title}
                          </h2>
                          <p className="text-sm leading-relaxed text-muted-foreground">
                            {section.body}
                          </p>

                          {section.callout && (
                            <Alert
                              variant={section.callout.variant}
                              title={section.callout.title}
                            >
                              {section.callout.body}
                            </Alert>
                          )}

                          {section.specs && section.specs.length > 0 && (
                            <LayerCard>
                              <LayerCard.Secondary className="justify-between">
                                <span className="text-xs font-medium text-foreground">
                                  {section.title}
                                </span>
                                <span className="text-[11px] text-muted-foreground">
                                  {section.specs.length} entries
                                </span>
                              </LayerCard.Secondary>
                              <LayerCard.Primary className="gap-0 p-0">
                                {section.specs.map((spec, idx) => (
                                  <div
                                    key={spec.label}
                                    className={cn(
                                      "flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs",
                                      idx < section.specs!.length - 1 &&
                                        "border-b border-border",
                                    )}
                                  >
                                    <span className="font-mono text-foreground">
                                      {spec.label}
                                    </span>
                                    <span
                                      className={cn(
                                        "text-muted-foreground",
                                        spec.mono && "font-mono text-foreground",
                                      )}
                                    >
                                      {spec.value}
                                    </span>
                                  </div>
                                ))}
                              </LayerCard.Primary>
                            </LayerCard>
                          )}

                          {section.code && (
                            <div className="min-w-0">
                              <CodeHighlighted
                                code={section.code.value}
                                lang={section.code.lang}
                                title={section.code.title}
                                showCopyButton
                              />
                            </div>
                          )}
                        </section>
                      ))}
                    </div>
                  )
                )}

                {(prevPage || nextPage) && (
                  <nav
                    aria-label="Page pagination"
                    className="mt-2 grid gap-3 border-t border-border pt-5 @sm:grid-cols-2"
                  >
                    {prevPage ? (
                      <button
                        type="button"
                        onClick={() => setActivePage(prevPage.id)}
                        className="flex cursor-pointer flex-col items-start gap-1 rounded-lg bg-card p-3.5 text-left ring-1 ring-border transition-colors outline-none hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring/50"
                      >
                        <span className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
                          <ArrowLeftIcon className="size-3" aria-hidden />
                          Previous
                        </span>
                        <span className="text-sm font-semibold text-foreground">
                          {prevPage.title}
                        </span>
                      </button>
                    ) : (
                      <div />
                    )}

                    {nextPage && (
                      <button
                        type="button"
                        onClick={() => setActivePage(nextPage.id)}
                        className="flex cursor-pointer flex-col items-end gap-1 rounded-lg bg-card p-3.5 text-right ring-1 ring-border transition-colors outline-none hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring/50"
                      >
                        <span className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
                          Next
                          <ArrowRightIcon className="size-3" aria-hidden />
                        </span>
                        <span className="text-sm font-semibold text-foreground">
                          {nextPage.title}
                        </span>
                      </button>
                    )}
                  </nav>
                )}
              </article>

              {currentPage && currentPage.sections.length > 0 && (
                <div className="hidden min-w-0 @2xl:block">
                  <div className={cn(!embedded && "sticky top-16")}>
                    <TableOfContents aria-label="On this page">
                      <TableOfContentsTitle>On this page</TableOfContentsTitle>
                      <TableOfContentsList>
                        {currentPage.sections.map((section) => (
                          <TableOfContentsItem
                            key={section.id}
                            active={activeSectionId === section.id}
                            render={
                              <button
                                type="button"
                                onClick={() => handleTocSelect(section.id)}
                              />
                            }
                          >
                            {section.title}
                          </TableOfContentsItem>
                        ))}
                      </TableOfContentsList>
                    </TableOfContents>
                  </div>
                </div>
              )}
            </div>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </ShikiProvider>
  );
}

export { DocsShell };

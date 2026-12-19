"use client";

import * as React from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CodeIcon,
  MagnifyingGlassIcon,
  MoonIcon,
  SunIcon,
} from "@phosphor-icons/react";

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
  sidebarMenuButtonVariants,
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

export interface DocsShellNavItem {
  id: string;
  title: string;
  badge?: string;
  icon?: React.ReactNode;
  shortcut?: string;
  href?: string;
  isActive?: boolean;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}

export interface DocsShellNavGroup {
  id: string;
  label: string;
  collapsible?: boolean;
  defaultOpen?: boolean;
  items: DocsShellNavItem[];
}

export interface DocsShellBreadcrumbItem {
  label: string;
  href?: string;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}

export interface DocsShellTocItem {
  id: string;
  title: string;
  href?: string;
}

export interface DocsShellPagerLink {
  title: string;
  href?: string;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}

export interface DocsShellNavLinkRenderProps {
  className: string;
  "aria-current"?: "page";
  "data-active"?: true;
  onClick: (event: React.MouseEvent<HTMLElement>) => void;
  children: React.ReactNode;
}

export type DocsShellTheme = "light" | "dark";

export interface DocsShellProps extends React.ComponentProps<"div"> {
  /** Product / docs brand name rendered in the sidebar header. */
  brandName?: string;
  /** Optional custom brand mark rendered in the sidebar header. */
  brandIcon?: React.ReactNode;
  /** Optional URL for the sidebar brand header link. */
  brandHref?: string;
  /** Optional click handler for the sidebar brand header. */
  onBrandClick?: (event: React.MouseEvent<HTMLElement>) => void;
  /** Optional version badge next to the brand name and in the sidebar footer. */
  version?: string;
  /** Compact metadata line under the brand name. */
  subtitle?: string;
  /** Footer caption displayed at the bottom of the sidebar. */
  footerLabel?: string;
  /** Categorized documentation navigation groups and items. */
  navGroups?: DocsShellNavGroup[];
  /** Currently active navigation item ID (marks matching sidebar item active). */
  activeNavId?: string;
  /** Optional callback fired when selecting a nav item from the sidebar or ⌘K palette. */
  onNavSelect?: (item: DocsShellNavItem, group: DocsShellNavGroup) => void;
  /** Optional router link adapter (e.g. Next.js Link or React Router Link) for nav items. */
  renderNavLink?: (
    item: DocsShellNavItem,
    props: DocsShellNavLinkRenderProps,
  ) => React.ReactNode;
  /** Optional custom breadcrumb items; defaults to Docs / <Group> / <ActiveItem>. */
  breadcrumbs?: DocsShellBreadcrumbItem[];
  /** Optional right-hand Table of Contents headings for the current page. */
  toc?: DocsShellTocItem[];
  /** Controlled active TOC section ID. */
  activeTocId?: string;
  /** Callback fired when a Table of Contents item is clicked. */
  onTocSelect?: (id: string) => void;
  /** Optional Previous article pagination link rendered below `children`. */
  prevPage?: DocsShellPagerLink | null;
  /** Optional Next article pagination link rendered below `children`. */
  nextPage?: DocsShellPagerLink | null;
  /** Optional extra controls rendered in the top bar beside search and theme toggle. */
  headerActions?: React.ReactNode;
  /** Show the scoped light/dark theme toggle button in the top bar (default `true`). */
  showThemeToggle?: boolean;
  /** Controlled local preview theme (`light` | `dark`). */
  theme?: DocsShellTheme;
  /** Initial local preview theme when uncontrolled. */
  defaultTheme?: DocsShellTheme;
  /** Called when the user toggles the local theme. */
  onThemeChange?: (theme: DocsShellTheme) => void;
  /** Placeholder text for the Command Palette search input. */
  searchPlaceholder?: string;
  /** Compact container-friendly showcase mode (disables min-h-svh and global ⌘K/⌘B shortcuts). */
  embedded?: boolean;
  /** Initial sidebar open state (defaults to `true` standalone, `false` when `embedded`). */
  defaultSidebarOpen?: boolean;
  /** Enable global ⌘K / ⌘B shortcuts (defaults to `!embedded`). */
  enableShortcuts?: boolean;
}

/* Internal helpers --------------------------------------------------------- */

interface DocsCommandEntry {
  id: string;
  label: string;
  group: string;
  kind: "nav" | "action";
  navItem?: DocsShellNavItem;
  navGroup?: DocsShellNavGroup;
  target?: string;
  icon?: React.ReactNode;
  shortcut?: string;
}

interface DocsCommandGroup {
  value: string;
  items: DocsCommandEntry[];
}

const collapsibleItemClass =
  "flex h-7 w-full cursor-pointer items-center justify-between gap-2 rounded-md px-2 text-left text-xs font-medium text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[1.5px] focus-visible:ring-ring/50 data-[active=true]:bg-accent data-[active=true]:text-foreground";

const pagerCardClass =
  "flex cursor-pointer flex-col gap-1 rounded-lg bg-card p-3.5 ring-1 ring-border transition-colors outline-none hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring/50";

function DocsPagerCard({
  direction,
  page,
}: {
  direction: "prev" | "next";
  page: DocsShellPagerLink;
}) {
  const isPrev = direction === "prev";
  const className = cn(
    pagerCardClass,
    isPrev ? "items-start text-left" : "items-end text-right",
  );
  const content = (
    <>
      <span className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
        {isPrev ? (
          <>
            <ArrowLeftIcon className="size-3" aria-hidden />
            Previous
          </>
        ) : (
          <>
            Next
            <ArrowRightIcon className="size-3" aria-hidden />
          </>
        )}
      </span>
      <span className="text-sm font-semibold text-foreground">{page.title}</span>
    </>
  );

  return page.href ? (
    <a href={page.href} onClick={page.onClick} className={className}>
      {content}
    </a>
  ) : (
    <button type="button" onClick={page.onClick} className={className}>
      {content}
    </button>
  );
}

/* Sidebar sub-component (uses useSidebar inside SidebarProvider) ----------- */

function DocsShellSidebar({
  brandName,
  brandIcon,
  brandHref,
  onBrandClick,
  version,
  subtitle,
  footerLabel,
  navGroups,
  activeNavId,
  onNavSelect,
  renderNavLink,
  onOpenSearch,
  embedded,
}: {
  brandName: string;
  brandIcon?: React.ReactNode;
  brandHref?: string;
  onBrandClick?: (event: React.MouseEvent<HTMLElement>) => void;
  version?: string;
  subtitle?: string;
  footerLabel?: string;
  navGroups: DocsShellNavGroup[];
  activeNavId?: string;
  onNavSelect?: (item: DocsShellNavItem, group: DocsShellNavGroup) => void;
  renderNavLink?: DocsShellProps["renderNavLink"];
  onOpenSearch: () => void;
  embedded: boolean;
}) {
  const { isMobile, setOpenMobile } = useSidebar();

  const primaryGroups = navGroups.filter((g) => g.collapsible === false);
  const collapsibleGroups = navGroups.filter((g) => g.collapsible !== false);

  const brandInner = (
    <>
      <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
        {brandIcon ?? (
          <BookOpenIcon className="size-4" weight="fill" aria-hidden />
        )}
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
    </>
  );

  const brandClass =
    "flex cursor-pointer items-center gap-2.5 rounded-md text-left outline-none focus-visible:ring-[1.5px] focus-visible:ring-ring/50";

  const renderNavItem = (
    item: DocsShellNavItem,
    group: DocsShellNavGroup,
    variant: "primary" | "collapsible",
  ) => {
    const active = item.isActive ?? activeNavId === item.id;
    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
      item.onClick?.(event);
      onNavSelect?.(item, group);
      if (isMobile) setOpenMobile(false);
    };

    const className =
      variant === "primary"
        ? cn(sidebarMenuButtonVariants({ size: "sm" }))
        : collapsibleItemClass;

    const inner =
      variant === "primary" ? (
        <>
          {item.icon ?? <CodeIcon aria-hidden />}
          <span className="truncate">{item.title}</span>
        </>
      ) : (
        <>
          <span className="truncate">{item.title}</span>
          {item.badge && (
            <span className="shrink-0 rounded bg-muted px-1 py-0.5 text-[10px] font-normal text-muted-foreground">
              {item.badge}
            </span>
          )}
        </>
      );

    if (renderNavLink) {
      return renderNavLink(item, {
        className,
        "aria-current": active ? "page" : undefined,
        "data-active": active ? true : undefined,
        onClick: handleClick,
        children: inner,
      });
    }

    if (item.href) {
      return (
        <a
          href={item.href}
          data-slot={variant === "primary" ? "sidebar-menu-button" : undefined}
          data-size={variant === "primary" ? "sm" : undefined}
          data-active={active || undefined}
          aria-current={active ? "page" : undefined}
          onClick={handleClick}
          className={className}
        >
          {inner}
        </a>
      );
    }

    if (variant === "primary") {
      return (
        <SidebarMenuButton
          size="sm"
          isActive={active}
          icon={item.icon ?? <CodeIcon aria-hidden />}
          onClick={handleClick}
        >
          {item.title}
        </SidebarMenuButton>
      );
    }

    return (
      <button
        type="button"
        aria-current={active ? "page" : undefined}
        data-active={active || undefined}
        onClick={handleClick}
        className={className}
      >
        {inner}
      </button>
    );
  };

  return (
    <Sidebar
      collapsible="offcanvas"
      aria-label={`${brandName} sidebar`}
      className={embedded ? undefined : "md:sticky md:top-0 md:h-svh"}
    >
      <SidebarHeader className="gap-2.5 p-3">
        {brandHref ? (
          <a
            href={brandHref}
            onClick={(event) => {
              onBrandClick?.(event);
              if (isMobile) setOpenMobile(false);
            }}
            className={brandClass}
          >
            {brandInner}
          </a>
        ) : (
          <button
            type="button"
            onClick={(event) => {
              onBrandClick?.(event);
              if (isMobile) setOpenMobile(false);
            }}
            className={brandClass}
          >
            {brandInner}
          </button>
        )}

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
        <nav
          aria-label="Documentation navigation"
          className="flex flex-col gap-3"
        >
          {primaryGroups.map((group) => (
            <SidebarGroup key={group.id}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.id}>
                    {renderNavItem(item, group, "primary")}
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
                      <span className="ml-auto text-[10px] text-muted-foreground/75 tabular-nums">
                        {group.items.length}
                      </span>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenu className="mt-0.5 pl-2">
                        {group.items.map((item) => (
                          <SidebarMenuItem key={item.id}>
                            {renderNavItem(item, group, "collapsible")}
                          </SidebarMenuItem>
                        ))}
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
 * Router-agnostic documentation application shell composing collapsible
 * categorized Sidebar groups, sticky Breadcrumbs topbar, ⌘K CommandPalette,
 * scoped light/dark theme toggle, `children` article canvas, right-hand
 * TableOfContents rail, and optional Previous/Next pagination slots.
 */
function DocsShell({
  brandName = "Docs",
  brandIcon,
  brandHref,
  onBrandClick,
  version,
  subtitle,
  footerLabel,
  navGroups = [],
  activeNavId,
  onNavSelect,
  renderNavLink,
  breadcrumbs,
  toc = [],
  activeTocId: controlledTocId,
  onTocSelect,
  prevPage,
  nextPage,
  headerActions,
  showThemeToggle = true,
  theme: controlledTheme,
  defaultTheme = "light",
  onThemeChange,
  searchPlaceholder = "Search documentation…",
  embedded = false,
  defaultSidebarOpen,
  enableShortcuts,
  className,
  children,
  ...props
}: DocsShellProps) {
  const [uncontrolledTheme, setUncontrolledTheme] =
    React.useState<DocsShellTheme>(defaultTheme);
  const [uncontrolledTocId, setUncontrolledTocId] = React.useState<string>(
    () => toc[0]?.id ?? "",
  );
  const [paletteOpen, setPaletteOpen] = React.useState(false);

  const isThemeControlled = controlledTheme !== undefined;
  const resolvedTheme = isThemeControlled ? controlledTheme : uncontrolledTheme;

  const isTocControlled = controlledTocId !== undefined;
  const resolvedTocId = isTocControlled ? controlledTocId : uncontrolledTocId;

  React.useEffect(() => {
    if (
      !isTocControlled &&
      toc.length > 0 &&
      !toc.some((item) => item.id === uncontrolledTocId)
    ) {
      setUncontrolledTocId(toc[0].id);
    }
  }, [isTocControlled, toc, uncontrolledTocId]);

  const toggleTheme = React.useCallback(() => {
    const next: DocsShellTheme = resolvedTheme === "dark" ? "light" : "dark";
    if (!isThemeControlled) setUncontrolledTheme(next);
    onThemeChange?.(next);
  }, [isThemeControlled, onThemeChange, resolvedTheme]);

  const activeEntry = React.useMemo(() => {
    for (const group of navGroups) {
      for (const item of group.items) {
        if (
          item.isActive ||
          (activeNavId !== undefined && item.id === activeNavId)
        ) {
          return { group, item };
        }
      }
    }
    const firstGroup = navGroups[0];
    const firstItem = firstGroup?.items[0];
    return firstGroup && firstItem
      ? { group: firstGroup, item: firstItem }
      : null;
  }, [navGroups, activeNavId]);

  const resolvedBreadcrumbs = React.useMemo<DocsShellBreadcrumbItem[]>(() => {
    if (breadcrumbs && breadcrumbs.length > 0) return breadcrumbs;
    if (!activeEntry) return [{ label: brandName }];
    return [
      { label: "Docs" },
      { label: activeEntry.group.label },
      { label: activeEntry.item.title },
    ];
  }, [breadcrumbs, activeEntry, brandName]);

  const shortcutsEnabled = enableShortcuts ?? !embedded;
  const sidebarInitiallyOpen = defaultSidebarOpen ?? !embedded;

  const commandGroups = React.useMemo<DocsCommandGroup[]>(() => {
    const pageGroups: DocsCommandGroup[] = navGroups.map((group) => ({
      value: group.label,
      items: group.items.map((item) => ({
        id: `nav:${item.id}`,
        label: item.title,
        group: group.label,
        kind: "nav",
        navItem: item,
        navGroup: group,
        icon: item.icon ?? <BookOpenIcon aria-hidden />,
        shortcut: item.shortcut,
      })),
    }));

    if (!showThemeToggle) return pageGroups;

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
  }, [navGroups, resolvedTheme, showThemeToggle]);

  const handleCommandSelect = (entry: DocsCommandEntry) => {
    setPaletteOpen(false);
    if (entry.kind === "nav" && entry.navItem && entry.navGroup) {
      onNavSelect?.(entry.navItem, entry.navGroup);
    } else if (entry.target === "toggle-theme") {
      toggleTheme();
    }
  };

  const handleTocSelect = (item: DocsShellTocItem) => {
    if (!isTocControlled) setUncontrolledTocId(item.id);
    onTocSelect?.(item.id);
    if (typeof document === "undefined") return;
    const el = document.getElementById(item.id);
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  return (
    <div
      data-slot="docs-shell"
      data-embedded={embedded || undefined}
      data-active-nav={activeEntry?.item.id}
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
        className={embedded ? "min-h-[540px]" : "min-h-svh"}
      >
        <DocsShellSidebar
          brandName={brandName}
          brandIcon={brandIcon}
          brandHref={brandHref}
          onBrandClick={onBrandClick}
          version={version}
          subtitle={subtitle}
          footerLabel={footerLabel}
          navGroups={navGroups}
          activeNavId={activeNavId}
          onNavSelect={onNavSelect}
          renderNavLink={renderNavLink}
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
              <Breadcrumbs className="min-w-0">
                <BreadcrumbList className="flex-nowrap overflow-hidden">
                  {resolvedBreadcrumbs.map((crumb, index) => {
                    const isLast = index === resolvedBreadcrumbs.length - 1;
                    const responsiveClass =
                      index === 0 && resolvedBreadcrumbs.length > 2
                        ? "hidden shrink-0 @md:inline-flex"
                        : !isLast
                          ? "hidden shrink-0 @sm:inline-flex"
                          : "min-w-0";

                    return (
                      <React.Fragment key={`${crumb.label}-${index}`}>
                        {index > 0 && (
                          <BreadcrumbSeparator
                            className={
                              index === 1 && resolvedBreadcrumbs.length > 2
                                ? "hidden shrink-0 @md:inline-flex"
                                : "hidden shrink-0 @sm:inline-flex"
                            }
                          />
                        )}
                        <BreadcrumbItem className={responsiveClass}>
                          {isLast ? (
                            <BreadcrumbPage className="truncate">
                              {crumb.label}
                            </BreadcrumbPage>
                          ) : crumb.href ? (
                            <BreadcrumbLink
                              href={crumb.href}
                              onClick={crumb.onClick}
                            >
                              {crumb.label}
                            </BreadcrumbLink>
                          ) : (
                            <span className="truncate text-muted-foreground">
                              {crumb.label}
                            </span>
                          )}
                        </BreadcrumbItem>
                      </React.Fragment>
                    );
                  })}
                </BreadcrumbList>
              </Breadcrumbs>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {headerActions}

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
                  <CommandPaletteInput placeholder={searchPlaceholder} />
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

              {showThemeToggle && (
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
              )}
            </div>
          </div>

          <div
            data-slot="docs-shell-body"
            className={cn(
              "mx-auto grid w-full max-w-5xl min-w-0 flex-1 gap-8 px-4 py-6 @md:px-6",
              toc.length > 0 && "@2xl:grid-cols-[minmax(0,1fr)_11.5rem]",
            )}
          >
            <article className="flex min-w-0 flex-col gap-6">
              {children}

              {(prevPage || nextPage) && (
                <nav
                  aria-label="Page pagination"
                  className="mt-2 grid gap-3 border-t border-border pt-5 @sm:grid-cols-2"
                >
                  {prevPage ? (
                    <DocsPagerCard direction="prev" page={prevPage} />
                  ) : (
                    <div />
                  )}
                  {nextPage && (
                    <DocsPagerCard direction="next" page={nextPage} />
                  )}
                </nav>
              )}
            </article>

            {toc.length > 0 && (
              <div className="hidden min-w-0 @2xl:block">
                <div className={cn(!embedded && "sticky top-16")}>
                  <TableOfContents aria-label="On this page">
                    <TableOfContentsTitle>On this page</TableOfContentsTitle>
                    <TableOfContentsList>
                      {toc.map((section) => (
                        <TableOfContentsItem
                          key={section.id}
                          active={resolvedTocId === section.id}
                          render={
                            section.href ? (
                              <a
                                href={section.href}
                                onClick={() => handleTocSelect(section)}
                              />
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleTocSelect(section)}
                              />
                            )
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
  );
}

export { DocsShell };

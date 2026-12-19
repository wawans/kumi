"use client";

import * as React from "react";
import { LightningIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { cn } from "@/lib/utils";

/* Types -------------------------------------------------------------------- */

export interface ConsoleNavItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string;
  href?: string;
  shortcut?: string;
  isActive?: boolean;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}

export interface ConsoleNavGroup {
  label: string;
  items: ConsoleNavItem[];
}

export interface ConsoleCommandAction {
  id: string;
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  onSelect?: () => void;
}

export interface ConsoleNavLinkRenderProps {
  className: string;
  "aria-current"?: "page";
  "data-active"?: true;
  onClick: (event: React.MouseEvent<HTMLElement>) => void;
  children: React.ReactNode;
}

export interface ConsoleShellProps extends React.ComponentProps<"div"> {
  /** Workspace name shown in the sidebar header and top utility bar. */
  workspaceName?: string;
  /** Optional custom workspace brand mark shown in the sidebar header. */
  workspaceIcon?: React.ReactNode;
  /** Optional environment badge shown in the top utility bar (e.g. "Production"). */
  environment?: string;
  /** Explicit section title shown in the top utility bar. Defaults to the active nav item label. */
  title?: string;
  /** Grouped sidebar navigation items. */
  navGroups?: ConsoleNavGroup[];
  /** Secondary navigation items anchored in the sidebar footer. */
  footerItems?: ConsoleNavItem[];
  /** Currently active navigation item id (marks matching item active). */
  activeNavId?: string;
  /** Optional callback fired when a navigation item is selected from the sidebar or ⌘K palette. */
  onNavSelect?: (item: ConsoleNavItem) => void;
  /** Optional router link adapter (e.g. Next.js Link or React Router Link) for nav items. */
  renderNavLink?: (
    item: ConsoleNavItem,
    props: ConsoleNavLinkRenderProps,
  ) => React.ReactNode;
  /** Optional action controls rendered in the top bar next to the ⌘K trigger. */
  headerActions?: React.ReactNode;
  /** Optional custom actions listed under "Actions" in the ⌘K Command Palette. */
  commandActions?: ConsoleCommandAction[];
  /** Placeholder text for the Command Palette search input. */
  searchPlaceholder?: string;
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

/* Internal command palette types ------------------------------------------- */

interface ConsoleCommandEntry {
  id: string;
  label: string;
  kind: "nav" | "action";
  navItem?: ConsoleNavItem;
  action?: ConsoleCommandAction;
  shortcut?: string;
  icon?: React.ReactNode;
}

interface ConsoleCommandGroup {
  value: string;
  items: ConsoleCommandEntry[];
}

/* Internal sidebar (reads SidebarProvider context for mobile dismiss) ------ */

function ConsoleShellSidebar({
  workspaceName,
  workspaceIcon,
  navGroups,
  footerItems,
  activeNavId,
  onNavSelect,
  renderNavLink,
}: {
  workspaceName: string;
  workspaceIcon?: React.ReactNode;
  navGroups: ConsoleNavGroup[];
  footerItems: ConsoleNavItem[];
  activeNavId?: string;
  onNavSelect?: (item: ConsoleNavItem) => void;
  renderNavLink?: ConsoleShellProps["renderNavLink"];
}) {
  const { isMobile, setOpenMobile } = useSidebar();

  const renderItem = (item: ConsoleNavItem) => {
    const isActive = item.isActive ?? activeNavId === item.id;
    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
      item.onClick?.(event);
      onNavSelect?.(item);
      if (isMobile) setOpenMobile(false);
    };

    const innerContent = (
      <>
        {item.icon}
        <span className="min-w-0 flex-1 truncate">{item.label}</span>
        {item.badge && (
          <span className="ml-auto shrink-0 rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground tabular-nums group-data-[collapsible=icon]/sidebar:hidden">
            {item.badge}
          </span>
        )}
      </>
    );

    if (renderNavLink) {
      return renderNavLink(item, {
        className: cn(sidebarMenuButtonVariants()),
        "aria-current": isActive ? "page" : undefined,
        "data-active": isActive ? true : undefined,
        onClick: handleClick,
        children: innerContent,
      });
    }

    if (item.href) {
      return (
        <a
          href={item.href}
          data-slot="sidebar-menu-button"
          data-active={isActive || undefined}
          aria-current={isActive ? "page" : undefined}
          onClick={handleClick}
          className={cn(sidebarMenuButtonVariants())}
        >
          {innerContent}
        </a>
      );
    }

    return (
      <>
        <SidebarMenuButton
          icon={item.icon}
          tooltip={item.label}
          isActive={isActive}
          onClick={handleClick}
          className={item.badge ? "pr-8" : undefined}
        >
          {item.label}
        </SidebarMenuButton>
        {item.badge && (
          <span
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground tabular-nums group-data-[collapsible=icon]/sidebar:hidden"
          >
            {item.badge}
          </span>
        )}
      </>
    );
  };

  return (
    <Sidebar collapsible="icon" aria-label={`${workspaceName} sidebar`}>
      <SidebarHeader className="flex-row items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2 group-data-[collapsible=icon]/sidebar:hidden">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
            {workspaceIcon ?? (
              <LightningIcon aria-hidden weight="fill" className="size-3.5" />
            )}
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
                    {renderItem(item)}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </nav>
      </SidebarContent>

      {footerItems.length > 0 && (
        <SidebarFooter>
          <SidebarMenu>
            {footerItems.map((item) => (
              <SidebarMenuItem key={item.id}>
                {renderItem(item)}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarFooter>
      )}
      <SidebarRail />
    </Sidebar>
  );
}

/* Main ConsoleShell component ---------------------------------------------- */

/**
 * Responsive developer console application shell composing a collapsible
 * icon-rail Sidebar, top utility bar, ⌘K CommandPalette, and a router-agnostic
 * `children` workspace canvas.
 */
function ConsoleShell({
  workspaceName = "Workspace",
  workspaceIcon,
  environment,
  title,
  navGroups = [],
  footerItems = [],
  activeNavId,
  onNavSelect,
  renderNavLink,
  headerActions,
  commandActions,
  searchPlaceholder = "Jump to section or run an action…",
  embedded = false,
  defaultSidebarOpen,
  enableShortcuts,
  className,
  children,
  ...props
}: ConsoleShellProps) {
  const [paletteOpen, setPaletteOpen] = React.useState(false);

  const shortcutsEnabled = enableShortcuts ?? !embedded;
  const sidebarInitiallyOpen = defaultSidebarOpen ?? !embedded;

  const allNavItems = React.useMemo(
    () => [...navGroups.flatMap((group) => group.items), ...footerItems],
    [navGroups, footerItems],
  );

  const activeItem = React.useMemo(
    () =>
      allNavItems.find(
        (item) =>
          item.isActive ||
          (activeNavId !== undefined && item.id === activeNavId),
      ) ?? allNavItems[0],
    [allNavItems, activeNavId],
  );

  const resolvedTitle = title ?? activeItem?.label ?? "Overview";

  const commandGroups = React.useMemo<ConsoleCommandGroup[]>(() => {
    const groups: ConsoleCommandGroup[] = [];
    if (allNavItems.length > 0) {
      groups.push({
        value: "Navigation",
        items: allNavItems.map((item) => ({
          id: `nav-${item.id}`,
          label: item.label,
          kind: "nav",
          navItem: item,
          shortcut: item.shortcut,
          icon: item.icon,
        })),
      });
    }
    if (commandActions && commandActions.length > 0) {
      groups.push({
        value: "Actions",
        items: commandActions.map((action) => ({
          id: `action-${action.id}`,
          label: action.label,
          kind: "action",
          action,
          shortcut: action.shortcut,
          icon: action.icon,
        })),
      });
    }
    return groups;
  }, [allNavItems, commandActions]);

  const handleCommandSelect = React.useCallback(
    (entry: ConsoleCommandEntry) => {
      setPaletteOpen(false);
      if (entry.kind === "nav" && entry.navItem) {
        onNavSelect?.(entry.navItem);
      } else if (entry.kind === "action") {
        entry.action?.onSelect?.();
      }
    },
    [onNavSelect],
  );

  return (
    <div
      data-slot="console-shell"
      data-embedded={embedded || undefined}
      data-active-nav={activeItem?.id}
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
        className={embedded ? "min-h-[540px]" : "min-h-svh"}
      >
        <ConsoleShellSidebar
          workspaceName={workspaceName}
          workspaceIcon={workspaceIcon}
          navGroups={navGroups}
          footerItems={footerItems}
          activeNavId={activeNavId}
          onNavSelect={onNavSelect}
          renderNavLink={renderNavLink}
        />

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
                {resolvedTitle}
              </span>
              {environment && (
                <Badge
                  appearance="dot"
                  variant="success"
                  className="hidden shrink-0 @lg:inline-flex"
                >
                  {environment}
                </Badge>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-2">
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
                  <CommandPaletteInput placeholder={searchPlaceholder} />
                  <CommandPaletteEmpty>
                    No matching sections or actions.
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
            {children}
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

export { ConsoleShell };

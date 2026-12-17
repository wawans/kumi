import * as React from "react";
import {
  ArrowSquareOutIcon,
  BookOpenIcon,
  GithubLogoIcon,
  GridFourIcon,
  LayoutIcon,
  MagnifyingGlassIcon,
  MoonIcon,
  PaletteIcon,
  RobotIcon,
  SparkleIcon,
  SunIcon,
  TerminalIcon,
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
  useSidebar,
} from "@/components/ui/sidebar";
import { DocsCommandPalette } from "@/components/DocsCommandPalette";
import { useTheme } from "@/components/ThemeContext";
import {
  CATEGORIES,
  GUIDES,
  REPO_URL,
  TOTAL_REGISTRY_COUNT,
  getCategoryMeta,
  getComponentBySlug,
  getComponentsByCategory,
  getItemPath,
} from "@/data/catalog";
import { RouteLink, useRouter, withBasePath } from "@/router";
import pkg from "../../package.json";

function GuideIcon({ path }: { path: string }) {
  switch (path) {
    case "/":
      return <BookOpenIcon aria-hidden />;
    case "/docs/installation":
      return <TerminalIcon aria-hidden />;
    case "/docs/tokens":
      return <PaletteIcon aria-hidden />;
    case "/docs/skills":
      return <SparkleIcon aria-hidden />;
    case "/components":
      return <GridFourIcon aria-hidden />;
    case "/blocks":
      return <LayoutIcon aria-hidden />;
    default:
      return <RobotIcon aria-hidden />;
  }
}

function DocsSidebarNav({ onOpenSearch }: { onOpenSearch: () => void }) {
  const { pathname, navigate } = useRouter();
  const { isMobile, setOpenMobile } = useSidebar();

  const go = (to: string) => {
    navigate(to);
    if (isMobile) setOpenMobile(false);
  };

  return (
    <Sidebar collapsible="offcanvas" className="md:sticky md:top-0 md:h-svh">
      <SidebarHeader className="gap-2.5 p-3">
        <RouteLink
          to="/"
          onClick={() => {
            if (isMobile) setOpenMobile(false);
          }}
          className="flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-[1.5px] focus-visible:ring-ring/50"
        >
          <img
            src={withBasePath("/icon.svg")}
            alt=""
            className="size-7 shrink-0 rounded-md"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold tracking-tight text-foreground">
                Kumi
              </span>
              <Badge variant="neutral" className="px-1.5 py-0 text-[10px]">
                v{pkg.version}
              </Badge>
            </div>
            <p className="truncate text-[11px] text-muted-foreground">
              @kumi · {TOTAL_REGISTRY_COUNT} registry items
            </p>
          </div>
        </RouteLink>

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
        <SidebarGroup>
          <SidebarGroupLabel>Getting Started</SidebarGroupLabel>
          <SidebarMenu>
            {GUIDES.map((guide) => {
              if (guide.external && guide.href) {
                return (
                  <SidebarMenuItem key={guide.path}>
                    <a
                      href={guide.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-7 w-full items-center gap-2 rounded-md px-2 text-xs font-medium text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[1.5px] focus-visible:ring-ring/50 [&_svg]:size-3.5 [&_svg]:shrink-0"
                    >
                      <RobotIcon aria-hidden />
                      <span className="flex-1 truncate">{guide.title}</span>
                      <ArrowSquareOutIcon
                        className="size-3 text-muted-foreground/70"
                        aria-hidden
                      />
                    </a>
                  </SidebarMenuItem>
                );
              }

              const active = pathname === guide.path;
              return (
                <SidebarMenuItem key={guide.path}>
                  <SidebarMenuButton
                    size="sm"
                    isActive={active}
                    icon={<GuideIcon path={guide.path} />}
                    onClick={() => go(guide.path)}
                  >
                    {guide.title}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>

        <Separator />

        <div className="flex flex-col gap-2">
          {CATEGORIES.map((category) => {
            const items = getComponentsByCategory(category.id);
            return (
              <Collapsible key={category.id} defaultOpen>
                <SidebarGroup className="gap-0.5">
                  <CollapsibleTrigger className="flex h-6 w-full cursor-pointer items-center gap-1.5 rounded-md px-2 text-[11px] font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[1.5px] focus-visible:ring-ring/50 [&>svg]:size-3">
                    <span className="truncate">{category.label}</span>
                    <span className="ml-auto text-[10px] tabular-nums text-muted-foreground/75">
                      {items.length}
                    </span>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenu className="mt-0.5 pl-2">
                      {items.map((item) => {
                        const itemPath = getItemPath(item);
                        const active = pathname === itemPath;
                        return (
                          <SidebarMenuItem key={item.slug}>
                            <a
                              href={withBasePath(itemPath)}
                              aria-current={active ? "page" : undefined}
                              data-active={active || undefined}
                              onClick={(e) => {
                                if (
                                  e.metaKey ||
                                  e.ctrlKey ||
                                  e.shiftKey ||
                                  e.altKey ||
                                  e.button !== 0
                                ) {
                                  return;
                                }
                                e.preventDefault();
                                go(itemPath);
                              }}
                              className="flex h-7 w-full items-center justify-between gap-2 rounded-md px-2 text-xs font-medium text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[1.5px] focus-visible:ring-ring/50 data-[active=true]:bg-accent data-[active=true]:text-foreground"
                            >
                              <span className="truncate">{item.title}</span>
                              {item.type === "registry:block" &&
                                category.id !== "blocks" && (
                                  <span className="rounded bg-muted px-1 py-0.25 text-[10px] font-normal text-muted-foreground">
                                    Block
                                  </span>
                                )}
                            </a>
                          </SidebarMenuItem>
                        );
                      })}
                    </SidebarMenu>
                  </CollapsibleContent>
                </SidebarGroup>
              </Collapsible>
            );
          })}
        </div>
      </SidebarContent>

      <SidebarFooter className="p-2.5">
        <div className="flex items-center justify-between gap-2 px-1 text-[11px] text-muted-foreground">
          <span>Base UI · Tailwind v4</span>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
          >
            <GithubLogoIcon className="size-3.5" aria-hidden />
            <span>GitHub</span>
          </a>
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}

function TopBreadcrumbs() {
  const { pathname, navigate } = useRouter();

  const onNav = (to: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  if (pathname === "/") {
    return (
      <Breadcrumbs className="min-w-0">
        <BreadcrumbList className="flex-nowrap overflow-hidden">
          <BreadcrumbItem className="min-w-0">
            <BreadcrumbPage className="truncate">Overview</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumbs>
    );
  }

  if (pathname.startsWith("/blocks/")) {
    const slug = pathname.slice("/blocks/".length);
    const item = getComponentBySlug(slug);

    return (
      <Breadcrumbs className="min-w-0">
        <BreadcrumbList className="flex-nowrap overflow-hidden">
          <BreadcrumbItem className="hidden shrink-0 lg:inline-flex">
            <BreadcrumbLink href={withBasePath("/")} onClick={onNav("/")}>
              Docs
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="hidden shrink-0 lg:inline-flex" />
          <BreadcrumbItem className="shrink-0">
            <BreadcrumbLink
              href={withBasePath("/blocks")}
              onClick={onNav("/blocks")}
            >
              Blocks
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="shrink-0" />
          <BreadcrumbItem className="min-w-0">
            <BreadcrumbPage className="truncate">
              {item?.title ?? slug}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumbs>
    );
  }

  if (pathname.startsWith("/components/")) {
    const slug = pathname.slice("/components/".length);
    const item = getComponentBySlug(slug);
    const cat = item ? getCategoryMeta(item.category) : null;

    return (
      <Breadcrumbs className="min-w-0">
        <BreadcrumbList className="flex-nowrap overflow-hidden">
          <BreadcrumbItem className="hidden shrink-0 lg:inline-flex">
            <BreadcrumbLink href={withBasePath("/")} onClick={onNav("/")}>
              Docs
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="hidden shrink-0 lg:inline-flex" />
          <BreadcrumbItem className="shrink-0">
            <BreadcrumbLink
              href={withBasePath("/components")}
              onClick={onNav("/components")}
            >
              Components
            </BreadcrumbLink>
          </BreadcrumbItem>
          {cat && (
            <>
              <BreadcrumbSeparator className="hidden shrink-0 lg:inline-flex" />
              <BreadcrumbItem className="hidden shrink-0 lg:inline-flex">
                <span className="truncate text-muted-foreground">
                  {cat.label}
                </span>
              </BreadcrumbItem>
            </>
          )}
          <BreadcrumbSeparator className="shrink-0" />
          <BreadcrumbItem className="min-w-0">
            <BreadcrumbPage className="truncate">
              {item?.title ?? slug}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumbs>
    );
  }

  const guide = GUIDES.find((g) => g.path === pathname);

  return (
    <Breadcrumbs className="min-w-0">
      <BreadcrumbList className="flex-nowrap overflow-hidden">
        <BreadcrumbItem className="shrink-0">
          <BreadcrumbLink href={withBasePath("/")} onClick={onNav("/")}>
            Docs
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator className="shrink-0" />
        <BreadcrumbItem className="min-w-0">
          <BreadcrumbPage className="truncate">
            {guide?.title ?? "Not Found"}
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumbs>
  );
}

export function DocsLayout({ children }: { children: React.ReactNode }) {
  const { theme, toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = React.useState(false);

  return (
    <SidebarProvider defaultOpen>
      <DocsSidebarNav onOpenSearch={() => setSearchOpen(true)} />

      <SidebarInset className="min-h-svh">
        <header className="sticky top-0 z-30 flex h-12 shrink-0 items-center justify-between gap-3 border-b border-border bg-background/90 px-4 backdrop-blur-xs">
          <div className="flex min-w-0 items-center gap-2">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-4" />
            <TopBreadcrumbs />
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <Button
              variant="secondary"
              size="xs"
              onClick={() => setSearchOpen(true)}
              className="hidden gap-2 px-2 text-muted-foreground sm:inline-flex"
              aria-label="Search documentation"
            >
              <MagnifyingGlassIcon className="size-3.5" aria-hidden />
              <span>Search…</span>
              <Kbd className="text-[10px]">⌘K</Kbd>
            </Button>

            <Button
              variant="ghost"
              size="xs"
              shape="square"
              onClick={() => setSearchOpen(true)}
              className="sm:hidden"
              aria-label="Search documentation"
            >
              <MagnifyingGlassIcon className="size-4" aria-hidden />
            </Button>

            <Button
              variant="ghost"
              size="xs"
              shape="square"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >
              {theme === "dark" ? (
                <SunIcon className="size-4" aria-hidden />
              ) : (
                <MoonIcon className="size-4" aria-hidden />
              )}
            </Button>

            <Button
              variant="ghost"
              size="xs"
              shape="square"
              aria-label="View Kumi on GitHub"
              title="View Kumi on GitHub"
              render={
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <GithubLogoIcon className="size-4" aria-hidden />
            </Button>
          </div>
        </header>

        <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </div>
      </SidebarInset>

      <DocsCommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
    </SidebarProvider>
  );
}

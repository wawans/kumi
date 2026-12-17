import * as React from "react";
import {
  ArrowCounterClockwiseIcon,
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  DesktopIcon,
  DeviceMobileIcon,
  DeviceTabletIcon,
  MagnifyingGlassIcon,
  TerminalWindowIcon,
} from "@phosphor-icons/react";

import type { ComponentCatalogItem, ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header";
import { Skeleton } from "@/components/ui/skeleton";
import { BLOCKS, getItemPath } from "@/data/catalog";
import { loadComponentDoc } from "@/data/docs-loader";
import { cn } from "@/lib/utils";
import { RouteLink, usePageTitle } from "@/router";

type PreviewViewport = "desktop" | "tablet" | "mobile";
type BlockGroupId = "all" | "templates" | "layout" | "data" | "actions";

const VIEWPORT_OPTIONS: Array<{
  id: PreviewViewport;
  label: string;
  widthHint: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}> = [
  { id: "desktop", label: "Desktop", widthHint: "100%", icon: DesktopIcon },
  { id: "tablet", label: "Tablet", widthHint: "768px", icon: DeviceTabletIcon },
  { id: "mobile", label: "Mobile", widthHint: "390px", icon: DeviceMobileIcon },
];

const BLOCK_GROUP_META: Record<
  Exclude<BlockGroupId, "all">,
  { label: string }
> = {
  templates: { label: "Full-Page Templates" },
  layout: { label: "Headers & Layout" },
  data: { label: "Data & Workspaces" },
  actions: { label: "Dialogs & Actions" },
};

const BLOCK_GROUP_ORDER: Array<Exclude<BlockGroupId, "all">> = [
  "templates",
  "layout",
  "data",
  "actions",
];

const BLOCK_GROUP_BY_SLUG: Record<string, Exclude<BlockGroupId, "all">> = {
  "page-header": "layout",
  "resource-list": "data",
  "data-table": "data",
  artifacts: "data",
  "delete-resource": "actions",
};

function getBlockGroup(slug: string): Exclude<BlockGroupId, "all"> {
  if (slug in BLOCK_GROUP_BY_SLUG) return BLOCK_GROUP_BY_SLUG[slug];
  if (
    slug.includes("table") ||
    slug.includes("list") ||
    slug.includes("artifact")
  ) {
    return "data";
  }
  if (slug.includes("header") || slug.includes("nav")) {
    return "layout";
  }
  if (slug.includes("delete") || slug.includes("dialog")) {
    return "actions";
  }
  return "templates";
}

function BlockGalleryCard({
  block,
  viewport,
}: {
  block: ComponentCatalogItem;
  viewport: PreviewViewport;
}) {
  const [doc, setDoc] = React.useState<ComponentDoc | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [resetKey, setResetKey] = React.useState(0);
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const installCommand = `pnpm dlx shadcn@latest add @kumi/${block.slug}`;
  const blockPath = getItemPath(block);
  const group = getBlockGroup(block.slug);

  React.useEffect(() => {
    let active = true;
    setLoading(true);
    loadComponentDoc(block.slug)
      .then((loaded) => {
        if (active) setDoc(loaded);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [block.slug]);

  React.useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const copyCommand = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(installCommand);
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch {
      if (typeof document !== "undefined") {
        const ta = document.createElement("textarea");
        ta.value = installCommand;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      data-slot="block-gallery-card"
      aria-label={block.title}
      className="min-w-0 overflow-hidden rounded-lg bg-card ring-1 ring-border"
    >
      {/* Card Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border bg-elevated px-4 py-3">
        <div className="grid min-w-0 flex-1 gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <RouteLink
              to={blockPath}
              className="text-sm font-semibold text-foreground hover:underline"
            >
              {block.title}
            </RouteLink>
            <Badge variant="neutral">{BLOCK_GROUP_META[group].label}</Badge>
            <Badge variant="beta" className="font-mono text-[11px]">
              @kumi/{block.slug}
            </Badge>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {block.description}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <Button
            type="button"
            variant="ghost"
            size="xs"
            shape="square"
            onClick={() => setResetKey((k) => k + 1)}
            aria-label={`Reset ${block.title} preview`}
            title="Reset preview state"
          >
            <ArrowCounterClockwiseIcon aria-hidden />
          </Button>
          <Button
            variant="secondary"
            size="xs"
            render={<RouteLink to={blockPath} />}
          >
            View docs
            <ArrowRightIcon aria-hidden />
          </Button>
        </div>
      </div>

      {/* Live Preview Stage */}
      <div className="min-w-0 overflow-x-auto bg-canvas p-4 sm:p-5">
        <div
          data-slot="block-preview-frame"
          data-viewport={viewport}
          className={cn(
            "min-w-0 transition-[max-width] duration-200",
            viewport === "desktop" && "w-full",
            viewport === "tablet" &&
              "mx-auto w-full max-w-[768px] overflow-hidden rounded-lg bg-background p-3 ring-1 ring-border shadow-xs",
            viewport === "mobile" &&
              "mx-auto w-full max-w-[390px] overflow-hidden rounded-lg bg-background p-3 ring-1 ring-border shadow-xs",
          )}
        >
          {loading ? (
            <div className="grid gap-3">
              <Skeleton className="h-10 w-1/2 rounded-md" />
              <Skeleton className="h-36 w-full rounded-lg" />
            </div>
          ) : doc ? (
            <div
              key={resetKey}
              className={cn(
                "min-w-0 w-full",
                doc.hero.layout === "default" &&
                  "flex min-h-[140px] flex-wrap items-center justify-center gap-3 rounded-lg bg-card p-6 ring-1 ring-border",
                doc.hero.layout === "padded" && "grid gap-4",
                doc.hero.layout === "flush" && "overflow-hidden",
              )}
            >
              {doc.hero.render()}
            </div>
          ) : (
            <div className="rounded-lg bg-card p-6 text-xs text-muted-foreground ring-1 ring-border">
              Preview unavailable for{" "}
              <code className="font-mono">{block.slug}</code>.
            </div>
          )}
        </div>
      </div>

      {/* CLI Footer Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-elevated px-4 py-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md bg-muted px-2.5 py-1.5 ring-1 ring-border">
          <TerminalWindowIcon
            className="size-3.5 shrink-0 text-muted-foreground"
            aria-hidden
          />
          <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap scrollbar-hide font-mono text-[11px] text-foreground">
            {installCommand}
          </code>
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={copyCommand}
            aria-label={
              copied
                ? `Copied ${block.slug} install command`
                : `Copy ${block.slug} install command`
            }
            className="h-6 shrink-0 gap-1 px-1.5 text-[11px]"
          >
            {copied ? (
              <>
                <CheckIcon
                  className="text-success-tint-foreground"
                  aria-hidden
                />
                Copied
              </>
            ) : (
              <>
                <CopyIcon aria-hidden />
                Copy
              </>
            )}
          </Button>
        </div>

        <RouteLink
          to={blockPath}
          className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <span>API &amp; source</span>
          <ArrowRightIcon className="size-3.5" aria-hidden />
        </RouteLink>
        <span className="sr-only" aria-live="polite">
          {copied ? `Copied ${installCommand}` : ""}
        </span>
      </div>
    </section>
  );
}

export function BlocksIndexPage() {
  usePageTitle("Blocks — Kumi UI");

  const [query, setQuery] = React.useState("");
  const [selectedGroup, setSelectedGroup] =
    React.useState<BlockGroupId>("all");
  const [viewport, setViewport] = React.useState<PreviewViewport>("desktop");

  const availableGroups = React.useMemo(() => {
    return BLOCK_GROUP_ORDER.map((id) => ({
      id,
      label: BLOCK_GROUP_META[id].label,
      count: BLOCKS.filter((b) => getBlockGroup(b.slug) === id).length,
    })).filter((g) => g.count > 0);
  }, []);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOCKS.filter((item) => {
      if (selectedGroup !== "all" && getBlockGroup(item.slug) !== selectedGroup) {
        return false;
      }
      if (!q) return true;
      const groupLabel = BLOCK_GROUP_META[getBlockGroup(item.slug)].label.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        groupLabel.includes(q) ||
        item.aliases.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [query, selectedGroup]);

  return (
    <div className="grid min-w-0 gap-6">
      <PageHeader>
        <PageHeaderRow>
          <PageHeaderHeading>
            <PageHeaderTitle>
              <span>Blocks</span>
              <Badge variant="beta">{BLOCKS.length}</Badge>
            </PageHeaderTitle>
            <PageHeaderDescription>
              Composed console blocks and full-page templates built on Kumi UI
              primitives. Preview responsive layouts at Desktop, Tablet, and
              Mobile widths, then copy the shadcn CLI install command.
            </PageHeaderDescription>
          </PageHeaderHeading>

          <PageHeaderActions>
            <div
              role="group"
              aria-label="Preview viewport width"
              className="inline-flex items-center gap-0.5 rounded-lg bg-muted p-1 ring-1 ring-border"
            >
              {VIEWPORT_OPTIONS.map((option) => {
                const Icon = option.icon;
                const active = viewport === option.id;
                return (
                  <Button
                    key={option.id}
                    type="button"
                    size="xs"
                    variant={active ? "secondary" : "ghost"}
                    aria-pressed={active}
                    onClick={() => setViewport(option.id)}
                    title={`${option.label} (${option.widthHint})`}
                    className={cn(
                      "gap-1.5",
                      active && "shadow-xs ring-1 ring-border",
                    )}
                  >
                    <Icon className="size-3.5" aria-hidden />
                    <span>{option.label}</span>
                  </Button>
                );
              })}
            </div>
          </PageHeaderActions>
        </PageHeaderRow>
      </PageHeader>

      <div className="grid min-w-0 gap-3">
        <InputGroup className="max-w-md">
          <InputGroupAddon>
            <MagnifyingGlassIcon className="size-4" aria-hidden />
          </InputGroupAddon>
          <InputGroupInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter blocks by name, slug, or keyword (e.g. table, header, diff)…"
            aria-label="Filter blocks"
          />
        </InputGroup>

        <div className="flex flex-wrap gap-1.5">
          <Button
            size="xs"
            variant={selectedGroup === "all" ? "primary" : "secondary"}
            onClick={() => setSelectedGroup("all")}
          >
            All ({BLOCKS.length})
          </Button>
          {availableGroups.map((group) => (
            <Button
              key={group.id}
              size="xs"
              variant={selectedGroup === group.id ? "primary" : "secondary"}
              onClick={() => setSelectedGroup(group.id)}
            >
              {group.label} ({group.count})
            </Button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <Empty
          className="py-12"
          title="No matching blocks"
          description="Try clearing your search filter or switching category pills."
        />
      ) : (
        <div className="grid min-w-0 gap-6">
          {filtered.map((block) => (
            <BlockGalleryCard
              key={block.slug}
              block={block}
              viewport={viewport}
            />
          ))}
        </div>
      )}
    </div>
  );
}

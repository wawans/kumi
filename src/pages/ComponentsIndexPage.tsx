import * as React from "react";
import { ArrowRightIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";

import type { CategoryId } from "@/components/types";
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
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header";
import {
  CATEGORIES,
  COMPONENTS,
  getCategoryMeta,
  getItemPath,
} from "@/data/catalog";
import { RouteLink, usePageTitle } from "@/router";

export function ComponentsIndexPage() {
  usePageTitle("Components — Kumi UI");

  const [query, setQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<
    CategoryId | "all"
  >("all");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMPONENTS.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const catLabel = getCategoryMeta(item.category).label.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        catLabel.includes(q) ||
        item.aliases.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  return (
    <div className="grid min-w-0 gap-6">
      <PageHeader>
        <PageHeaderRow>
          <PageHeaderHeading>
            <PageHeaderTitle>
              <span>Components</span>
              <Badge variant="neutral">{COMPONENTS.length}</Badge>
            </PageHeaderTitle>
            <PageHeaderDescription>
              All {COMPONENTS.length} Kumi UI components and composed blocks.
              Each page includes interactive previews, CLI and manual source
              install, usage examples, and a full API Reference.
            </PageHeaderDescription>
          </PageHeaderHeading>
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
            placeholder="Filter by name, slug, or keyword (e.g. modal, shiki, form)…"
            aria-label="Filter components"
          />
        </InputGroup>

        <div className="flex flex-wrap gap-1.5">
          <Button
            size="xs"
            variant={selectedCategory === "all" ? "primary" : "secondary"}
            onClick={() => setSelectedCategory("all")}
          >
            All ({COMPONENTS.length})
          </Button>
          {CATEGORIES.map((cat) => {
            const count = COMPONENTS.filter((c) => c.category === cat.id).length;
            return (
              <Button
                key={cat.id}
                size="xs"
                variant={selectedCategory === cat.id ? "primary" : "secondary"}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label} ({count})
              </Button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <Empty
          className="py-12"
          title="No matching components"
          description="Try clearing your filter or searching with ⌘K."
        />
      ) : (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => {
            const cat = getCategoryMeta(item.category);
            return (
              <RouteLink
                key={item.slug}
                to={getItemPath(item)}
                className="group flex min-w-0 flex-col justify-between gap-3 overflow-hidden rounded-lg bg-card p-4 ring-1 ring-border transition-colors hover:bg-muted/50"
              >
                <div className="grid min-w-0 gap-1.5">
                  <div className="flex min-w-0 flex-wrap items-center justify-between gap-1.5">
                    <span className="min-w-0 truncate text-sm font-semibold text-foreground group-hover:underline">
                      {item.title}
                    </span>
                    <Badge
                      variant={
                        item.type === "registry:block" ? "beta" : "neutral"
                      }
                      className="max-w-full shrink-0 truncate"
                    >
                      {item.type === "registry:block" ? "Block" : cat.label}
                    </Badge>
                  </div>
                  <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                <div className="flex min-w-0 items-center justify-between gap-2 text-[11px] text-muted-foreground">
                  <code className="min-w-0 truncate font-mono">
                    @kumi/{item.slug}
                  </code>
                  <ArrowRightIcon
                    className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </div>
              </RouteLink>
            );
          })}
        </div>
      )}
    </div>
  );
}

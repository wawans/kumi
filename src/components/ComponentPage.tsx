import * as React from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  PackageIcon,
} from "@phosphor-icons/react";

import { ApiTable } from "@/components/ApiTable";
import { ComponentPreview } from "@/components/ComponentPreview";
import { InstallTabs } from "@/components/InstallTabs";
import type { ComponentCatalogItem, ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { CodeHighlighted } from "@/components/ui/code-highlighted";
import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  TableOfContents,
  useTableOfContentsActiveId,
} from "@/components/ui/table-of-contents";
import {
  getCategoryMeta,
  getComponentBySlug,
  getComponentNeighbors,
  getItemPath,
} from "@/data/catalog";
import { loadComponentDoc } from "@/data/docs-loader";
import { RouteLink, usePageTitle } from "@/router";

interface TocEntry {
  id: string;
  label: string;
  indented?: boolean;
}

export function ComponentPage({ item }: { item: ComponentCatalogItem }) {
  usePageTitle(`${item.title} — Kumi UI`);

  const [doc, setDoc] = React.useState<ComponentDoc | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let active = true;
    setLoading(true);
    loadComponentDoc(item.slug)
      .then((loaded) => {
        if (active) setDoc(loaded);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [item.slug]);

  const category = getCategoryMeta(item.category);
  const { prev, next } = getComponentNeighbors(item.slug);

  const tocEntries = React.useMemo<TocEntry[]>(() => {
    const list: TocEntry[] = [
      { id: "preview", label: "Preview" },
      { id: "installation", label: "Installation" },
      { id: "usage", label: "Usage" },
    ];
    if (doc && doc.examples.length > 0) {
      list.push({ id: "examples", label: "Examples" });
      for (const ex of doc.examples) {
        list.push({ id: `example-${ex.id}`, label: ex.title, indented: true });
      }
    }
    list.push({ id: "api-reference", label: "API Reference" });
    if (doc && doc.notes.length > 0) {
      list.push({ id: "accessibility", label: "Accessibility & Notes" });
    }
    return list;
  }, [doc]);

  const tocIds = React.useMemo(() => tocEntries.map((e) => e.id), [tocEntries]);

  const { activeId, selectSection } = useTableOfContentsActiveId({
    ids: tocIds,
    offset: 72,
  });

  const regDeps = item.registryDependencies
    .map((dep) => dep.replace(/^@kumi\//, ""))
    .filter((dep) => dep !== "utils");

  return (
    <div className="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_13rem]">
      <article className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
        {/* 1. Header & Metadata */}
        <PageHeader>
          <PageHeaderRow>
            <PageHeaderHeading>
              <PageHeaderTitle>
                <span>{item.title}</span>
                <Badge variant={item.type === "registry:block" ? "beta" : "neutral"}>
                  {item.type === "registry:block" ? "Block" : category.label}
                </Badge>
              </PageHeaderTitle>
              <PageHeaderDescription>{item.description}</PageHeaderDescription>
            </PageHeaderHeading>
          </PageHeaderRow>

          {(regDeps.length > 0 || item.dependencies.length > 0) && (
            <div className="flex flex-wrap items-center gap-1.5 pb-1">
              {regDeps.map((dep) => {
                const depItem = getComponentBySlug(dep);
                const depPath = depItem
                  ? getItemPath(depItem)
                  : `/components/${dep}`;
                return (
                  <RouteLink key={dep} to={depPath}>
                    <Badge
                      variant="outline"
                      className="cursor-pointer font-mono text-[11px] transition-colors hover:bg-accent"
                    >
                      @kumi/{dep}
                    </Badge>
                  </RouteLink>
                );
              })}
              {item.dependencies.map((pkg) => (
                <Badge
                  key={pkg}
                  variant="neutral"
                  className="gap-1 font-mono text-[11px]"
                >
                  <PackageIcon className="size-3" aria-hidden />
                  {pkg}
                </Badge>
              ))}
            </div>
          )}
        </PageHeader>

        {loading ? (
          <div className="grid gap-4">
            <Skeleton className="h-52 w-full rounded-lg" />
            <Skeleton className="h-28 w-full rounded-lg" />
            <Skeleton className="h-44 w-full rounded-lg" />
          </div>
        ) : !doc ? (
          <div className="rounded-lg bg-card p-6 text-sm text-muted-foreground ring-1 ring-border">
            Documentation module for <code className="font-mono">{item.slug}</code> is not available yet.
          </div>
        ) : (
          <>
            {/* 2. Hero Preview */}
            <section id="preview" className="grid min-w-0 gap-3">
              <h2 className="text-base font-semibold tracking-tight text-foreground">
                Preview
              </h2>
              {doc.hero.description && (
                <p className="text-sm text-muted-foreground">
                  {doc.hero.description}
                </p>
              )}
              <ComponentPreview
                title={doc.hero.title ?? item.title}
                code={doc.hero.code}
                render={doc.hero.render}
                layout={doc.hero.layout}
                expandable={doc.hero.expandable}
              />
            </section>

            {/* 3. Installation */}
            <section id="installation" className="grid min-w-0 gap-3">
              <h2 className="text-base font-semibold tracking-tight text-foreground">
                Installation
              </h2>
              <InstallTabs item={item} />
            </section>

            {/* 4. Usage */}
            <section id="usage" className="grid min-w-0 gap-3">
              <h2 className="text-base font-semibold tracking-tight text-foreground">
                Usage
              </h2>
              <CodeHighlighted
                code={doc.usage}
                lang="tsx"
                showCopyButton
                className="text-xs"
              />
            </section>

            {/* 5. Examples & Variations */}
            {doc.examples.length > 0 && (
              <section id="examples" className="grid min-w-0 gap-6">
                <h2 className="text-base font-semibold tracking-tight text-foreground">
                  Examples
                </h2>
                {doc.examples.map((example) => (
                  <div
                    key={example.id}
                    id={`example-${example.id}`}
                    className="grid min-w-0 gap-2.5"
                  >
                    <div className="grid gap-0.5">
                      <h3 className="text-sm font-semibold text-foreground">
                        {example.title}
                      </h3>
                      {example.description && (
                        <p className="text-xs leading-relaxed text-muted-foreground">
                          {example.description}
                        </p>
                      )}
                    </div>
                    <ComponentPreview
                      title={`${item.title} — ${example.title}`}
                      code={example.code}
                      render={example.render}
                      layout={example.layout}
                      expandable={example.expandable}
                    />
                  </div>
                ))}
              </section>
            )}

            {/* 6. API Reference */}
            <section id="api-reference" className="grid min-w-0 gap-4">
              <div className="grid gap-1.5">
                <h2 className="text-base font-semibold tracking-tight text-foreground">
                  API Reference
                </h2>
                {doc.exports && doc.exports.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs text-muted-foreground">
                      Exports:
                    </span>
                    {doc.exports.map((sym) => (
                      <Badge
                        key={sym}
                        variant="neutral"
                        className="font-mono text-[11px]"
                      >
                        {sym}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              <ApiTable sections={doc.api} />
            </section>

            {/* 7. Accessibility & Composition Notes */}
            {doc.notes.length > 0 && (
              <section id="accessibility" className="grid min-w-0 gap-3">
                <h2 className="text-base font-semibold tracking-tight text-foreground">
                  Accessibility &amp; Composition
                </h2>
                <ul className="grid gap-2 rounded-lg bg-card p-4 ring-1 ring-border">
                  {doc.notes.map((note, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                    >
                      <CheckCircleIcon
                        className="mt-0.5 size-3.5 shrink-0 text-success-tint-foreground"
                        aria-hidden
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}

        {/* 8. Footer Prev/Next Pager */}
        <Separator />
        <nav
          aria-label="Component pagination"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {prev ? (
            <RouteLink
              to={getItemPath(prev)}
              className="group flex items-center gap-3 rounded-lg bg-card px-4 py-3 ring-1 ring-border transition-colors hover:bg-muted/60"
            >
              <ArrowLeftIcon
                className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-0.5"
                aria-hidden
              />
              <div className="min-w-0">
                <div className="text-[11px] text-muted-foreground">
                  Previous
                </div>
                <div className="truncate text-sm font-medium text-foreground">
                  {prev.title}
                </div>
              </div>
            </RouteLink>
          ) : (
            <div />
          )}

          {next ? (
            <RouteLink
              to={getItemPath(next)}
              className="group flex items-center justify-end gap-3 rounded-lg bg-card px-4 py-3 text-right ring-1 ring-border transition-colors hover:bg-muted/60"
            >
              <div className="min-w-0">
                <div className="text-[11px] text-muted-foreground">Next</div>
                <div className="truncate text-sm font-medium text-foreground">
                  {next.title}
                </div>
              </div>
              <ArrowRightIcon
                className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </RouteLink>
          ) : (
            <div />
          )}
        </nav>
      </article>

      {/* Right-rail sticky Table of Contents */}
      <aside className="hidden xl:block">
        <div className="sticky top-20">
          <TableOfContents>
            <TableOfContents.Title>On this page</TableOfContents.Title>
            <TableOfContents.List>
              {tocEntries.map((entry) => (
                <TableOfContents.Item
                  key={entry.id}
                  href={`#${entry.id}`}
                  active={activeId === entry.id}
                  className={entry.indented ? "pl-5" : undefined}
                  onClick={() => selectSection(entry.id)}
                >
                  {entry.label}
                </TableOfContents.Item>
              ))}
            </TableOfContents.List>
          </TableOfContents>
        </div>
      </aside>
    </div>
  );
}

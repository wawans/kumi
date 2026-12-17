import * as React from "react";

import { Badge } from "@/components/ui/badge";
import { ClipboardText } from "@/components/ui/clipboard-text";
import { CodeHighlighted } from "@/components/ui/code-highlighted";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ComponentCatalogItem } from "@/components/types";
import { getComponentBySlug, getItemPath } from "@/data/catalog";
import { loadComponentSource } from "@/data/source-loader";
import { RouteLink } from "@/router";

type PackageManager = "pnpm" | "npm" | "yarn" | "bun";

const PM_STORAGE_KEY = "kumi-pm";

function getStoredPm(): PackageManager {
  try {
    const val = localStorage.getItem(PM_STORAGE_KEY);
    if (val === "pnpm" || val === "npm" || val === "yarn" || val === "bun") {
      return val;
    }
  } catch {
    // ignore
  }
  return "pnpm";
}

function formatShadcnCmd(pm: PackageManager, target: string): string {
  switch (pm) {
    case "pnpm":
      return `pnpm dlx shadcn@latest add ${target}`;
    case "npm":
      return `npx shadcn@latest add ${target}`;
    case "yarn":
      return `yarn dlx shadcn@latest add ${target}`;
    case "bun":
      return `bunx --bun shadcn@latest add ${target}`;
  }
}

function formatNpmInstall(pm: PackageManager, deps: string[]): string {
  const joined = deps.join(" ");
  switch (pm) {
    case "pnpm":
      return `pnpm add ${joined}`;
    case "npm":
      return `npm install ${joined}`;
    case "yarn":
      return `yarn add ${joined}`;
    case "bun":
      return `bun add ${joined}`;
  }
}

export function InstallTabs({ item }: { item: ComponentCatalogItem }) {
  const [mode, setMode] = React.useState<string>("cli");
  const [pm, setPm] = React.useState<PackageManager>(getStoredPm);
  const [source, setSource] = React.useState<string | null>(null);
  const [loadingSource, setLoadingSource] = React.useState(false);

  const handlePmChange = (next: string) => {
    const typed = next as PackageManager;
    setPm(typed);
    try {
      localStorage.setItem(PM_STORAGE_KEY, typed);
    } catch {
      // ignore
    }
  };

  React.useEffect(() => {
    setSource(null);
  }, [item.slug]);

  React.useEffect(() => {
    if (mode !== "manual" || source !== null) return;
    let active = true;
    setLoadingSource(true);
    loadComponentSource(item.slug)
      .then((code) => {
        if (active) setSource(code ?? "// Source file not found.");
      })
      .finally(() => {
        if (active) setLoadingSource(false);
      });
    return () => {
      active = false;
    };
  }, [mode, item.slug, source]);

  const regDeps = item.registryDependencies
    .map((dep) => dep.replace(/^@kumi\//, ""))
    .filter((dep) => dep !== "utils");

  return (
    <Tabs
      value={mode}
      onValueChange={(v) => setMode(String(v))}
      className="min-w-0"
    >
      <TabsList variant="underline" size="sm">
        <TabsTrigger value="cli">CLI</TabsTrigger>
        <TabsTrigger value="manual">Manual</TabsTrigger>
      </TabsList>

      <TabsContent
        value="cli"
        className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-3 pt-1"
      >
        <Tabs
          value={pm}
          onValueChange={(v) => handlePmChange(String(v))}
          className="min-w-0"
        >
          <TabsList variant="default" size="sm">
            <TabsTrigger value="pnpm">pnpm</TabsTrigger>
            <TabsTrigger value="npm">npm</TabsTrigger>
            <TabsTrigger value="yarn">yarn</TabsTrigger>
            <TabsTrigger value="bun">bun</TabsTrigger>
          </TabsList>
          <TabsContent value={pm} className="mt-0 min-w-0">
            <ClipboardText text={formatShadcnCmd(pm, `@kumi/${item.slug}`)} />
          </TabsContent>
        </Tabs>

        <p className="text-xs text-muted-foreground">
          Requires the <code className="font-mono text-foreground">@kumi</code>{" "}
          registry in <code className="font-mono text-foreground">components.json</code>.{" "}
          <RouteLink
            to="/docs/installation"
            className="underline underline-offset-2 hover:text-foreground"
          >
            Setup guide
          </RouteLink>
          .
        </p>
      </TabsContent>

      <TabsContent
        value="manual"
        className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 pt-1"
      >
        {item.dependencies.length > 0 && (
          <div className="grid min-w-0 gap-1.5">
            <p className="text-xs font-medium text-foreground">
              1. Install npm dependencies
            </p>
            <ClipboardText text={formatNpmInstall(pm, item.dependencies)} />
          </div>
        )}

        {regDeps.length > 0 && (
          <div className="grid min-w-0 gap-1.5">
            <p className="text-xs font-medium text-foreground">
              {item.dependencies.length > 0 ? "2." : "1."} Ensure required Kumi
              components are installed
            </p>
            <div className="flex flex-wrap gap-1.5">
              {regDeps.map((dep) => {
                const depItem = getComponentBySlug(dep);
                const depPath = depItem
                  ? getItemPath(depItem)
                  : `/components/${dep}`;
                return (
                  <RouteLink key={dep} to={depPath}>
                    <Badge
                      variant="outline"
                      className="cursor-pointer font-mono transition-colors hover:bg-accent"
                    >
                      @kumi/{dep}
                    </Badge>
                  </RouteLink>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid min-w-0 gap-1.5">
          <p className="text-xs font-medium text-foreground">
            Copy into{" "}
            <code className="font-mono">
              components/ui/{item.slug}.tsx
            </code>
          </p>
          {loadingSource || source === null ? (
            <Skeleton className="h-48 w-full rounded-lg" />
          ) : (
            <CodeHighlighted
              title={`components/ui/${item.slug}.tsx`}
              code={source}
              lang="tsx"
              showLineNumbers
              showCopyButton
              className="max-h-[460px] overflow-y-auto text-xs"
            />
          )}
        </div>
      </TabsContent>
    </Tabs>
  );
}

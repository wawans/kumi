import {
  ArrowRightIcon,
  ArrowSquareOutIcon,
  CodeIcon,
  CubeIcon,
  GitBranchIcon,
  PaletteIcon,
  RobotIcon,
  ShieldCheckIcon,
  SparkleIcon,
  StackIcon,
  TerminalIcon,
} from "@phosphor-icons/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ClipboardText } from "@/components/ui/clipboard-text";
import { Grid } from "@/components/ui/grid";
import {
  LayerCard,
  LayerCardPrimary,
  LayerCardSecondary,
} from "@/components/ui/layer-card";
import { Separator } from "@/components/ui/separator";
import {
  BLOCKS,
  CATEGORIES,
  COMPONENTS,
  LLMS_TXT_URL,
  TOTAL_REGISTRY_COUNT,
  UI_COMPONENTS,
  getComponentsByCategory,
  getItemPath,
} from "@/data/catalog";
import { RouteLink, usePageTitle, useRouter } from "@/router";

const UI_COMPONENT_COUNT = UI_COMPONENTS.length;
const BLOCK_COUNT = BLOCKS.length;

const FLAGSHIP_SLUGS = [
  "layer-dialog",
  "delete-resource",
  "sidebar",
  "command-palette",
  "artifacts",
  "flow",
  "chart",
  "code-highlighted",
  "resource-list",
];

const PRINCIPLES = [
  {
    icon: StackIcon,
    title: "Surfaces over shadows",
    body: "Depth comes from canvas → base → elevated surfaces and hairline rings, reserving shadows for true popovers and dialogs.",
  },
  {
    icon: PaletteIcon,
    title: "OKLCH semantic tokens",
    body: "Every component uses semantic Tailwind v4 tokens and adapts to .dark automatically — zero dark: utility classes.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Base UI accessibility",
    body: "Built on @base-ui/react primitives with keyboard navigation, ARIA states, and Base UI's render prop (no Radix).",
  },
  {
    icon: CodeIcon,
    title: "Copy-paste ownership",
    body: "Install only what you need with the shadcn CLI. Every component is one readable file in your own repo.",
  },
];

export function OverviewPage() {
  usePageTitle("Kumi — Copy-Paste UI Component Registry");
  const { navigate } = useRouter();

  const flagships = FLAGSHIP_SLUGS.map((slug) =>
    COMPONENTS.find((c) => c.slug === slug),
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="grid gap-10">
      {/* Hero */}
      <section className="grid min-w-0 gap-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="info" appearance="dot">
            {TOTAL_REGISTRY_COUNT} Registry Items
          </Badge>
          <Badge variant="neutral">Base UI</Badge>
          <Badge variant="neutral">Tailwind CSS v4</Badge>
          <Badge variant="neutral">Phosphor Icons</Badge>
        </div>

        <div className="grid max-w-3xl gap-2.5">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Compact UI components for dashboards and developer tools.
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Kumi is a copy-paste component registry (shadcn/ui-compatible)
            shipping {TOTAL_REGISTRY_COUNT} items — theme tokens, utils,{" "}
            {UI_COMPONENT_COUNT} UI components, and {BLOCK_COUNT} composed
            blocks — built on Base UI primitives, Tailwind CSS v4, and Phosphor
            icons.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="primary"
            onClick={() => navigate("/docs/installation")}
          >
            <TerminalIcon aria-hidden />
            Get Started
          </Button>
          <Button
            variant="secondary"
            onClick={() => navigate("/components")}
          >
            <CubeIcon aria-hidden />
            Browse {COMPONENTS.length} Components
          </Button>
          <Button
            variant="secondary"
            onClick={() => navigate("/docs/skills")}
          >
            <SparkleIcon aria-hidden />
            Agent Skills
          </Button>
          <Button
            variant="ghost"
            render={
              <a
                href={LLMS_TXT_URL}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <RobotIcon aria-hidden />
            llms.txt
            <ArrowSquareOutIcon aria-hidden />
          </Button>
        </div>

        <LayerCard className="min-w-0 max-w-2xl">
          <LayerCardSecondary className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Quick install via shadcn CLI</span>
            <span className="font-mono">@kumi</span>
          </LayerCardSecondary>
          <LayerCardPrimary className="grid min-w-0 gap-2 p-3">
            <ClipboardText text="pnpm dlx shadcn@latest registry add @kumi=https://wawans.github.io/kumi/r/{name}.json" />
            <ClipboardText text="pnpm dlx shadcn@latest add @kumi/theme @kumi/button @kumi/field @kumi/layer-dialog" />
          </LayerCardPrimary>
        </LayerCard>
      </section>

      <Separator />

      {/* Architecture Principles */}
      <section className="grid gap-4">
        <div className="grid gap-1">
          <h2 className="text-base font-semibold tracking-tight text-foreground">
            Built for dense, scannable interfaces
          </h2>
          <p className="text-sm text-muted-foreground">
            Consistent structural rules across all {COMPONENTS.length} components
            and blocks.
          </p>
        </div>

        <Grid variant="2up" gap="base">
          {PRINCIPLES.map((p) => {
            const Icon = p.icon;
            return (
              <Card key={p.title}>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <span className="inline-flex size-6 items-center justify-center rounded-md bg-accent text-foreground ring-1 ring-border">
                      <Icon className="size-3.5" aria-hidden />
                    </span>
                    {p.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </Grid>
      </section>

      {/* Flagship Components */}
      <section className="grid gap-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="grid gap-1">
            <h2 className="text-base font-semibold tracking-tight text-foreground">
              Flagship components &amp; blocks
            </h2>
            <p className="text-sm text-muted-foreground">
              Jump directly into interactive demos, live source code, and prop
              tables.
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/components")}
          >
            View all {COMPONENTS.length}
            <ArrowRightIcon aria-hidden />
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 xl:grid-cols-3">
          {flagships.map((item) => (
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
                    variant={item.type === "registry:block" ? "beta" : "neutral"}
                    className="max-w-full shrink-0 truncate"
                  >
                    {item.type === "registry:block" ? "Block" : "UI"}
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
          ))}
        </div>
      </section>

      {/* Category Summary */}
      <section className="grid gap-4">
        <div className="grid gap-1">
          <h2 className="text-base font-semibold tracking-tight text-foreground">
            Catalog by category
          </h2>
          <p className="text-sm text-muted-foreground">
            {CATEGORIES.length} structured categories covering core inputs through
            composed blocks.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => {
            const count = getComponentsByCategory(cat.id).length;
            return (
              <Card key={cat.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-sm">{cat.label}</CardTitle>
                    <Badge variant="neutral">{count}</Badge>
                  </div>
                  <CardDescription className="text-xs">
                    {cat.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-1">
                    {getComponentsByCategory(cat.id)
                      .slice(0, 5)
                      .map((item) => (
                        <RouteLink
                          key={item.slug}
                          to={getItemPath(item)}
                          className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                        >
                          {item.slug}
                        </RouteLink>
                      ))}
                    {count > 5 && (
                      <RouteLink
                        to={cat.id === "blocks" ? "/blocks" : "/components"}
                        className="rounded px-1.5 py-0.5 text-[11px] text-muted-foreground hover:text-foreground"
                      >
                        +{count - 5} more
                      </RouteLink>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* AI / Agent Skills Callout */}
      <Card variant="secondary">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <GitBranchIcon className="size-4 text-primary" aria-hidden />
            Using AI coding assistants?
          </CardTitle>
          <CardDescription>
            Install the Kumi Agent Skill to provide coding agents (Claude Code,
            Cursor, Codex, Antigravity, and others) with a structured reference
            for @kumi components, OKLCH tokens, and Base UI composition rules.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          <ClipboardText text="pnpm dlx skills add wawans/kumi" />
          <div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate("/docs/skills")}
            >
              Read Agent Skills guide
              <ArrowRightIcon aria-hidden />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import { MoonIcon, SunIcon } from "@phosphor-icons/react";

import { useTheme } from "@/components/ThemeContext";
import { ThemeCustomizer } from "@/components/ThemeCustomizer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { usePageTitle } from "@/router";

interface TokenRow {
  token: string;
  utility: string;
  role: string;
  swatchClass: string;
}

const CORE_TOKENS: TokenRow[] = [
  { token: "--background", utility: "bg-background", role: "Page canvas", swatchClass: "bg-background" },
  { token: "--card", utility: "bg-card", role: "Default card & control base", swatchClass: "bg-card" },
  { token: "--popover", utility: "bg-popover / bg-elevated", role: "Popovers, table headers, secondary strips", swatchClass: "bg-popover" },
  { token: "--accent", utility: "bg-accent / bg-recessed", role: "Recessed tracks, wells, LayerCard shells", swatchClass: "bg-accent" },
  { token: "--muted", utility: "bg-muted / bg-tint", role: "Table hover, neutral fills, copy blocks", swatchClass: "bg-muted" },
  { token: "--primary", utility: "bg-primary", role: "Primary CTA & brand highlight", swatchClass: "bg-primary" },
  { token: "--foreground", utility: "text-foreground", role: "Primary ink", swatchClass: "bg-foreground" },
  { token: "--muted-foreground", utility: "text-muted-foreground", role: "Secondary / helper text", swatchClass: "bg-muted-foreground" },
  { token: "--border", utility: "border-border", role: "Hairline flat surface separator", swatchClass: "bg-border" },
  { token: "--input", utility: "ring-input", role: "Stronger edge on inputs & buttons", swatchClass: "bg-input" },
  { token: "--ring", utility: "ring-ring", role: "Focus-visible outline", swatchClass: "bg-ring" },
];

const STATUS_FAMILIES = [
  {
    name: "Success",
    solid: "bg-success text-success-foreground",
    tint: "bg-success-tint text-success-tint-foreground ring-1 ring-success/30",
    tokens: "--success / --success-tint",
  },
  {
    name: "Info",
    solid: "bg-info text-info-foreground",
    tint: "bg-info-tint text-info-tint-foreground ring-1 ring-info/30",
    tokens: "--info / --info-tint",
  },
  {
    name: "Warning",
    solid: "bg-warning text-warning-foreground",
    tint: "bg-warning-tint text-warning-tint-foreground ring-1 ring-warning/35",
    tokens: "--warning / --warning-tint",
  },
  {
    name: "Destructive",
    solid: "bg-destructive text-destructive-foreground",
    tint: "bg-destructive-tint text-destructive-tint-foreground ring-1 ring-destructive/30",
    tokens: "--destructive / --destructive-tint",
  },
];

const CHART_TOKENS = [
  { name: "--chart-1", alias: "var(--primary)", bg: "bg-[var(--chart-1)]" },
  { name: "--chart-2", alias: "var(--info)", bg: "bg-[var(--chart-2)]" },
  { name: "--chart-3", alias: "var(--success)", bg: "bg-[var(--chart-3)]" },
  { name: "--chart-4", alias: "var(--warning)", bg: "bg-[var(--chart-4)]" },
  { name: "--chart-5", alias: "var(--destructive)", bg: "bg-[var(--chart-5)]" },
];

export function TokensPage() {
  usePageTitle("Design Tokens — Kumi UI");
  const { theme, toggleTheme } = useTheme();

  return (
    <article className="grid max-w-4xl gap-8">
      <PageHeader>
        <PageHeaderRow>
          <PageHeaderHeading>
            <PageHeaderTitle>Design Tokens</PageHeaderTitle>
            <PageHeaderDescription>
              Live OKLCH semantic palette wired through Tailwind CSS v4{" "}
              <code className="font-mono">@theme inline</code>. Toggle theme to
              inspect light and <code className="font-mono">.dark</code> values
              in real time.
            </PageHeaderDescription>
          </PageHeaderHeading>
          <PageHeaderActions>
            <Button variant="secondary" size="sm" onClick={toggleTheme}>
              {theme === "dark" ? (
                <>
                  <SunIcon aria-hidden />
                  Preview Light
                </>
              ) : (
                <>
                  <MoonIcon aria-hidden />
                  Preview Dark
                </>
              )}
            </Button>
          </PageHeaderActions>
        </PageHeaderRow>
      </PageHeader>

      {/* Interactive OKLCH Theme Customizer */}
      <section id="customizer" className="grid gap-3">
        <div className="grid gap-1">
          <h2 className="text-base font-semibold tracking-tight text-foreground">
            Interactive theme customizer
          </h2>
          <p className="text-xs text-muted-foreground">
            Tune OKLCH brand accent hue, chroma, and border radius with live
            scoped previews, optional site-wide apply, and paste-ready{" "}
            <code className="font-mono">globals.css</code> overrides.
          </p>
        </div>
        <ThemeCustomizer />
      </section>

      {/* Surface Hierarchy Visualizer */}
      <section className="grid gap-3">
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          Surface hierarchy
        </h2>
        <p className="text-xs text-muted-foreground">
          Pick surfaces by nesting depth (<code className="font-mono">canvas → base → elevated</code>) rather than desired brightness.
        </p>

        <div className="rounded-xl bg-background p-4 ring-1 ring-border">
          <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-mono">bg-background (canvas)</span>
            <span>Outermost page</span>
          </div>
          <div className="rounded-lg bg-accent p-4 ring-1 ring-border">
            <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
              <span className="font-mono">bg-accent (recessed)</span>
              <span>LayerCard / segmented tracks</span>
            </div>
            <div className="rounded-lg bg-card p-4 ring-1 ring-border">
              <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-mono">bg-card (base)</span>
                <span>Primary panels &amp; cards</span>
              </div>
              <div className="rounded-md bg-popover p-3 shadow-sm ring-1 ring-input">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-popover-foreground">
                    bg-popover (elevated)
                  </span>
                  <span className="text-muted-foreground">
                    Popovers, dropdowns &amp; table headers
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Semantic Tokens */}
      <section className="grid gap-3">
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          Core semantic tokens
        </h2>
        <Table density="compact">
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">Swatch</TableHead>
              <TableHead className="w-48">CSS Variable</TableHead>
              <TableHead className="w-52">Tailwind Class</TableHead>
              <TableHead>Role</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {CORE_TOKENS.map((t) => (
              <TableRow key={t.token}>
                <TableCell>
                  <span
                    className={`block size-6 rounded-md ring-1 ring-input ${t.swatchClass}`}
                    aria-hidden
                  />
                </TableCell>
                <TableCell className="font-mono text-xs">{t.token}</TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">
                  {t.utility}
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {t.role}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>

      {/* Status Families */}
      <section className="grid gap-3">
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          Status families (solid + tint)
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {STATUS_FAMILIES.map((f) => (
            <Card key={f.name}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm">{f.name}</CardTitle>
                  <code className="font-mono text-[11px] text-muted-foreground">
                    {f.tokens}
                  </code>
                </div>
              </CardHeader>
              <CardContent className="grid gap-2">
                <div
                  className={`flex items-center justify-between rounded-md px-3 py-2 text-xs font-medium ${f.solid}`}
                >
                  <span>Solid fill</span>
                  <span className="font-mono opacity-85">solid</span>
                </div>
                <div
                  className={`flex items-center justify-between rounded-md px-3 py-2 text-xs font-medium ${f.tint}`}
                >
                  <span>Tinted surface (alerts, badges, toasts)</span>
                  <span className="font-mono opacity-85">tint</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Chart Palette */}
      <section className="grid gap-3">
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          Chart series palette
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {CHART_TOKENS.map((c) => (
            <div
              key={c.name}
              className="grid gap-2 rounded-lg bg-card p-3 ring-1 ring-border"
            >
              <div className={`h-10 w-full rounded-md ${c.bg}`} />
              <div className="grid gap-0.5">
                <code className="font-mono text-xs font-medium text-foreground">
                  {c.name}
                </code>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {c.alias}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Radii & Density */}
      <section className="grid gap-3">
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          Radius &amp; button height scale
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Radii (--radius: 0.5rem)</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap items-end gap-3">
              {[
                { label: "sm (4px)", cls: "rounded-sm" },
                { label: "md (6px)", cls: "rounded-md" },
                { label: "lg (8px)", cls: "rounded-lg" },
                { label: "xl (12px)", cls: "rounded-xl" },
              ].map((r) => (
                <div key={r.label} className="grid justify-items-center gap-1.5">
                  <div
                    className={`size-12 bg-accent ring-1 ring-input ${r.cls}`}
                  />
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {r.label}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Control heights</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center gap-2">
              <Button size="xs">xs · 24px</Button>
              <Button size="sm">sm · 32px</Button>
              <Button size="base">base · 36px</Button>
              <Button size="lg">lg · 40px</Button>
              <Badge variant="neutral">14px console body</Badge>
            </CardContent>
          </Card>
        </div>
      </section>
    </article>
  );
}

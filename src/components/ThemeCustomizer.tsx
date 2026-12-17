import * as React from "react";
import {
  ArrowCounterClockwiseIcon,
  CodeIcon,
  CopySimpleIcon,
  PaletteIcon,
} from "@phosphor-icons/react";

import { Badge } from "@/components/ui/badge";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { ClipboardText } from "@/components/ui/clipboard-text";
import { CodeHighlighted } from "@/components/ui/code-highlighted";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  LayerCard,
  LayerCardPrimary,
  LayerCardSecondary,
} from "@/components/ui/layer-card";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderLabel,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@/components/ui/slider";
import {
  StatCard,
  StatCardDelta,
  StatCardHeader,
  StatCardLabel,
  StatCardSparkline,
  StatCardValue,
} from "@/components/ui/stat-card";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export interface BrandPreset {
  id: string;
  name: string;
  hue: number;
  chroma: number;
  lightness: number;
  oklch: string;
}

export const BRAND_PRESETS: readonly BrandPreset[] = [
  {
    id: "kumi-blue",
    name: "Kumi Blue",
    hue: 260,
    chroma: 0.2324,
    lightness: 0.5772,
    oklch: "oklch(0.5772 0.2324 260)",
  },
  {
    id: "emerald",
    name: "Emerald",
    hue: 160,
    chroma: 0.17,
    lightness: 0.54,
    oklch: "oklch(0.54 0.17 160)",
  },
  {
    id: "amber",
    name: "Amber",
    hue: 60,
    chroma: 0.19,
    lightness: 0.62,
    oklch: "oklch(0.62 0.19 60)",
  },
  {
    id: "rose",
    name: "Rose",
    hue: 18,
    chroma: 0.22,
    lightness: 0.58,
    oklch: "oklch(0.58 0.22 18)",
  },
  {
    id: "violet",
    name: "Violet",
    hue: 292,
    chroma: 0.21,
    lightness: 0.56,
    oklch: "oklch(0.56 0.21 292)",
  },
  {
    id: "neutral-slate",
    name: "Neutral Slate",
    hue: 260,
    chroma: 0.015,
    lightness: 0.35,
    oklch: "oklch(0.35 0.015 260)",
  },
] as const;

export const RADIUS_OPTIONS = [
  { value: "0rem", label: "0rem" },
  { value: "0.25rem", label: "0.25rem" },
  { value: "0.375rem", label: "0.375rem" },
  { value: "0.5rem", label: "0.5rem" },
  { value: "0.75rem", label: "0.75rem" },
] as const;

export type RadiusValue = (typeof RADIUS_OPTIONS)[number]["value"];

export const DEFAULT_PRESET = BRAND_PRESETS[0];
export const DEFAULT_RADIUS: RadiusValue = "0.5rem";

const SITE_THEME_VARS = [
  "--primary",
  "--brand",
  "--brand-hover",
  "--radius",
] as const;

const PREVIEW_SPARKLINE_DATA = [14, 17, 16, 21, 24, 23, 28];

function formatNumber(value: number, decimals = 4): string {
  return Number(value.toFixed(decimals)).toString();
}

export function formatOklch(
  lightness: number,
  chroma: number,
  hue: number,
): string {
  return `oklch(${formatNumber(lightness, 4)} ${formatNumber(chroma, 4)} ${formatNumber(hue, 1)})`;
}

export function buildThemeCssSnippet(params: {
  primaryLight: string;
  primaryDark: string;
  brandHoverLight: string;
  brandHoverDark: string;
  radius: RadiusValue;
}): string {
  return `:root {
  --radius: ${params.radius};
  --primary: ${params.primaryLight};
  --brand: ${params.primaryLight};
  --brand-hover: ${params.brandHoverLight};
}

.dark {
  --primary: ${params.primaryDark};
  --brand: ${params.primaryDark};
  --brand-hover: ${params.brandHoverDark};
}`;
}

function clearSiteThemeVars() {
  if (typeof document === "undefined") return;
  const rootStyle = document.documentElement.style;
  for (const prop of SITE_THEME_VARS) {
    rootStyle.removeProperty(prop);
  }
}

export function ThemeCustomizer({ className }: { className?: string }) {
  const [hue, setHue] = React.useState<number>(DEFAULT_PRESET.hue);
  const [chroma, setChroma] = React.useState<number>(DEFAULT_PRESET.chroma);
  const [lightness, setLightness] = React.useState<number>(
    DEFAULT_PRESET.lightness,
  );
  const [radius, setRadius] = React.useState<RadiusValue>(DEFAULT_RADIUS);
  const [applyToSite, setApplyToSite] = React.useState<boolean>(false);

  // Scoped preview interactive states
  const [previewSlug, setPreviewSlug] = React.useState<string>("kumi-console");
  const [previewCanary, setPreviewCanary] = React.useState<boolean>(true);
  const [previewNotified, setPreviewNotified] = React.useState<boolean>(false);

  const primaryLight = React.useMemo(
    () => formatOklch(lightness, chroma, hue),
    [lightness, chroma, hue],
  );
  const primaryDark = `color-mix(in oklch, ${primaryLight}, black 10%)`;
  const brandHoverLight = `color-mix(in oklch, ${primaryLight}, black 12%)`;
  const brandHoverDark = `color-mix(in oklch, ${primaryLight}, black 18%)`;

  const activePreset = React.useMemo(
    () =>
      BRAND_PRESETS.find(
        (preset) =>
          Math.abs(preset.hue - hue) < 0.01 &&
          Math.abs(preset.chroma - chroma) < 0.0005 &&
          Math.abs(preset.lightness - lightness) < 0.0005,
      ) ?? null,
    [hue, chroma, lightness],
  );

  const isDefault =
    activePreset?.id === DEFAULT_PRESET.id &&
    radius === DEFAULT_RADIUS &&
    !applyToSite;

  const scopedStyle = React.useMemo(
    () =>
      ({
        "--primary": primaryLight,
        "--brand": primaryLight,
        "--brand-hover": brandHoverLight,
        "--chart-1": primaryLight,
        "--radius": radius,
      }) as React.CSSProperties,
    [primaryLight, brandHoverLight, radius],
  );

  const cssSnippet = React.useMemo(
    () =>
      buildThemeCssSnippet({
        primaryLight,
        primaryDark,
        brandHoverLight,
        brandHoverDark,
        radius,
      }),
    [primaryLight, primaryDark, brandHoverLight, brandHoverDark, radius],
  );

  React.useEffect(() => {
    if (!applyToSite) {
      clearSiteThemeVars();
      return;
    }

    const rootStyle = document.documentElement.style;
    rootStyle.setProperty("--primary", primaryLight);
    rootStyle.setProperty("--brand", primaryLight);
    rootStyle.setProperty("--brand-hover", brandHoverLight);
    rootStyle.setProperty("--radius", radius);

    return () => {
      clearSiteThemeVars();
    };
  }, [applyToSite, primaryLight, brandHoverLight, radius]);

  const handleSelectPreset = (preset: BrandPreset) => {
    setHue(preset.hue);
    setChroma(preset.chroma);
    setLightness(preset.lightness);
  };

  const handleReset = () => {
    setHue(DEFAULT_PRESET.hue);
    setChroma(DEFAULT_PRESET.chroma);
    setLightness(DEFAULT_PRESET.lightness);
    setRadius(DEFAULT_RADIUS);
    setApplyToSite(false);
    clearSiteThemeVars();
  };

  return (
    <LayerCard
      data-slot="theme-customizer"
      className={cn("w-full", className)}
    >
      <LayerCardSecondary className="flex-wrap justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <PaletteIcon aria-hidden="true" className="size-4 text-muted-foreground" />
          <span className="text-foreground">OKLCH Theme Customizer</span>
          <Badge variant="neutral" className="font-mono">
            {primaryLight}
          </Badge>
        </div>
        <Button
          variant="secondary"
          size="xs"
          onClick={handleReset}
          disabled={isDefault}
          icon={<ArrowCounterClockwiseIcon aria-hidden="true" />}
        >
          Reset to defaults
        </Button>
      </LayerCardSecondary>

      <LayerCardPrimary className="gap-5 p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="grid content-start gap-4 lg:col-span-5">
            {/* Brand Accent Presets */}
            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">
                  Brand accent presets
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {activePreset ? activePreset.name : "Custom"}
                </span>
              </div>
              <div
                role="group"
                aria-label="Brand accent presets"
                className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-2"
              >
                {BRAND_PRESETS.map((preset) => {
                  const isActive = activePreset?.id === preset.id;
                  return (
                    <Button
                      key={preset.id}
                      variant="secondary"
                      size="xs"
                      aria-pressed={isActive}
                      data-preset={preset.id}
                      onClick={() => handleSelectPreset(preset)}
                      className={cn(
                        "justify-start gap-2",
                        isActive && "bg-accent font-semibold ring-1 ring-primary",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="size-2.5 shrink-0 rounded-full ring-1 ring-input"
                        style={{ backgroundColor: preset.oklch }}
                      />
                      <span className="truncate">{preset.name}</span>
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Hue & Chroma Sliders */}
            <div
              style={scopedStyle}
              className="grid gap-3.5 rounded-lg bg-accent p-3 ring-1 ring-border"
            >
              <Slider
                value={hue}
                onValueChange={(next) =>
                  setHue(Array.isArray(next) ? next[0] : next)
                }
                min={0}
                max={360}
                step={1}
                className="flex-col items-stretch gap-2"
              >
                <div className="flex items-center justify-between">
                  <SliderLabel className="text-xs">Hue</SliderLabel>
                  <SliderValue>{() => `${Math.round(hue)}°`}</SliderValue>
                </div>
                <SliderControl>
                  <SliderTrack>
                    <SliderIndicator />
                    <SliderThumb aria-label="Hue" />
                  </SliderTrack>
                </SliderControl>
              </Slider>

              <Slider
                value={chroma}
                onValueChange={(next) =>
                  setChroma(Array.isArray(next) ? next[0] : next)
                }
                min={0}
                max={0.28}
                step={0.005}
                className="flex-col items-stretch gap-2"
              >
                <div className="flex items-center justify-between">
                  <SliderLabel className="text-xs">Chroma</SliderLabel>
                  <SliderValue>{() => chroma.toFixed(3)}</SliderValue>
                </div>
                <SliderControl>
                  <SliderTrack>
                    <SliderIndicator />
                    <SliderThumb aria-label="Chroma" />
                  </SliderTrack>
                </SliderControl>
              </Slider>
            </div>

            {/* Border Radius Selector */}
            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">
                  Border radius
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  --radius: {radius}
                </span>
              </div>
              <div
                role="group"
                aria-label="Border radius"
                className="flex flex-wrap gap-1.5"
              >
                {RADIUS_OPTIONS.map((option) => {
                  const isSelected = radius === option.value;
                  return (
                    <Button
                      key={option.value}
                      variant="secondary"
                      size="xs"
                      aria-pressed={isSelected}
                      data-radius={option.value}
                      onClick={() => setRadius(option.value)}
                      className={cn(
                        "font-mono",
                        isSelected &&
                          "bg-accent font-semibold ring-1 ring-primary",
                      )}
                    >
                      {option.label}
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Site-wide Apply Toggle */}
            <div className="rounded-lg bg-elevated px-3 py-2.5 ring-1 ring-border">
              <Field
                label="Apply to docs site"
                description="Overrides --primary, --brand, --brand-hover, and --radius on document root."
                controlFirst
              >
                <Switch
                  checked={applyToSite}
                  onCheckedChange={(checked) => setApplyToSite(Boolean(checked))}
                />
              </Field>
            </div>
          </div>

          {/* Scoped Live Preview Column */}
          <div className="flex flex-col gap-2 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-muted-foreground">
                Scoped live preview
              </span>
              <div className="flex items-center gap-1.5">
                <Badge variant="neutral" className="font-mono">
                  hue {Math.round(hue)}°
                </Badge>
                <Badge variant="neutral" className="font-mono">
                  radius {radius}
                </Badge>
              </div>
            </div>

            <div
              data-slot="theme-customizer-preview"
              style={scopedStyle}
              className="grid flex-1 content-start gap-3.5 rounded-xl bg-background p-4 ring-1 ring-border"
            >
              {/* Buttons & Badges */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setPreviewNotified((prev) => !prev)}
                  >
                    Deploy release
                  </Button>
                  <Button variant="secondary" size="sm">
                    Inspect diff
                  </Button>
                  <Button variant="destructive" size="sm">
                    Revoke key
                  </Button>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="default">Brand</Badge>
                  <Badge variant="default" appearance="dot">
                    Active
                  </Badge>
                  <Badge variant="success">Healthy</Badge>
                </div>
              </div>

              {/* Compact StatCard + Form Controls */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <StatCard density="compact" variant="base">
                  <StatCardHeader>
                    <StatCardLabel>Edge throughput</StatCardLabel>
                    <StatCardDelta trend="up">+14.2%</StatCardDelta>
                  </StatCardHeader>
                  <StatCardValue>28.4k/s</StatCardValue>
                  <StatCardSparkline
                    data={PREVIEW_SPARKLINE_DATA}
                    tone="primary"
                    height={28}
                    ariaLabel="Edge throughput trend"
                  />
                </StatCard>

                <div className="grid content-between gap-3 rounded-lg bg-card p-3 ring-1 ring-border">
                  <Field label="Project slug">
                    <Input
                      size="sm"
                      value={previewSlug}
                      onChange={(e) => setPreviewSlug(e.target.value)}
                      placeholder="kumi-console"
                    />
                  </Field>
                  <Field label="Auto-promote canary" controlFirst>
                    <Switch
                      size="sm"
                      checked={previewCanary}
                      onCheckedChange={(checked) =>
                        setPreviewCanary(Boolean(checked))
                      }
                    />
                  </Field>
                </div>
              </div>

              {/* Contextual Banner */}
              <Banner
                variant={previewNotified ? "success" : "secondary"}
                size="sm"
                title={
                  previewNotified
                    ? "Preview deployment queued"
                    : "Scoped OKLCH tokens active"
                }
                description="Buttons, switches, sparklines, and radii respond immediately in both light and dark modes."
                action={
                  <Banner.Action
                    size="xs"
                    variant="secondary"
                    onClick={() => setPreviewNotified((prev) => !prev)}
                  >
                    {previewNotified ? "Reset state" : "Test action"}
                  </Banner.Action>
                }
              />
            </div>
          </div>
        </div>

        {/* Generated CSS Override Output */}
        <Tabs defaultValue="css" className="gap-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-muted-foreground">
              Generated CSS override
            </span>
            <TabsList size="sm">
              <TabsTrigger value="css">
                <CodeIcon aria-hidden="true" className="size-3.5" />
                globals.css
              </TabsTrigger>
              <TabsTrigger value="copy">
                <CopySimpleIcon aria-hidden="true" className="size-3.5" />
                Quick copy
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="css">
            <CodeHighlighted
              lang="css"
              title="globals.css"
              code={cssSnippet}
              showCopyButton
            />
          </TabsContent>

          <TabsContent value="copy">
            <ClipboardText
              title="OKLCH theme variables"
              text={cssSnippet}
            />
          </TabsContent>
        </Tabs>
      </LayerCardPrimary>
    </LayerCard>
  );
}

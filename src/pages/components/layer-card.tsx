import {
  ArrowRightIcon,
  ClockIcon,
  DatabaseIcon,
  ShieldCheckIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  LayerCard,
  LayerCardPrimary,
  LayerCardSecondary,
} from "@/components/ui/layer-card";

const doc: ComponentDoc = {
  slug: "layer-card",
  usage: `import { LayerCard } from "@/components/ui/layer-card";

export function Example() {
  return (
    <LayerCard>
      <LayerCard.Secondary>Release Notes</LayerCard.Secondary>
      <LayerCard.Primary>
        <p className="text-sm text-foreground">Version 2.4.0 deployed cleanly.</p>
      </LayerCard.Primary>
    </LayerCard>
  );
}`,
  hero: {
    description:
      "Two-sheet card with an elevated header strip and a rounded primary surface overlapping beneath it. Supports both compound dot-notation and named imports.",
    layout: "default",
    code: `<LayerCard className="max-w-md">
  <LayerCard.Secondary className="justify-between">
    <span className="flex items-center gap-1.5 text-xs font-medium text-foreground">
      <DatabaseIcon className="size-3.5 text-muted-foreground" aria-hidden />
      Primary Database
    </span>
    <Badge variant="success" appearance="dot">
      Connected
    </Badge>
  </LayerCard.Secondary>
  <LayerCard.Primary>
    <div className="flex items-baseline justify-between">
      <span className="text-sm font-semibold text-foreground">
        postgres-prod-us-east
      </span>
      <span className="font-mono text-xs text-muted-foreground">v16.4</span>
    </div>
    <p className="text-xs leading-relaxed text-muted-foreground">
      Read replicas synced across 2 availability zones with automatic daily snapshots enabled.
    </p>
    <div className="mt-1 flex items-center justify-between pt-2 border-t border-border">
      <span className="flex items-center gap-1 text-xs text-muted-foreground">
        <ClockIcon className="size-3.5" aria-hidden />
        Snapshot 18m ago
      </span>
      <Button variant="secondary" size="xs">
        Open console
        <ArrowRightIcon aria-hidden />
      </Button>
    </div>
  </LayerCard.Primary>
</LayerCard>`,
    render: () => (
      <LayerCard className="max-w-md">
        <LayerCard.Secondary className="justify-between">
          <span className="flex items-center gap-1.5 text-xs font-medium text-foreground">
            <DatabaseIcon className="size-3.5 text-muted-foreground" aria-hidden />
            Primary Database
          </span>
          <Badge variant="success" appearance="dot">
            Connected
          </Badge>
        </LayerCard.Secondary>
        <LayerCard.Primary>
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-semibold text-foreground">
              postgres-prod-us-east
            </span>
            <span className="font-mono text-xs text-muted-foreground">v16.4</span>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Read replicas synced across 2 availability zones with automatic daily snapshots enabled.
          </p>
          <div className="mt-1 flex items-center justify-between border-t border-border pt-2">
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <ClockIcon className="size-3.5" aria-hidden />
              Snapshot 18m ago
            </span>
            <Button variant="secondary" size="xs">
              Open console
              <ArrowRightIcon aria-hidden />
            </Button>
          </div>
        </LayerCard.Primary>
      </LayerCard>
    ),
  },
  examples: [
    {
      id: "named-exports",
      title: "Named Sub-Components",
      description:
        "Use LayerCardSecondary and LayerCardPrimary as named exports if you prefer explicit imports over compound dot-notation.",
      layout: "default",
      code: `<LayerCard className="max-w-md">
  <LayerCardSecondary className="justify-between">
    <span className="flex items-center gap-1.5 text-xs">
      <ShieldCheckIcon className="size-3.5" aria-hidden />
      TLS Certificate
    </span>
    <span className="text-xs text-muted-foreground">Auto-renew</span>
  </LayerCardSecondary>
  <LayerCardPrimary>
    <div className="text-sm font-medium text-foreground">*.acme.example</div>
    <p className="text-xs text-muted-foreground">
      Valid through November 14, 2026. Issued via ACME DNS-01 challenge.
    </p>
  </LayerCardPrimary>
</LayerCard>`,
      render: () => (
        <LayerCard className="max-w-md">
          <LayerCardSecondary className="justify-between">
            <span className="flex items-center gap-1.5 text-xs">
              <ShieldCheckIcon className="size-3.5" aria-hidden />
              TLS Certificate
            </span>
            <span className="text-xs text-muted-foreground">Auto-renew</span>
          </LayerCardSecondary>
          <LayerCardPrimary>
            <div className="text-sm font-medium text-foreground">*.acme.example</div>
            <p className="text-xs text-muted-foreground">
              Valid through November 14, 2026. Issued via ACME DNS-01 challenge.
            </p>
          </LayerCardPrimary>
        </LayerCard>
      ),
    },
    {
      id: "plain-surface",
      title: "Plain Surface Fallback",
      description:
        "When LayerCard has no Primary or Secondary children, it automatically renders as a single crisp card surface with direct content.",
      layout: "default",
      code: `<LayerCard className="w-full max-w-md p-4">
  <div className="text-sm font-semibold text-foreground">Direct Surface Mode</div>
  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
    Without LayerCard.Secondary or LayerCard.Primary children, LayerCard drops
    the elevated wrapper and renders directly on a single bg-card surface.
  </p>
</LayerCard>`,
      render: () => (
        <LayerCard className="w-full max-w-md p-4">
          <div className="text-sm font-semibold text-foreground">Direct Surface Mode</div>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Without LayerCard.Secondary or LayerCard.Primary children, LayerCard drops
            the elevated wrapper and renders directly on a single bg-card surface.
          </p>
        </LayerCard>
      ),
    },
    {
      id: "flush-primary",
      title: "Flush Primary Content",
      description:
        "Override LayerCard.Primary padding with p-0 gap-0 when embedding edge-to-edge tables, code blocks, or key-value rows.",
      layout: "default",
      code: `<LayerCard className="max-w-md">
  <LayerCard.Secondary className="justify-between">
    <span className="text-xs">Environment Variables</span>
    <Badge variant="neutral">3 keys</Badge>
  </LayerCard.Secondary>
  <LayerCard.Primary className="gap-0 p-0">
    <div className="flex items-center justify-between border-b border-border px-4 py-2.5 text-xs">
      <span className="font-mono text-foreground">API_BASE_URL</span>
      <span className="text-muted-foreground">https://api.acme.example</span>
    </div>
    <div className="flex items-center justify-between border-b border-border px-4 py-2.5 text-xs">
      <span className="font-mono text-foreground">LOG_LEVEL</span>
      <span className="text-muted-foreground">info</span>
    </div>
    <div className="flex items-center justify-between px-4 py-2.5 text-xs">
      <span className="font-mono text-foreground">CACHE_TTL</span>
      <span className="text-muted-foreground">300</span>
    </div>
  </LayerCard.Primary>
</LayerCard>`,
      render: () => (
        <LayerCard className="max-w-md">
          <LayerCard.Secondary className="justify-between">
            <span className="text-xs">Environment Variables</span>
            <Badge variant="neutral">3 keys</Badge>
          </LayerCard.Secondary>
          <LayerCard.Primary className="gap-0 p-0">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5 text-xs">
              <span className="font-mono text-foreground">API_BASE_URL</span>
              <span className="text-muted-foreground">https://api.acme.example</span>
            </div>
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5 text-xs">
              <span className="font-mono text-foreground">LOG_LEVEL</span>
              <span className="text-muted-foreground">info</span>
            </div>
            <div className="flex items-center justify-between px-4 py-2.5 text-xs">
              <span className="font-mono text-foreground">CACHE_TTL</span>
              <span className="text-muted-foreground">300</span>
            </div>
          </LayerCard.Primary>
        </LayerCard>
      ),
    },
  ],
  exports: ["LayerCard", "LayerCardPrimary", "LayerCardSecondary"],
  api: [
    {
      name: "LayerCard",
      description:
        "Root wrapper that automatically switches between layered mode (when LayerCardPrimary or LayerCardSecondary children are present) and plain surface mode.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the root <div>.",
        },
        {
          name: "children",
          type: "React.ReactNode",
          description:
            "Either LayerCard.Secondary / LayerCard.Primary slots or direct content.",
        },
      ],
    },
    {
      name: "LayerCard.Secondary (LayerCardSecondary)",
      description: "Elevated top header strip with flex alignment and subtle overlap.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Additional classes for alignment or spacing (e.g. justify-between).",
        },
      ],
    },
    {
      name: "LayerCard.Primary (LayerCardPrimary)",
      description: "Primary foreground sheet with rounded corners and its own border ring.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Override default p-4 gap-2 padding when embedding edge-to-edge content.",
        },
      ],
    },
  ],
  notes: [
    "LayerCard inspects its direct children for LayerCardPrimary or LayerCardSecondary and sets `data-layered` accordingly, so keep those slots as direct children of LayerCard.",
    "All three components forward refs to their underlying `<div>` elements via `React.forwardRef`.",
    "Both compound access (`<LayerCard.Secondary>`, `<LayerCard.Primary>`) and standalone named imports (`LayerCardSecondary`, `LayerCardPrimary`) reference the exact same components.",
    "Place semantic headings or interactive controls inside the secondary strip as needed; the strip itself is a neutral flex container.",
  ],
};

export default doc;

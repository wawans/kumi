import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Loader } from "@/components/ui/loader";

const doc: ComponentDoc = {
  slug: "loader",
  usage: `import { Loader } from "@/components/ui/loader";

export function Example() {
  return <Loader />;
}`,
  hero: {
    description:
      "Lightweight animated spinner built with Phosphor CircleNotchIcon, supporting preset tokens or exact pixel sizes and inheriting text color.",
    code: `<div className="flex flex-wrap items-center gap-5">
  <div className="flex items-center gap-2 text-xs text-muted-foreground">
    <Loader size="sm" />
    <span>sm (14px)</span>
  </div>
  <div className="flex items-center gap-2 text-xs text-muted-foreground">
    <Loader size="base" />
    <span>base (16px)</span>
  </div>
  <div className="flex items-center gap-2 text-xs text-muted-foreground">
    <Loader size="lg" />
    <span>lg (24px)</span>
  </div>
  <div className="flex items-center gap-2 text-xs text-muted-foreground">
    <Loader size={32} />
    <span>custom (32px)</span>
  </div>
</div>`,
    render: () => (
      <div className="flex flex-wrap items-center justify-center gap-5">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Loader size="sm" />
          <span>sm (14px)</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Loader size="base" />
          <span>base (16px)</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Loader size="lg" />
          <span>lg (24px)</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Loader size={32} />
          <span>custom (32px)</span>
        </div>
      </div>
    ),
  },
  examples: [
    {
      id: "semantic-colors",
      title: "Semantic Colors",
      description:
        "Loader inherits currentColor, so any semantic text token tints the spinner consistently across light and dark themes.",
      code: `<div className="flex flex-wrap items-center gap-4">
  <Loader size="lg" className="text-foreground" label="Loading default" />
  <Loader size="lg" className="text-primary" label="Loading primary" />
  <Loader size="lg" className="text-info" label="Syncing info" />
  <Loader size="lg" className="text-success" label="Verifying" />
  <Loader size="lg" className="text-warning" label="Retrying" />
  <Loader size="lg" className="text-destructive" label="Canceling" />
</div>`,
      render: () => (
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Loader
            size="lg"
            className="text-foreground"
            label="Loading default"
          />
          <Loader size="lg" className="text-primary" label="Loading primary" />
          <Loader size="lg" className="text-info" label="Syncing info" />
          <Loader size="lg" className="text-success" label="Verifying" />
          <Loader size="lg" className="text-warning" label="Retrying" />
          <Loader
            size="lg"
            className="text-destructive"
            label="Canceling"
          />
        </div>
      ),
    },
    {
      id: "inline-status",
      title: "Inline & Panel Loading",
      description:
        "Pair Loader with concise status text in headers, cards, or empty areas while data is fetched.",
      code: `<div className="flex w-full max-w-sm items-center justify-between rounded-lg bg-card px-4 py-3 ring-1 ring-border">
  <div className="flex items-center gap-2.5">
    <Loader size="base" className="text-primary" label="Syncing records" />
    <span className="text-sm font-medium">Syncing team records…</span>
  </div>
  <span className="text-xs text-muted-foreground">12 / 40</span>
</div>`,
      render: () => (
        <div className="flex w-full max-w-sm items-center justify-between rounded-lg bg-card px-4 py-3 ring-1 ring-border">
          <div className="flex items-center gap-2.5">
            <Loader
              size="base"
              className="text-primary"
              label="Syncing records"
            />
            <span className="text-sm font-medium">Syncing team records…</span>
          </div>
          <span className="text-xs text-muted-foreground tabular-nums">
            12 / 40
          </span>
        </div>
      ),
    },
  ],
  exports: ["Loader", "loaderVariants"],
  api: [
    {
      name: "Loader",
      description: "Spinning loading indicator rendered as a span with role=\"status\".",
      props: [
        {
          name: "size",
          type: '"sm" | "base" | "lg" | number',
          default: '"base"',
          description: "Preset token (14px, 16px, 24px) or custom pixel dimension applied to width and height.",
        },
        {
          name: "label",
          type: "string",
          default: '"Loading"',
          description: "Accessible aria-label announced by screen readers on the status element.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes for color (e.g. text-primary) or spacing.",
        },
      ],
    },
  ],
  notes: [
    "Loader renders `role=\"status\"` and `aria-label={label}` on the outer `<span>` while marking the inner Phosphor icon `aria-hidden`.",
    "Customize `label` (such as `label=\"Fetching invoices\"`) whenever the spinner appears without visible text beside it.",
    "Pass a number to `size` (for example `size={20}`) when an icon slot needs an exact pixel dimension outside the preset scale.",
    "For loading states inside buttons, use Button's built-in `loading` prop instead of rendering Loader manually.",
  ],
};

export default doc;

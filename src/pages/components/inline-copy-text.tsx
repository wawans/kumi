import * as React from "react";
import { CloudIcon } from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { InlineCopyText } from "@/components/ui/inline-copy-text";
import { LayerCard } from "@/components/ui/layer-card";

const doc: ComponentDoc = {
  slug: "inline-copy-text",
  usage: `import { InlineCopyText } from "@/components/ui/inline-copy-text";

export function Example() {
  return (
    <p className="text-sm">
      Install into your app:{" "}
      <InlineCopyText text="pnpm dlx shadcn@latest add @kumi/button" />
    </p>
  );
}`,
  hero: {
    description:
      "Inline monospace text paired with a compact ghost copy button and check confirmation.",
    code: `import { InlineCopyText } from "@/components/ui/inline-copy-text";

export function InlineCopyHero() {
  return (
    <p className="text-sm text-muted-foreground">
      Install into your app:{" "}
      <InlineCopyText
        text="pnpm dlx shadcn@latest add @kumi/button"
        className="text-foreground"
      />
    </p>
  );
}`,
    render: () => (
      <p className="text-sm text-muted-foreground">
        Install into your app:{" "}
        <InlineCopyText
          text="pnpm dlx shadcn@latest add @kumi/button"
          className="text-foreground"
        />
      </p>
    ),
  },
  examples: [
    {
      id: "metadata-card",
      title: "Inside Resource Metadata",
      description:
        "Pair InlineCopyText with key-value rows inside a LayerCard for endpoints, IDs, and commit hashes.",
      layout: "padded",
      code: `import { CloudIcon } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { InlineCopyText } from "@/components/ui/inline-copy-text";
import { LayerCard } from "@/components/ui/layer-card";

export function MetadataRows() {
  return (
    <LayerCard className="mx-auto w-full max-w-md">
      <LayerCard.Secondary className="justify-between">
        <span className="flex items-center gap-2 text-foreground">
          <CloudIcon className="size-4 text-muted-foreground" aria-hidden />
          api-gateway-prod
        </span>
        <Badge variant="success">Live</Badge>
      </LayerCard.Secondary>
      <LayerCard.Primary className="gap-2.5 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">Endpoint</span>
          <InlineCopyText text="https://api-gateway.acme.dev" />
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">Deployment ID</span>
          <InlineCopyText text="dep_9f8a7b6c5d4e" />
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">Commit</span>
          <InlineCopyText text="a4f9c21" />
        </div>
      </LayerCard.Primary>
    </LayerCard>
  );
}`,
      render: () => (
        <LayerCard className="mx-auto w-full max-w-md">
          <LayerCard.Secondary className="justify-between">
            <span className="flex items-center gap-2 text-foreground">
              <CloudIcon className="size-4 text-muted-foreground" aria-hidden />
              api-gateway-prod
            </span>
            <Badge variant="success">Live</Badge>
          </LayerCard.Secondary>
          <LayerCard.Primary className="gap-2.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-muted-foreground">Endpoint</span>
              <InlineCopyText text="https://api-gateway.acme.dev" />
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-muted-foreground">Deployment ID</span>
              <InlineCopyText text="dep_9f8a7b6c5d4e" />
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-muted-foreground">Commit</span>
              <InlineCopyText text="a4f9c21" />
            </div>
          </LayerCard.Primary>
        </LayerCard>
      ),
    },
    {
      id: "pill-and-custom-labels",
      title: "Surface Pill & Custom Labels",
      description:
        "Add muted pill styling for typed-confirmation prompts and customize screen-reader labels per instance.",
      code: `<div className="flex flex-wrap items-center gap-2 text-sm">
  <span>Type</span>
  <InlineCopyText
    text="billing-webhooks"
    copyLabel="Copy billing-webhooks"
    copiedLabel="Resource name copied"
    className="rounded bg-muted px-1.5 py-0.5"
  />
  <span>to confirm deletion.</span>
</div>`,
      render: () => (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span>Type</span>
          <InlineCopyText
            text="billing-webhooks"
            copyLabel="Copy billing-webhooks"
            copiedLabel="Resource name copied"
            className="rounded bg-muted px-1.5 py-0.5"
          />
          <span>to confirm deletion.</span>
        </div>
      ),
    },
  ],
  exports: ["InlineCopyText"],
  api: [
    {
      name: "InlineCopyText",
      description:
        "Inline <span> containing a <code> element, a square ghost copy Button, and a screen-reader live region.",
      props: [
        {
          name: "text",
          type: "string",
          description:
            "Text displayed inside the <code> element and copied to the clipboard when clicked.",
        },
        {
          name: "copyLabel",
          type: "string",
          default: '"Copy to clipboard"',
          description:
            "Accessible aria-label and title attribute on the copy button before copying.",
        },
        {
          name: "copiedLabel",
          type: "string",
          default: '"Copied"',
          description:
            "Accessible label and polite live-region announcement shown for 2 seconds after copying.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional CSS classes merged onto the outer <span>.",
        },
      ],
    },
  ],
  notes: [
    "Uses navigator.clipboard.writeText and gracefully falls back to a temporary textarea copy if the Clipboard API is blocked.",
    "The copy button swaps from CopyIcon to a success-tinted CheckIcon for 2 seconds and announces copiedLabel through an aria-live=\"polite\" span.",
    "DeleteResourceDialog composes InlineCopyText inside its confirmation prompt so users can copy long resource names accurately.",
    "For multi-line code snippets or masked secrets, use the block sibling ClipboardText instead.",
  ],
};

export default doc;

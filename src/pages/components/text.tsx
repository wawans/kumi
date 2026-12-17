import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Text } from "@/components/ui/text";

const doc: ComponentDoc = {
  slug: "text",
  usage: `import { Text } from "@/components/ui/text";

export function Example() {
  return (
    <div className="grid gap-1">
      <Text variant="heading2">Workspace settings</Text>
      <Text variant="secondary">Manage billing, members, and default regions.</Text>
    </div>
  );
}`,
  hero: {
    description:
      "Token-driven typography primitive with nine semantic variants that automatically pick matching HTML elements.",
    layout: "padded",
    code: `<div className="grid gap-2 rounded-lg bg-card p-4 ring-1 ring-border">
  <Text variant="eyebrow">Typography scale</Text>
  <Text variant="heading1">Heading 1 — page title</Text>
  <Text variant="heading2">Heading 2 — section title</Text>
  <Text variant="heading3">Heading 3 — card title</Text>
  <Text variant="body">
    Body text for primary interface copy with balanced density and line height.
  </Text>
  <Text variant="bold">Bold text for emphasized inline statements.</Text>
  <Text variant="secondary">
    Secondary text for supporting context, helper notes, and descriptions.
  </Text>
  <div className="flex flex-wrap items-center gap-3 pt-1">
    <Text variant="mono">release_id=rel_9f8a7b6c</Text>
    <Text variant="caption">Caption · updated 2 minutes ago</Text>
  </div>
</div>`,
    render: () => (
      <div className="grid gap-2 rounded-lg bg-card p-4 ring-1 ring-border">
        <Text variant="eyebrow">Typography scale</Text>
        <Text variant="heading1">Heading 1 — page title</Text>
        <Text variant="heading2">Heading 2 — section title</Text>
        <Text variant="heading3">Heading 3 — card title</Text>
        <Text variant="body">
          Body text for primary interface copy with balanced density and line
          height.
        </Text>
        <Text variant="bold">Bold text for emphasized inline statements.</Text>
        <Text variant="secondary">
          Secondary text for supporting context, helper notes, and descriptions.
        </Text>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Text variant="mono">release_id=rel_9f8a7b6c</Text>
          <Text variant="caption">Caption · updated 2 minutes ago</Text>
        </div>
      </div>
    ),
  },
  examples: [
    {
      id: "size-overrides",
      title: "Size Overrides",
      description:
        "Combine any variant with the size prop (xs, sm, base, lg) to adjust font size while keeping the variant's weight, tracking, and color.",
      layout: "padded",
      code: `<div className="grid gap-2">
  <Text variant="mono" size="xs">xs — SELECT * FROM sessions LIMIT 10;</Text>
  <Text variant="mono" size="sm">sm — SELECT * FROM sessions LIMIT 10;</Text>
  <Text variant="secondary" size="base">Base-sized secondary paragraph copy.</Text>
  <Text variant="bold" size="lg">Large emphasized metric label</Text>
</div>`,
      render: () => (
        <div className="grid gap-2">
          <Text variant="mono" size="xs">
            xs — SELECT * FROM sessions LIMIT 10;
          </Text>
          <Text variant="mono" size="sm">
            sm — SELECT * FROM sessions LIMIT 10;
          </Text>
          <Text variant="secondary" size="base">
            Base-sized secondary paragraph copy.
          </Text>
          <Text variant="bold" size="lg">
            Large emphasized metric label
          </Text>
        </div>
      ),
    },
    {
      id: "semantic-elements",
      title: "Custom Semantic Elements (as)",
      description:
        "Override the default HTML tag with the as prop when visual hierarchy and document heading outline need to differ.",
      layout: "padded",
      code: `<div className="grid gap-2">
  <Text variant="heading3" as="h2">
    Rendered as &lt;h2&gt; with heading3 styling
  </Text>
  <Text variant="eyebrow" as="p">
    Rendered as a block &lt;p&gt; eyebrow label
  </Text>
  <Text variant="body" as="span">
    Inline body copy rendered as a &lt;span&gt;
  </Text>
</div>`,
      render: () => (
        <div className="grid gap-2">
          <Text variant="heading3" as="h2">
            Rendered as &lt;h2&gt; with heading3 styling
          </Text>
          <Text variant="eyebrow" as="p">
            Rendered as a block &lt;p&gt; eyebrow label
          </Text>
          <Text variant="body" as="span">
            Inline body copy rendered as a &lt;span&gt;
          </Text>
        </div>
      ),
    },
  ],
  exports: ["Text", "textVariants"],
  api: [
    {
      name: "Text",
      description: "Polymorphic typography primitive with token-driven color and scale presets.",
      props: [
        {
          name: "variant",
          type: '"heading1" | "heading2" | "heading3" | "body" | "bold" | "secondary" | "caption" | "mono" | "eyebrow"',
          default: '"body"',
          description: "Typography preset controlling weight, size, tracking, color token, and default HTML element.",
        },
        {
          name: "size",
          type: '"xs" | "sm" | "base" | "lg"',
          description: "Optional font-size override layered on top of the selected variant.",
        },
        {
          name: "as",
          type: "React.ElementType",
          default: "h1 / h2 / h3 / p / span / code (per variant)",
          description: "Overrides the rendered HTML element while keeping variant styling intact.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the rendered element.",
        },
      ],
    },
  ],
  notes: [
    "Default element mapping follows semantic HTML: `heading1`–`heading3` render `h1`–`h3`, `body`/`bold`/`secondary` render `p`, `caption`/`eyebrow` render `span`, and `mono` renders `code`.",
    "Use the `as` prop whenever a compact card title needs a specific heading level (for example `variant=\"heading3\" as=\"h2\"`) to preserve a clean document outline without skipping levels.",
    "All variants use `text-foreground` and `text-muted-foreground` tokens so copy maintains crisp contrast across light and dark themes automatically.",
  ],
};

export default doc;

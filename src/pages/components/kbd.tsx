import * as React from "react";
import { CommandIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";

const doc: ComponentDoc = {
  slug: "kbd",
  usage: `import { Kbd } from "@/components/ui/kbd";

export function Example() {
  return (
    <span className="inline-flex items-center gap-1 text-sm">
      Press <Kbd>⌘K</Kbd> to search
    </span>
  );
}`,
  hero: {
    description:
      "Compact key-cap indicator for keyboard shortcuts, command palettes, and menu hints.",
    code: `<div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
  <span className="inline-flex items-center gap-1">
    <Kbd>⌘</Kbd>
    <span>+</span>
    <Kbd>K</Kbd>
  </span>
  <span className="inline-flex items-center gap-1">
    <Kbd>⇧</Kbd>
    <Kbd>⌘</Kbd>
    <Kbd>P</Kbd>
  </span>
  <Kbd>Esc</Kbd>
  <Kbd>↵</Kbd>
  <span className="inline-flex items-center gap-1">
    <Kbd>↑</Kbd>
    <Kbd>↓</Kbd>
  </span>
</div>`,
    render: () => (
      <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <Kbd>⌘</Kbd>
          <span>+</span>
          <Kbd>K</Kbd>
        </span>
        <span className="inline-flex items-center gap-1">
          <Kbd>⇧</Kbd>
          <Kbd>⌘</Kbd>
          <Kbd>P</Kbd>
        </span>
        <Kbd>Esc</Kbd>
        <Kbd>↵</Kbd>
        <span className="inline-flex items-center gap-1">
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd>
        </span>
      </div>
    ),
  },
  examples: [
    {
      id: "inside-input-group",
      title: "Inside Search Inputs",
      description:
        "Place Kbd inside InputGroupAddon to surface a discoverable shortcut right inside a search box.",
      code: `<InputGroup className="max-w-xs">
  <InputGroupAddon>
    <MagnifyingGlassIcon aria-hidden />
  </InputGroupAddon>
  <InputGroupInput placeholder="Search projects…" aria-label="Search projects" />
  <InputGroupAddon>
    <Kbd>
      <CommandIcon aria-hidden />K
    </Kbd>
  </InputGroupAddon>
</InputGroup>`,
      render: () => (
        <InputGroup className="max-w-xs">
          <InputGroupAddon>
            <MagnifyingGlassIcon aria-hidden />
          </InputGroupAddon>
          <InputGroupInput
            placeholder="Search projects…"
            aria-label="Search projects"
          />
          <InputGroupAddon>
            <Kbd>
              <CommandIcon aria-hidden />K
            </Kbd>
          </InputGroupAddon>
        </InputGroup>
      ),
    },
    {
      id: "shortcut-legend",
      title: "Shortcut Reference List",
      description:
        "Align key combinations alongside action descriptions in help dialogs and command palette footers.",
      layout: "padded",
      code: `<div className="grid max-w-sm divide-y divide-border rounded-lg bg-card ring-1 ring-border">
  {[
    { label: "Open command palette", keys: ["⌘", "K"] },
    { label: "Create new project", keys: ["C"] },
    { label: "Toggle sidebar", keys: ["⌘", "B"] },
    { label: "Close overlay", keys: ["Esc"] },
  ].map((row) => (
    <div key={row.label} className="flex items-center justify-between px-3.5 py-2.5 text-xs">
      <span className="text-foreground">{row.label}</span>
      <span className="flex items-center gap-1">
        {row.keys.map((key) => (
          <Kbd key={key}>{key}</Kbd>
        ))}
      </span>
    </div>
  ))}
</div>`,
      render: () => (
        <div className="grid max-w-sm divide-y divide-border rounded-lg bg-card ring-1 ring-border">
          {[
            { label: "Open command palette", keys: ["⌘", "K"] },
            { label: "Create new project", keys: ["C"] },
            { label: "Toggle sidebar", keys: ["⌘", "B"] },
            { label: "Close overlay", keys: ["Esc"] },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between px-3.5 py-2.5 text-xs"
            >
              <span className="text-foreground">{row.label}</span>
              <span className="flex items-center gap-1">
                {row.keys.map((key) => (
                  <Kbd key={key}>{key}</Kbd>
                ))}
              </span>
            </div>
          ))}
        </div>
      ),
    },
  ],
  exports: ["Kbd"],
  api: [
    {
      name: "Kbd",
      description: "Semantic <kbd> element styled as a compact monochrome key cap.",
      props: [
        {
          name: "children",
          type: "React.ReactNode",
          description: "Key label, symbol, or icon (for example ⌘K, Esc, or Enter).",
        },
        {
          name: "className",
          type: "string",
          description: "Optional class overrides (such as ml-auto inside menu items or inverted colors inside tooltips).",
        },
      ],
    },
  ],
  notes: [
    "Renders the native HTML `<kbd>` element so browsers and assistive technology recognize keyboard input indicators semantically.",
    "Icons nested inside `<Kbd>` automatically size to 12px (`[&_svg]:size-3`) — mark decorative Phosphor key glyphs with `aria-hidden`.",
    "When placing `<Kbd>` inside an inverted surface like `TooltipContent`, override the background and text classes (for example `bg-background/15 text-background ring-background/25`) so contrast stays crisp.",
  ],
};

export default doc;

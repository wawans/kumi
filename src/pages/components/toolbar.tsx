import * as React from "react";
import {
  CodeIcon,
  MagnifyingGlassIcon,
  TextAlignCenterIcon,
  TextAlignLeftIcon,
  TextAlignRightIcon,
  TextBIcon,
  TextItalicIcon,
  TextUnderlineIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "@/components/ui/toolbar";

function FormattingToolbarDemo() {
  const [bold, setBold] = React.useState(true);
  const [italic, setItalic] = React.useState(false);
  const [underline, setUnderline] = React.useState(false);
  const [code, setCode] = React.useState(false);
  const [filter, setFilter] = React.useState("");

  return (
    <div className="flex flex-col items-start gap-2.5">
      <Toolbar aria-label="Text formatting">
        <ToolbarGroup aria-label="Font style">
          <ToolbarButton
            aria-pressed={bold}
            aria-label="Bold"
            onClick={() => setBold((v) => !v)}
          >
            <TextBIcon aria-hidden />
          </ToolbarButton>
          <ToolbarButton
            aria-pressed={italic}
            aria-label="Italic"
            onClick={() => setItalic((v) => !v)}
          >
            <TextItalicIcon aria-hidden />
          </ToolbarButton>
          <ToolbarButton
            aria-pressed={underline}
            aria-label="Underline"
            onClick={() => setUnderline((v) => !v)}
          >
            <TextUnderlineIcon aria-hidden />
          </ToolbarButton>
          <ToolbarButton
            aria-pressed={code}
            aria-label="Inline code"
            onClick={() => setCode((v) => !v)}
          >
            <CodeIcon aria-hidden />
          </ToolbarButton>
        </ToolbarGroup>
        <ToolbarSeparator />
        <ToolbarInput
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter…"
          aria-label="Filter items"
          className="w-28"
        />
        <ToolbarSeparator />
        <ToolbarLink href="#toolbar-orientation">Shortcuts</ToolbarLink>
      </Toolbar>
      <p className="text-xs text-muted-foreground">
        Active:{" "}
        {[
          bold && "Bold",
          italic && "Italic",
          underline && "Underline",
          code && "Code",
        ]
          .filter(Boolean)
          .join(", ") || "None"}
        {filter ? ` · Filter: "${filter}"` : ""}
      </p>
    </div>
  );
}

function AlignmentToolbarDemo() {
  const [align, setAlign] = React.useState<"left" | "center" | "right">("left");

  return (
    <div className="flex items-start gap-6">
      <Toolbar orientation="vertical" aria-label="Alignment tools">
        <ToolbarGroup aria-label="Text alignment">
          <ToolbarButton
            aria-pressed={align === "left"}
            aria-label="Align left"
            onClick={() => setAlign("left")}
          >
            <TextAlignLeftIcon aria-hidden />
          </ToolbarButton>
          <ToolbarButton
            aria-pressed={align === "center"}
            aria-label="Align center"
            onClick={() => setAlign("center")}
          >
            <TextAlignCenterIcon aria-hidden />
          </ToolbarButton>
          <ToolbarButton
            aria-pressed={align === "right"}
            aria-label="Align right"
            onClick={() => setAlign("right")}
          >
            <TextAlignRightIcon aria-hidden />
          </ToolbarButton>
        </ToolbarGroup>
        <ToolbarSeparator orientation="horizontal" />
        <ToolbarButton aria-label="Find">
          <MagnifyingGlassIcon aria-hidden />
        </ToolbarButton>
      </Toolbar>

      <div className="rounded-lg bg-card p-3 text-xs text-muted-foreground ring-1 ring-border">
        <p className="font-medium text-foreground">Vertical orientation</p>
        <p className="mt-1">
          Use Up and Down Arrow keys to move focus. Current alignment:{" "}
          <strong className="font-medium text-foreground">{align}</strong>.
        </p>
      </div>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "toolbar",
  usage: `import {
  Toolbar,
  ToolbarGroup,
  ToolbarButton,
  ToolbarSeparator,
  ToolbarLink,
} from "@/components/ui/toolbar";

export function Example() {
  return (
    <Toolbar aria-label="Editor actions">
      <ToolbarGroup>
        <ToolbarButton>Bold</ToolbarButton>
        <ToolbarButton>Italic</ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarLink href="#help">Help</ToolbarLink>
    </Toolbar>
  );
}`,
  hero: {
    description:
      "Grouped action bar built on Base UI Toolbar with roving keyboard focus across buttons, inline inputs, and links.",
    code: `function FormattingToolbarDemo() {
  const [bold, setBold] = React.useState(true);
  const [italic, setItalic] = React.useState(false);

  return (
    <Toolbar aria-label="Text formatting">
      <ToolbarGroup aria-label="Font style">
        <ToolbarButton aria-pressed={bold} aria-label="Bold" onClick={() => setBold((v) => !v)}>
          <TextBIcon aria-hidden />
        </ToolbarButton>
        <ToolbarButton aria-pressed={italic} aria-label="Italic" onClick={() => setItalic((v) => !v)}>
          <TextItalicIcon aria-hidden />
        </ToolbarButton>
        <ToolbarButton aria-label="Underline">
          <TextUnderlineIcon aria-hidden />
        </ToolbarButton>
        <ToolbarButton aria-label="Inline code">
          <CodeIcon aria-hidden />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarInput placeholder="Filter…" aria-label="Filter items" className="w-28" />
      <ToolbarSeparator />
      <ToolbarLink href="#toolbar-orientation">Shortcuts</ToolbarLink>
    </Toolbar>
  );
}`,
    render: () => <FormattingToolbarDemo />,
  },
  examples: [
    {
      id: "toolbar-orientation",
      title: "Vertical Orientation",
      description:
        "Set orientation=\"vertical\" on Toolbar and orientation=\"horizontal\" on ToolbarSeparator for compact vertical tool palettes.",
      code: `<Toolbar orientation="vertical" aria-label="Alignment tools">
  <ToolbarGroup aria-label="Text alignment">
    <ToolbarButton aria-pressed aria-label="Align left">
      <TextAlignLeftIcon aria-hidden />
    </ToolbarButton>
    <ToolbarButton aria-label="Align center">
      <TextAlignCenterIcon aria-hidden />
    </ToolbarButton>
    <ToolbarButton aria-label="Align right">
      <TextAlignRightIcon aria-hidden />
    </ToolbarButton>
  </ToolbarGroup>
  <ToolbarSeparator orientation="horizontal" />
  <ToolbarButton aria-label="Find">
    <MagnifyingGlassIcon aria-hidden />
  </ToolbarButton>
</Toolbar>`,
      render: () => <AlignmentToolbarDemo />,
    },
    {
      id: "disabled-group",
      title: "Disabled Groups & Controls",
      description:
        "Disable an entire ToolbarGroup or individual buttons while keeping remaining toolbar controls interactive.",
      code: `<Toolbar aria-label="Document actions">
  <ToolbarGroup>
    <ToolbarButton>Undo</ToolbarButton>
    <ToolbarButton disabled>Redo</ToolbarButton>
  </ToolbarGroup>
  <ToolbarSeparator />
  <ToolbarGroup disabled aria-label="Locked formatting">
    <ToolbarButton>Heading</ToolbarButton>
    <ToolbarButton>Quote</ToolbarButton>
  </ToolbarGroup>
</Toolbar>`,
      render: () => (
        <Toolbar aria-label="Document actions">
          <ToolbarGroup>
            <ToolbarButton>Undo</ToolbarButton>
            <ToolbarButton disabled>Redo</ToolbarButton>
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarGroup disabled aria-label="Locked formatting">
            <ToolbarButton>Heading</ToolbarButton>
            <ToolbarButton>Quote</ToolbarButton>
          </ToolbarGroup>
        </Toolbar>
      ),
    },
  ],
  exports: [
    "Toolbar",
    "ToolbarGroup",
    "ToolbarButton",
    "ToolbarLink",
    "ToolbarInput",
    "ToolbarSeparator",
  ],
  api: [
    {
      name: "Toolbar",
      description: "Root container wrapping @base-ui/react/toolbar Root.",
      props: [
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          description: "Controls flex direction and arrow-key navigation axis.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables every control inside the toolbar.",
        },
        {
          name: "loopFocus",
          type: "boolean",
          default: "true",
          description: "Wraps keyboard focus from the last item back to the first.",
        },
      ],
    },
    {
      name: "ToolbarGroup",
      description: "Logical cluster of related toolbar buttons.",
      props: [
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables all controls inside this group.",
        },
      ],
    },
    {
      name: "ToolbarButton",
      description: "Action or toggle button wrapping Base UI Toolbar.Button.",
      props: [
        {
          name: "aria-pressed",
          type: 'boolean | "mixed"',
          description: "Highlights the button with an active accent fill when toggled on.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables click activation.",
        },
        {
          name: "focusableWhenDisabled",
          type: "boolean",
          default: "true",
          description: "Keeps disabled buttons reachable via arrow keys for screen-reader discoverability.",
        },
        {
          name: "render",
          type: "React.ReactElement | ((props, state) => React.ReactElement)",
          description: "Base UI render prop for customizing the button element.",
        },
      ],
    },
    {
      name: "ToolbarInput / ToolbarLink / ToolbarSeparator",
      description: "Inline input, link, and divider primitives that participate in toolbar layout and focus management.",
      props: [
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          description: "Available on ToolbarSeparator to switch between a vertical rule and a horizontal rule.",
        },
        {
          name: "href",
          type: "string",
          description: "Destination URL on ToolbarLink.",
        },
      ],
    },
  ],
  notes: [
    "Toolbar acts as a single Tab stop: press Tab to enter or leave the toolbar, and use Arrow keys (Left/Right or Up/Down) plus Home/End to move between items.",
    "Always give `<Toolbar>` an `aria-label` (and icon-only `ToolbarButton` items their own `aria-label`) so assistive technology announces the bar's purpose.",
    "Use `aria-pressed` on toggleable `ToolbarButton` controls to get the pressed accent styling automatically.",
    "Pair `ToolbarButton` with `Tooltip` via Base UI's `render` prop when icon-only controls need visible labels on hover.",
  ],
};

export default doc;

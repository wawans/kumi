import * as React from "react";
import {
  ArrowSquareOutIcon,
  CopyIcon,
  CursorClickIcon,
  DownloadSimpleIcon,
  FileCodeIcon,
  FileTextIcon,
  FolderSimpleIcon,
  PencilSimpleIcon,
  ShareNetworkIcon,
  TrashIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

function HeroContextMenuDemo() {
  const [lastAction, setLastAction] = React.useState<string | null>(null);

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ContextMenu>
        <ContextMenuTrigger className="flex h-36 w-full cursor-context-menu flex-col items-center justify-center gap-1.5 rounded-md border border-dashed border-border bg-card px-4 text-center transition-colors select-none hover:bg-muted/50 data-[popup-open]:border-ring/50 data-[popup-open]:bg-muted/60">
          <CursorClickIcon
            aria-hidden
            className="size-5 text-muted-foreground"
          />
          <span className="text-sm font-medium text-foreground">
            Right-click anywhere on this card
          </span>
          <span className="text-xs text-muted-foreground">
            Or long-press on touch devices to open actions
          </span>
        </ContextMenuTrigger>
        <ContextMenuContent className="w-56">
          <ContextMenuLabel>billing-api</ContextMenuLabel>
          <ContextMenuItem onClick={() => setLastAction("Rename")}>
            <PencilSimpleIcon aria-hidden />
            Rename
            <ContextMenuShortcut>⌘R</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem onClick={() => setLastAction("Duplicate")}>
            <CopyIcon aria-hidden />
            Duplicate
            <ContextMenuShortcut>⌘D</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem onClick={() => setLastAction("Copy URL")}>
            <ShareNetworkIcon aria-hidden />
            Copy URL
            <ContextMenuShortcut>⇧⌘C</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuSub>
            <ContextMenuSubTrigger>
              <DownloadSimpleIcon aria-hidden />
              Export config
            </ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem onClick={() => setLastAction("Export JSON")}>
                JSON format
              </ContextMenuItem>
              <ContextMenuItem onClick={() => setLastAction("Export YAML")}>
                YAML format
              </ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
          <ContextMenuSeparator />
          <ContextMenuItem
            variant="danger"
            onClick={() => setLastAction("Delete")}
          >
            <TrashIcon aria-hidden />
            Delete project
            <ContextMenuShortcut>⌫</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Target: billing-api</span>
        <span>
          Last action:{" "}
          <strong className="font-medium text-foreground">
            {lastAction ?? "None yet"}
          </strong>
        </span>
      </div>
    </div>
  );
}

function CheckboxRadioSubmenuDemo() {
  const [showGrid, setShowGrid] = React.useState(true);
  const [showRulers, setShowRulers] = React.useState(false);
  const [density, setDensity] = React.useState("compact");
  const [movedTo, setMovedTo] = React.useState<string | null>(null);

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ContextMenu>
        <ContextMenuTrigger className="flex h-32 w-full cursor-context-menu flex-col items-center justify-center gap-1 rounded-md border border-dashed border-border bg-card px-4 text-center transition-colors select-none hover:bg-muted/50 data-[popup-open]:border-ring/50">
          <span className="text-sm font-medium text-foreground">
            Canvas view preferences
          </span>
          <span className="text-xs text-muted-foreground">
            Right-click to toggle overlays, density, or move workspace
          </span>
        </ContextMenuTrigger>
        <ContextMenuContent className="w-56">
          <ContextMenuLabel>Viewport</ContextMenuLabel>
          <ContextMenuCheckboxItem
            checked={showGrid}
            onCheckedChange={setShowGrid}
          >
            Show pixel grid
            <ContextMenuShortcut>⌘&apos;</ContextMenuShortcut>
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem
            checked={showRulers}
            onCheckedChange={setShowRulers}
          >
            Show rulers
            <ContextMenuShortcut>⇧R</ContextMenuShortcut>
          </ContextMenuCheckboxItem>
          <ContextMenuSeparator />
          <ContextMenuLabel>Density</ContextMenuLabel>
          <ContextMenuRadioGroup value={density} onValueChange={setDensity}>
            <ContextMenuRadioItem value="compact">Compact</ContextMenuRadioItem>
            <ContextMenuRadioItem value="comfortable">
              Comfortable
            </ContextMenuRadioItem>
            <ContextMenuRadioItem value="spacious">
              Spacious
            </ContextMenuRadioItem>
          </ContextMenuRadioGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuSub>
              <ContextMenuSubTrigger>
                <FolderSimpleIcon aria-hidden />
                Move to folder
              </ContextMenuSubTrigger>
              <ContextMenuSubContent>
                <ContextMenuItem
                  onClick={() => setMovedTo("Design systems")}
                >
                  Design systems
                </ContextMenuItem>
                <ContextMenuItem onClick={() => setMovedTo("Production")}>
                  Production
                </ContextMenuItem>
                <ContextMenuItem disabled>
                  Archived (Read-only)
                </ContextMenuItem>
              </ContextMenuSubContent>
            </ContextMenuSub>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>

      <div className="flex flex-wrap items-center gap-1.5">
        <Badge variant="outline" className="capitalize">
          {density}
        </Badge>
        {showGrid && <Badge variant="success">Grid on</Badge>}
        {showRulers && <Badge variant="info">Rulers on</Badge>}
        {movedTo && <Badge variant="secondary">Folder: {movedTo}</Badge>}
      </div>
    </div>
  );
}

const sampleFiles = [
  {
    id: "schema",
    name: "schema.prisma",
    path: "prisma/schema.prisma",
    meta: "4.2 KB · Updated 12m ago",
    kind: "code" as const,
  },
  {
    id: "deploy",
    name: "deploy.yml",
    path: ".github/workflows/deploy.yml",
    meta: "1.8 KB · Updated 2h ago",
    kind: "code" as const,
  },
  {
    id: "changelog",
    name: "CHANGELOG.md",
    path: "CHANGELOG.md",
    meta: "9.6 KB · Updated yesterday",
    kind: "doc" as const,
  },
];

function FileRowContextMenuDemo() {
  const [status, setStatus] = React.useState<string>(
    "Right-click any file row for contextual actions",
  );

  return (
    <div className="flex w-full max-w-lg flex-col gap-2.5">
      <div className="divide-y divide-border overflow-hidden rounded-md border border-border bg-card">
        {sampleFiles.map((file) => {
          const Icon = file.kind === "code" ? FileCodeIcon : FileTextIcon;
          return (
            <ContextMenu key={file.id}>
              <ContextMenuTrigger className="flex cursor-context-menu items-center justify-between gap-3 px-3 py-2.5 text-sm transition-colors select-none hover:bg-muted/60 data-[popup-open]:bg-accent">
                <span className="flex min-w-0 items-center gap-2.5">
                  <Icon
                    aria-hidden
                    className="size-4 shrink-0 text-muted-foreground"
                  />
                  <span className="truncate font-medium text-foreground">
                    {file.name}
                  </span>
                </span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {file.meta}
                </span>
              </ContextMenuTrigger>
              <ContextMenuContent className="w-52">
                <ContextMenuLabel className="truncate font-mono">
                  {file.path}
                </ContextMenuLabel>
                <ContextMenuItem
                  onClick={() => setStatus(`Opened ${file.name}`)}
                >
                  <ArrowSquareOutIcon aria-hidden />
                  Open file
                  <ContextMenuShortcut>↵</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem
                  onClick={() => setStatus(`Copied path: ${file.path}`)}
                >
                  <CopyIcon aria-hidden />
                  Copy path
                  <ContextMenuShortcut>⌥⌘C</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem
                  onClick={() => setStatus(`Renamed ${file.name}`)}
                >
                  <PencilSimpleIcon aria-hidden />
                  Rename
                  <ContextMenuShortcut>F2</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuSub>
                  <ContextMenuSubTrigger>
                    <DownloadSimpleIcon aria-hidden />
                    Download
                  </ContextMenuSubTrigger>
                  <ContextMenuSubContent>
                    <ContextMenuItem
                      onClick={() => setStatus(`Downloaded raw ${file.name}`)}
                    >
                      Raw file
                    </ContextMenuItem>
                    <ContextMenuItem
                      onClick={() =>
                        setStatus(`Downloaded patch for ${file.name}`)
                      }
                    >
                      Git patch
                    </ContextMenuItem>
                  </ContextMenuSubContent>
                </ContextMenuSub>
                <ContextMenuSeparator />
                <ContextMenuItem
                  variant="danger"
                  onClick={() => setStatus(`Deleted ${file.name}`)}
                >
                  <TrashIcon aria-hidden />
                  Delete file
                  <ContextMenuShortcut>⌫</ContextMenuShortcut>
                </ContextMenuItem>
              </ContextMenuContent>
            </ContextMenu>
          );
        })}
      </div>

      <p className="text-xs text-muted-foreground">{status}</p>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "context-menu",
  usage: `import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
} from "@/components/ui/context-menu";

export function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-32 items-center justify-center rounded-md border border-dashed border-border">
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          Rename
          <ContextMenuShortcut>⌘R</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>Duplicate</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="danger">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,
  hero: {
    description:
      "Pointer-anchored context menu built on Base UI ContextMenu with keyboard shortcuts, nested submenus, and destructive danger actions.",
    code: `<ContextMenu>
  <ContextMenuTrigger className="flex h-36 w-full cursor-context-menu flex-col items-center justify-center gap-1.5 rounded-md border border-dashed border-border bg-card px-4 text-center">
    <CursorClickIcon aria-hidden className="size-5 text-muted-foreground" />
    <span className="text-sm font-medium">Right-click anywhere on this card</span>
    <span className="text-xs text-muted-foreground">
      Or long-press on touch devices to open actions
    </span>
  </ContextMenuTrigger>
  <ContextMenuContent className="w-56">
    <ContextMenuLabel>billing-api</ContextMenuLabel>
    <ContextMenuItem>
      <PencilSimpleIcon aria-hidden />
      Rename
      <ContextMenuShortcut>⌘R</ContextMenuShortcut>
    </ContextMenuItem>
    <ContextMenuItem>
      <CopyIcon aria-hidden />
      Duplicate
      <ContextMenuShortcut>⌘D</ContextMenuShortcut>
    </ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuSub>
      <ContextMenuSubTrigger>
        <DownloadSimpleIcon aria-hidden />
        Export config
      </ContextMenuSubTrigger>
      <ContextMenuSubContent>
        <ContextMenuItem>JSON format</ContextMenuItem>
        <ContextMenuItem>YAML format</ContextMenuItem>
      </ContextMenuSubContent>
    </ContextMenuSub>
    <ContextMenuSeparator />
    <ContextMenuItem variant="danger">
      <TrashIcon aria-hidden />
      Delete project
      <ContextMenuShortcut>⌫</ContextMenuShortcut>
    </ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
    render: () => <HeroContextMenuDemo />,
  },
  examples: [
    {
      id: "checkbox-radio-submenus",
      title: "Checkboxes, Radio Groups & Nested Submenus",
      description:
        "Combine stateful ContextMenuCheckboxItem toggles, mutually exclusive ContextMenuRadioGroup choices, and cascading ContextMenuSub menus.",
      code: `function CheckboxRadioSubmenuDemo() {
  const [showGrid, setShowGrid] = React.useState(true);
  const [showRulers, setShowRulers] = React.useState(false);
  const [density, setDensity] = React.useState("compact");

  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-32 w-full items-center justify-center rounded-md border border-dashed border-border bg-card">
        Right-click to configure viewport
      </ContextMenuTrigger>
      <ContextMenuContent className="w-56">
        <ContextMenuLabel>Viewport</ContextMenuLabel>
        <ContextMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
          Show pixel grid
          <ContextMenuShortcut>⌘'</ContextMenuShortcut>
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem checked={showRulers} onCheckedChange={setShowRulers}>
          Show rulers
          <ContextMenuShortcut>⇧R</ContextMenuShortcut>
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuLabel>Density</ContextMenuLabel>
        <ContextMenuRadioGroup value={density} onValueChange={setDensity}>
          <ContextMenuRadioItem value="compact">Compact</ContextMenuRadioItem>
          <ContextMenuRadioItem value="comfortable">Comfortable</ContextMenuRadioItem>
          <ContextMenuRadioItem value="spacious">Spacious</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
        <ContextMenuSeparator />
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <FolderSimpleIcon aria-hidden />
            Move to folder
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Design systems</ContextMenuItem>
            <ContextMenuItem>Production</ContextMenuItem>
            <ContextMenuItem disabled>Archived (Read-only)</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,
      render: () => <CheckboxRadioSubmenuDemo />,
    },
    {
      id: "file-row-actions",
      title: "File & Table Row Actions",
      description:
        "Wrap individual rows in ContextMenuTrigger so right-clicking a row highlights it via data-[popup-open] and exposes item-scoped commands.",
      code: `<div className="divide-y divide-border overflow-hidden rounded-md border border-border bg-card">
  {files.map((file) => (
    <ContextMenu key={file.id}>
      <ContextMenuTrigger className="flex cursor-context-menu items-center justify-between px-3 py-2.5 text-sm hover:bg-muted/60 data-[popup-open]:bg-accent">
        <span className="font-medium">{file.name}</span>
        <span className="text-xs text-muted-foreground">{file.meta}</span>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-52">
        <ContextMenuLabel className="font-mono">{file.path}</ContextMenuLabel>
        <ContextMenuItem>
          <ArrowSquareOutIcon aria-hidden />
          Open file
          <ContextMenuShortcut>↵</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <CopyIcon aria-hidden />
          Copy path
          <ContextMenuShortcut>⌥⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="danger">
          <TrashIcon aria-hidden />
          Delete file
          <ContextMenuShortcut>⌫</ContextMenuShortcut>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ))}
</div>`,
      render: () => <FileRowContextMenuDemo />,
    },
  ],
  exports: [
    "ContextMenu",
    "ContextMenuTrigger",
    "ContextMenuContent",
    "ContextMenuItem",
    "ContextMenuCheckboxItem",
    "ContextMenuRadioGroup",
    "ContextMenuRadioItem",
    "ContextMenuSub",
    "ContextMenuSubTrigger",
    "ContextMenuSubContent",
    "ContextMenuGroup",
    "ContextMenuLabel",
    "ContextMenuSeparator",
    "ContextMenuShortcut",
  ],
  api: [
    {
      name: "ContextMenu",
      description:
        "Root state container wrapping @base-ui/react/context-menu Root.",
      props: [
        {
          name: "open",
          type: "boolean",
          description: "Controlled open state.",
        },
        {
          name: "defaultOpen",
          type: "boolean",
          default: "false",
          description: "Initial open state when uncontrolled.",
        },
        {
          name: "onOpenChange",
          type: "(open: boolean, eventDetails: ChangeEventDetails) => void",
          description: "Fired when the context menu opens or closes.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description:
            "Disables opening the menu on right-click or long-press.",
        },
      ],
    },
    {
      name: "ContextMenuTrigger",
      description:
        "Interactive surface that opens the menu on right-click or touch long-press. Renders a <div> by default.",
      props: [
        {
          name: "render",
          type: "React.ReactElement | ComponentRenderFn",
          description:
            "Replaces the default <div> element (for example, to bind directly to a <tr> or custom row element).",
        },
        {
          name: "className",
          type: "string | ((state: ContextMenuTriggerState) => string | undefined)",
          description:
            "Class name or state callback; receives data-[popup-open] while the menu is open.",
        },
      ],
    },
    {
      name: "ContextMenuContent",
      description:
        "Portaled and pointer-positioned menu surface wrapping Base UI Positioner and Popup.",
      props: [
        {
          name: "side",
          type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end"',
          description:
            "Optional side relative to the pointer or custom anchor. Leave unset for native pointer-anchored behavior.",
        },
        {
          name: "align",
          type: '"start" | "center" | "end"',
          default: '"start"',
          description: "Cross-axis alignment relative to the anchor.",
        },
        {
          name: "sideOffset",
          type: "number | OffsetFunction",
          description:
            "Pixel gap along the side axis (defaults to -5 at pointer coordinates).",
        },
        {
          name: "alignOffset",
          type: "number | OffsetFunction",
          description:
            "Pixel offset along the alignment axis (defaults to 2 at pointer coordinates).",
        },
      ],
    },
    {
      name: "ContextMenuItem",
      description:
        "Interactive command item wrapping Base UI ContextMenu.Item.",
      props: [
        {
          name: "variant",
          type: '"default" | "danger"',
          default: '"default"',
          description:
            "Use danger to style destructive actions with destructive tint text and highlight.",
        },
        {
          name: "inset",
          type: "boolean",
          default: "false",
          description:
            "Adds left padding to align with checkbox and radio items in the same menu.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Prevents selection and dims the item.",
        },
        {
          name: "closeOnClick",
          type: "boolean",
          default: "true",
          description:
            "Controls whether clicking this item closes the context menu.",
        },
      ],
    },
    {
      name: "ContextMenuCheckboxItem / ContextMenuRadioGroup / ContextMenuRadioItem",
      description:
        "Stateful toggle and single-choice menu items with built-in indicators.",
      props: [
        {
          name: "checked / defaultChecked",
          type: "boolean",
          description:
            "Controlled or uncontrolled checked state on ContextMenuCheckboxItem.",
        },
        {
          name: "onCheckedChange",
          type: "(checked: boolean, eventDetails: ChangeEventDetails) => void",
          description: "Called when a checkbox item is toggled.",
        },
        {
          name: "value / defaultValue",
          type: "string",
          description:
            "Selected value on ContextMenuRadioGroup and option value on ContextMenuRadioItem.",
        },
        {
          name: "onValueChange",
          type: "(value: any, eventDetails: ChangeEventDetails) => void",
          description: "Called when a radio item is selected.",
        },
      ],
    },
    {
      name: "ContextMenuSubTrigger / ContextMenuSubContent",
      description:
        "Cascading submenu trigger and positioned submenu panel rendered alongside it.",
      props: [
        {
          name: "inset",
          type: "boolean",
          default: "false",
          description:
            "Adds left padding on ContextMenuSubTrigger to align with checkbox/radio items.",
        },
        {
          name: "sideOffset",
          type: "number",
          default: "2",
          description:
            "Horizontal gap between the submenu trigger and submenu panel.",
        },
        {
          name: "alignOffset",
          type: "number",
          default: "-4",
          description:
            "Vertical offset aligning the first submenu item with its trigger.",
        },
      ],
    },
    {
      name: "ContextMenuLabel / ContextMenuSeparator / ContextMenuShortcut",
      description:
        "Structural section labels, hairline dividers, and right-aligned keyboard shortcut hints.",
      props: [
        {
          name: "inset",
          type: "boolean",
          default: "false",
          description:
            "Available on ContextMenuLabel to align text with indented items.",
        },
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          description: "Divider orientation on ContextMenuSeparator.",
        },
      ],
    },
  ],
  notes: [
    "Opens at the exact pointer coordinates on right-click (and on touch long-press after 500ms), while automatically flipping to stay inside viewport boundaries.",
    "ContextMenuItem accepts `variant=\"danger\"` for destructive actions so icons and text share the destructive tint tokens across light and dark modes.",
    "ContextMenuLabel renders a standalone heading `div` so it works both inside and outside ContextMenuGroup without requiring a group wrapper.",
    "Arrow Up/Down navigate items, Arrow Right/Left open and close nested submenus, typing jumps by item text, and Escape dismisses the menu.",
    "Use `ContextMenuTrigger`'s Base UI `render` prop to attach right-click menus directly to table rows (`<tr />`) or custom card surfaces, and style active triggers with `data-[popup-open]`.",
  ],
};

export default doc;

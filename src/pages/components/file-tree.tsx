import * as React from "react";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FileTree,
  type FileTreeItem,
} from "@/components/ui/file-tree";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { LayerCard } from "@/components/ui/layer-card";

const projectFiles: Record<string, string> = {
  "src/index.ts": `import { createRouter } from "./routes/router";\n\nexport const app = createRouter();\napp.listen(8787);`,
  "src/routes/router.ts": `export function createRouter() {\n  return {\n    listen(port: number) {\n      console.log("Listening on", port);\n    },\n  };\n}`,
  "src/routes/health.ts": `export function health() {\n  return Response.json({ ok: true });\n}`,
  "src/styles/tokens.css": `:root {\n  --primary: oklch(0.5772 0.2324 260);\n}`,
  "package.json": `{\n  "name": "edge-gateway",\n  "private": true,\n  "type": "module"\n}`,
  "README.md": `# edge-gateway\n\nCompact edge router built with Kumi UI.`,
};

const heroItems: FileTreeItem[] = [
  { path: "src/index.ts", badge: "M" },
  { path: "src/routes/router.ts" },
  { path: "src/routes/health.ts", badge: "A" },
  { path: "src/styles/tokens.css" },
  { path: "package.json" },
  { path: "README.md" },
];

const controlledItems: FileTreeItem[] = [
  { path: "app/layout.tsx" },
  { path: "app/page.tsx", badge: "M" },
  { path: "components/ui/button.tsx" },
  { path: "components/ui/file-tree.tsx", badge: "New" },
  { path: "lib/utils.ts" },
  { path: "config/secrets.env", badge: "Locked", disabled: true },
];

const ALL_CONTROLLED_DIRS = ["app", "components", "components/ui", "lib", "config"];

function ProjectExplorerDemo() {
  const [selectedPath, setSelectedPath] = React.useState("src/index.ts");

  return (
    <div className="grid gap-3 md:grid-cols-[240px_1fr]">
      <div className="rounded-lg bg-elevated p-2 ring-1 ring-border">
        <FileTree
          items={heroItems}
          defaultExpanded={["src", "src/routes"]}
          selectedPath={selectedPath}
          onSelect={(path) => setSelectedPath(path)}
          aria-label="Project explorer"
        />
      </div>

      <LayerCard>
        <LayerCard.Secondary className="justify-between text-xs">
          <span className="font-mono text-foreground">{selectedPath}</span>
          <Badge variant="outline">Preview</Badge>
        </LayerCard.Secondary>
        <LayerCard.Primary className="p-3">
          <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-foreground">
            <code>{projectFiles[selectedPath] ?? "// Empty file"}</code>
          </pre>
        </LayerCard.Primary>
      </LayerCard>
    </div>
  );
}

function SearchFilterDemo() {
  const [query, setQuery] = React.useState("");
  const [selectedPath, setSelectedPath] = React.useState("src/routes/health.ts");

  return (
    <div className="grid max-w-sm gap-2">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          size="xs"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter files (e.g. routes, css)…"
          aria-label="Filter project files"
        />
      </InputGroup>
      <div className="rounded-lg bg-elevated p-2 ring-1 ring-border">
        <FileTree
          items={heroItems}
          defaultExpanded={["src"]}
          filter={query}
          selectedPath={selectedPath}
          onSelect={(path) => setSelectedPath(path)}
          aria-label="Filtered file tree"
        />
      </div>
    </div>
  );
}

function ControlledExpandDemo() {
  const [expanded, setExpanded] = React.useState<string[]>(["app"]);
  const [selectedPath, setSelectedPath] = React.useState("app/page.tsx");

  return (
    <div className="grid max-w-sm gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">
          {expanded.length} / {ALL_CONTROLLED_DIRS.length} folders open
        </span>
        <div className="flex items-center gap-1.5">
          <Button
            size="xs"
            onClick={() => setExpanded(ALL_CONTROLLED_DIRS)}
          >
            Expand all
          </Button>
          <Button
            size="xs"
            variant="ghost"
            onClick={() => setExpanded([])}
          >
            Collapse all
          </Button>
        </div>
      </div>
      <div className="rounded-lg bg-elevated p-2 ring-1 ring-border">
        <FileTree
          items={controlledItems}
          expanded={expanded}
          onExpandedChange={setExpanded}
          selectedPath={selectedPath}
          onSelect={(path) => setSelectedPath(path)}
          aria-label="Controlled file tree"
        />
      </div>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "file-tree",
  usage: `import * as React from "react";
import { FileTree, type FileTreeItem } from "@/components/ui/file-tree";

const items: FileTreeItem[] = [
  { path: "src/index.ts" },
  { path: "src/routes/auth.ts" },
  { path: "README.md" },
];

export function Example() {
  const [selected, setSelected] = React.useState("src/index.ts");
  return (
    <FileTree
      items={items}
      defaultExpandAll
      selectedPath={selected}
      onSelect={(path) => setSelected(path)}
    />
  );
}`,
  hero: {
    description:
      "Accessible, keyboard-navigable project file tree that builds sorted folder hierarchies from flat paths or pre-built nodes with optional badges and filtering.",
    layout: "padded",
    code: `const [selectedPath, setSelectedPath] = React.useState("src/index.ts");

<FileTree
  items={items}
  defaultExpanded={["src", "src/routes"]}
  selectedPath={selectedPath}
  onSelect={(path) => setSelectedPath(path)}
/>`,
    render: () => <ProjectExplorerDemo />,
  },
  examples: [
    {
      id: "search-filtering",
      title: "Search Filtering",
      description:
        "Pass a substring to filter to prune non-matching branches and automatically expand folders containing matches.",
      layout: "padded",
      code: `const [query, setQuery] = React.useState("");

<InputGroup>
  <InputGroupAddon><MagnifyingGlassIcon aria-hidden /></InputGroupAddon>
  <InputGroupInput
    size="xs"
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    placeholder="Filter files…"
    aria-label="Filter project files"
  />
</InputGroup>
<FileTree items={items} filter={query} onSelect={setSelectedPath} />`,
      render: () => <SearchFilterDemo />,
    },
    {
      id: "controlled-expand-collapse",
      title: "Controlled Expand & Collapse All",
      description:
        "Control open directories with expanded and onExpandedChange, attach status badges to items, and disable locked entries.",
      layout: "padded",
      code: `const [expanded, setExpanded] = React.useState<string[]>(["app"]);

<Button size="xs" onClick={() => setExpanded(ALL_DIRS)}>Expand all</Button>
<Button size="xs" variant="ghost" onClick={() => setExpanded([])}>Collapse all</Button>

<FileTree
  items={items}
  expanded={expanded}
  onExpandedChange={setExpanded}
  selectedPath={selectedPath}
  onSelect={(path) => setSelectedPath(path)}
/>`,
      render: () => <ControlledExpandDemo />,
    },
  ],
  exports: [
    "FileTree",
    "buildFileTree",
    "FileTreeProps",
    "FileTreeItem",
    "FileTreeNode",
  ],
  api: [
    {
      name: "FileTree",
      description:
        "WAI-ARIA tree view supporting flat path lists, pre-built nodes, controlled expansion, search filtering, and full arrow-key navigation.",
      props: [
        {
          name: "items",
          type: "FileTreeItem[]",
          description:
            "Flat list of file entries automatically converted into a sorted tree via buildFileTree.",
        },
        {
          name: "nodes",
          type: "FileTreeNode[]",
          description:
            "Pre-built hierarchical nodes. Takes precedence over items when both are passed.",
        },
        {
          name: "selectedPath",
          type: "string",
          description: "Path of the currently selected file.",
        },
        {
          name: "onSelect",
          type: "(path: string, node: FileTreeNode) => void",
          description:
            "Called when a non-disabled file is activated by pointer or Enter/Space.",
        },
        {
          name: "expanded",
          type: "string[]",
          description: "Controlled list of expanded directory paths.",
        },
        {
          name: "defaultExpanded",
          type: "string[]",
          description:
            "Initial list of expanded directory paths in uncontrolled mode.",
        },
        {
          name: "defaultExpandAll",
          type: "boolean",
          default: "false",
          description:
            "Expands every directory initially when uncontrolled and defaultExpanded is omitted.",
        },
        {
          name: "onExpandedChange",
          type: "(expanded: string[]) => void",
          description:
            "Called whenever a directory is expanded or collapsed.",
        },
        {
          name: "filter",
          type: "string",
          default: '""',
          description:
            "Case-insensitive substring query that filters matching paths and expands matching branches.",
        },
        {
          name: "emptyMessage",
          type: "string",
          default: '"No matching files"',
          description:
            "Message rendered when the tree or filtered result is empty.",
        },
        {
          name: "aria-label",
          type: "string",
          default: '"File tree"',
          description: 'Accessible label applied to the role="tree" element.',
        },
      ],
    },
    {
      name: "FileTreeItem",
      description: "Flat input record accepted by FileTree.items and buildFileTree.",
      props: [
        {
          name: "path",
          type: "string",
          description: 'Slash-delimited path (for example "src/routes/auth.ts").',
        },
        {
          name: "badge",
          type: "string",
          description:
            'Optional trailing status pill (for example "M", "A", or "New").',
        },
        {
          name: "disabled",
          type: "boolean",
          description:
            "Prevents selection and marks the tree item with aria-disabled.",
        },
      ],
    },
    {
      name: "FileTreeNode",
      description: "Recursive tree node produced by buildFileTree or passed via nodes.",
      props: [
        {
          name: "name",
          type: "string",
          description: "Display segment name for the file or folder.",
        },
        {
          name: "path",
          type: "string",
          description: "Full slash-delimited path used as the unique key.",
        },
        {
          name: "type",
          type: '"dir" | "file"',
          description: "Distinguishes expandable folders from selectable files.",
        },
        {
          name: "children",
          type: "FileTreeNode[]",
          description: "Nested child nodes when type is dir.",
        },
        {
          name: "badge",
          type: "string",
          description: "Optional trailing status pill.",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Disables selection on this node.",
        },
      ],
    },
  ],
  notes: [
    'Implements the WAI-ARIA Tree View pattern with role="tree", role="group", role="treeitem", aria-expanded, aria-selected, aria-level, and roving tabIndex.',
    "Keyboard navigation supports ArrowDown / ArrowUp (next/previous visible item), ArrowRight (expand folder or enter first child), ArrowLeft (collapse folder or move to parent), Home / End, and Enter / Space to select or toggle.",
    "Code extensions automatically render with FileCodeIcon while text and documentation files use FileTextIcon; directories switch between FolderIcon and FolderOpenIcon.",
    "Export buildFileTree directly when you want to pre-compute, inspect, or transform a folder hierarchy before passing it to FileTree via nodes.",
  ],
};

export default doc;

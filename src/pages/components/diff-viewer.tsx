import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Button } from "@/components/ui/button";
import {
  DiffViewer,
  type DiffFile,
  type DiffViewMode,
} from "@/components/ui/diff-viewer";

const heroDiffFiles: DiffFile[] = [
  {
    path: "src/middleware/rate-limit.ts",
    status: "modified",
    lines: [
      {
        type: "hunk",
        content: "@@ -12,7 +12,10 @@ export async function checkRateLimit(req: Request, env: Env) {",
      },
      {
        type: "context",
        oldLine: 12,
        newLine: 12,
        content: '  const tenant = req.headers.get("x-tenant-id") ?? "anonymous";',
      },
      {
        type: "del",
        oldLine: 13,
        content: "  const limit = 60;",
      },
      {
        type: "add",
        newLine: 13,
        content: "  const limit = env.TENANT_RATE_LIMIT ?? 120;",
      },
      {
        type: "add",
        newLine: 14,
        content: "  const burst = Math.ceil(limit * 0.25);",
      },
      {
        type: "context",
        oldLine: 14,
        newLine: 15,
        content: "  const count = await env.RATE_KV.increment(tenant);",
      },
      {
        type: "del",
        oldLine: 15,
        content: "  return count <= limit;",
      },
      {
        type: "add",
        newLine: 16,
        content: "  return count <= limit + burst;",
      },
      {
        type: "context",
        oldLine: 16,
        newLine: 17,
        content: "}",
      },
    ],
  },
];

const multiFileDiffs: DiffFile[] = [
  {
    path: "src/routes/health.ts",
    status: "added",
    lines: [
      { type: "hunk", content: "@@ -0,0 +1,5 @@" },
      { type: "add", newLine: 1, content: "export function handleHealth(): Response {" },
      {
        type: "add",
        newLine: 2,
        content: '  return Response.json({ status: "ok", region: "iad" });',
      },
      { type: "add", newLine: 3, content: "}" },
    ],
  },
  {
    path: "src/config/edge.ts",
    oldPath: "src/config/worker.ts",
    status: "renamed",
    lines: [
      { type: "hunk", content: "@@ -1,3 +1,3 @@" },
      { type: "del", oldLine: 1, content: 'export const RUNTIME = "worker";' },
      { type: "add", newLine: 1, content: 'export const RUNTIME = "edge";' },
      { type: "context", oldLine: 2, newLine: 2, content: "export const TIMEOUT_MS = 5000;" },
    ],
  },
  {
    path: "src/legacy/polyfill.ts",
    status: "deleted",
    lines: [
      { type: "hunk", content: "@@ -1,3 +0,0 @@" },
      { type: "del", oldLine: 1, content: "// Deprecated Node 16 fetch shim" },
      { type: "del", oldLine: 2, content: 'export const legacyFetch = globalThis.fetch;' },
    ],
  },
];

function ControlledSplitDemo() {
  const [view, setView] = React.useState<DiffViewMode>("split");

  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">
          Active mode: <strong className="font-mono text-foreground">{view}</strong>
        </span>
        <Button
          size="xs"
          onClick={() => setView((prev) => (prev === "split" ? "unified" : "split"))}
        >
          Switch to {view === "split" ? "unified" : "split"}
        </Button>
      </div>
      <DiffViewer
        files={heroDiffFiles}
        view={view}
        onViewChange={setView}
        showViewToggle={false}
        collapsible={false}
      />
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "diff-viewer",
  usage: `import { DiffViewer, type DiffFile } from "@/components/ui/diff-viewer";

const files: DiffFile[] = [
  {
    path: "src/index.ts",
    status: "modified",
    lines: [
      { type: "hunk", content: "@@ -1,2 +1,2 @@" },
      { type: "del", oldLine: 1, content: "export const version = '0.9.0';" },
      { type: "add", newLine: 1, content: "export const version = '1.0.0';" },
    ],
  },
];

export function Example() {
  return <DiffViewer files={files} />;
}`,
  hero: {
    description:
      "Unified and side-by-side code diff viewer with hunk headers, line numbers, semantic addition/deletion tints, status badges, and collapsible per-file cards.",
    layout: "padded",
    expandable: true,
    code: `<DiffViewer files={files} defaultView="unified" />`,
    render: () => <DiffViewer files={heroDiffFiles} defaultView="unified" />,
  },
  examples: [
    {
      id: "collapsible-multi-file",
      title: "Collapsible Multi-File Changes",
      description:
        "Displays added, renamed, and deleted files with +N / -M badges and per-file collapse controls. Pass defaultCollapsed to start noisy or deleted files folded.",
      layout: "padded",
      expandable: true,
      code: `<DiffViewer
  files={multiFileDiffs}
  defaultCollapsed={["src/legacy/polyfill.ts"]}
/>`,
      render: () => (
        <DiffViewer
          files={multiFileDiffs}
          defaultCollapsed={["src/legacy/polyfill.ts"]}
        />
      ),
    },
    {
      id: "controlled-split-view",
      title: "Controlled Split View",
      description:
        "Drive view state externally with view and onViewChange, hide the built-in switcher via showViewToggle={false}, and disable collapsing when embedding inside a fixed comparison pane.",
      layout: "padded",
      expandable: true,
      code: `const [view, setView] = React.useState<DiffViewMode>("split");

<DiffViewer
  files={files}
  view={view}
  onViewChange={setView}
  showViewToggle={false}
  collapsible={false}
/>`,
      render: () => <ControlledSplitDemo />,
    },
  ],
  exports: [
    "DiffViewer",
    "DiffViewerProps",
    "DiffFile",
    "DiffLine",
    "DiffViewMode",
  ],
  api: [
    {
      name: "DiffViewer",
      description:
        "Renders one or more file diffs in unified or side-by-side split view with optional collapse and empty-state handling.",
      props: [
        {
          name: "files",
          type: "DiffFile[]",
          description:
            "Array of changed files to render. When empty, renders a semantic Empty state.",
        },
        {
          name: "view",
          type: '"unified" | "split"',
          description: "Controlled diff layout mode.",
        },
        {
          name: "defaultView",
          type: '"unified" | "split"',
          default: '"unified"',
          description: "Initial uncontrolled layout mode.",
        },
        {
          name: "onViewChange",
          type: "(view: DiffViewMode) => void",
          description:
            "Called when the user toggles between unified and split modes.",
        },
        {
          name: "showViewToggle",
          type: "boolean",
          default: "true",
          description:
            "Shows the top summary bar with changed file count and Unified/Split switcher.",
        },
        {
          name: "collapsible",
          type: "boolean",
          default: "true",
          description:
            "Makes each file header interactive so users can collapse or expand individual file diffs.",
        },
        {
          name: "defaultCollapsed",
          type: "string[]",
          default: "[]",
          description: "File paths that start collapsed on initial render.",
        },
        {
          name: "emptyTitle",
          type: "string",
          default: '"No file differences"',
          description: "Heading displayed when files is empty.",
        },
        {
          name: "emptyDescription",
          type: "string",
          default: '"There are no changed lines to display."',
          description: "Supporting message displayed when files is empty.",
        },
      ],
    },
    {
      name: "DiffFile",
      description: "Per-file diff metadata and ordered diff lines.",
      props: [
        {
          name: "path",
          type: "string",
          description: "File path displayed in the card header.",
        },
        {
          name: "oldPath",
          type: "string",
          description:
            'Optional previous path rendered as "oldPath → path" when status is "renamed".',
        },
        {
          name: "status",
          type: '"added" | "modified" | "deleted" | "renamed"',
          description: "Change status mapped to a semantic Badge variant.",
        },
        {
          name: "additions",
          type: "number",
          description:
            "Optional added line count; automatically derived from lines when omitted.",
        },
        {
          name: "deletions",
          type: "number",
          description:
            "Optional deleted line count; automatically derived from lines when omitted.",
        },
        {
          name: "lines",
          type: "DiffLine[]",
          description:
            'Ordered list of context, add, del, and hunk ("@@ ... @@") entries.',
        },
      ],
    },
    {
      name: "DiffLine",
      description: "Single line or hunk header within a DiffFile.",
      props: [
        {
          name: "type",
          type: '"context" | "add" | "del" | "hunk"',
          description:
            "Determines semantic tint styling and left/right placement in split view.",
        },
        {
          name: "oldLine",
          type: "number",
          description: "Line number in the base (left) version.",
        },
        {
          name: "newLine",
          type: "number",
          description: "Line number in the head (right) version.",
        },
        {
          name: "content",
          type: "string",
          description: "Raw line text or hunk header string.",
        },
      ],
    },
  ],
  notes: [
    "Diff lines and badges exclusively use Kumi semantic tint tokens (bg-success-tint, bg-destructive-tint, bg-info-tint) so light and dark modes stay balanced without raw color utilities.",
    "In split mode, consecutive deletion and addition blocks are paired row-by-row while hunk headers span both columns to keep line alignment intact.",
    "Each collapsible file header uses aria-expanded and aria-controls linked to its content panel for screen-reader clarity.",
    "Composed internally by Artifacts and ArtifactsDiff so standalone diff surfaces and full repository views share one implementation.",
  ],
};

export default doc;

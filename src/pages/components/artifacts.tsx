import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import {
  Artifacts,
  ArtifactsDiff,
  type ArtifactDiffFile,
  type ArtifactRepo,
} from "@/components/ui/artifacts";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { useToastManager } from "@/components/ui/toast";

const mockArtifactRepos: ArtifactRepo[] = [
  {
    name: "edge-gateway",
    namespace: "acme",
    description: "Edge auth, rate limiting, and upstream failover service.",
    visibility: "private",
    defaultBranch: "main",
    branches: ["main", "feat/rate-limit-v2", "release/2026-12"],
    updatedAt: "12m ago",
    files: [
      {
        path: "src/index.ts",
        content: `import { verifyToken } from "./routes/auth";\n\nexport default {\n  async fetch(request: Request, env: Env): Promise<Response> {\n    const session = await verifyToken(request, env);\n    if (!session) return new Response("Unauthorized", { status: 401 });\n    return fetch(request);\n  },\n};`,
      },
      {
        path: "src/routes/auth.ts",
        content: `export async function verifyToken(request: Request, env: Env) {\n  const header = request.headers.get("authorization");\n  if (!header?.startsWith("Bearer ")) return null;\n  const token = header.slice(7);\n  return env.SESSIONS_STORE.get(token, "json");\n}`,
      },
      {
        path: "kumi.json",
        lang: "json",
        content: `{\n  "name": "edge-gateway",\n  "main": "src/index.ts",\n  "compatibility_date": "2026-12-01"\n}`,
      },
    ],
    commits: [
      {
        sha: "a4f9c21",
        message: "feat: enforce per-tenant sliding window rate limits",
        author: "Ada Lovelace",
        date: "12m ago",
        diffs: [
          {
            path: "src/index.ts",
            status: "modified",
            additions: 3,
            deletions: 1,
            lines: [
              { type: "context", oldLine: 3, newLine: 3, content: "export default {" },
              {
                type: "context",
                oldLine: 4,
                newLine: 4,
                content: "  async fetch(request: Request, env: Env): Promise<Response> {",
              },
              { type: "del", oldLine: 5, content: "    return fetch(request);" },
              {
                type: "add",
                newLine: 5,
                content: "    const session = await verifyToken(request, env);",
              },
              {
                type: "add",
                newLine: 6,
                content: '    if (!session) return new Response("Unauthorized", { status: 401 });',
              },
              { type: "add", newLine: 7, content: "    return fetch(request);" },
              { type: "context", oldLine: 6, newLine: 8, content: "  }," },
            ],
          },
        ],
      },
      {
        sha: "7c12e08",
        message: "chore(deps): bump runtime compatibility_date",
        author: "renovate",
        isBot: true,
        date: "3h ago",
        diffs: [
          {
            path: "kumi.json",
            status: "modified",
            additions: 1,
            deletions: 1,
            lines: [
              { type: "context", oldLine: 2, newLine: 2, content: '  "name": "edge-gateway",' },
              { type: "del", oldLine: 4, content: '  "compatibility_date": "2026-10-15"' },
              { type: "add", newLine: 4, content: '  "compatibility_date": "2026-12-01"' },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "design-tokens",
    namespace: "acme",
    description: "Semantic OKLCH color tokens and Tailwind v4 theme mappings.",
    visibility: "public",
    defaultBranch: "main",
    branches: ["main", "feat/chart-palette"],
    updatedAt: "2d ago",
    files: [
      {
        path: "tokens.css",
        lang: "css",
        content: `:root {\n  --primary: oklch(0.5772 0.2324 260);\n  --chart-1: var(--primary);\n  --chart-2: var(--info);\n}`,
      },
    ],
    commits: [
      {
        sha: "e81b04d",
        message: "feat: expose --chart-1..5 semantic tokens",
        author: "Grace Hopper",
        date: "2d ago",
        diffs: [
          {
            path: "tokens.css",
            status: "added",
            additions: 4,
            deletions: 0,
            lines: [
              { type: "add", newLine: 1, content: ":root {" },
              { type: "add", newLine: 2, content: "  --primary: oklch(0.5772 0.2324 260);" },
              { type: "add", newLine: 3, content: "  --chart-1: var(--primary);" },
              { type: "add", newLine: 4, content: "}" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "empty-repo",
    namespace: "acme",
    description: "Freshly initialized repository with no commits yet.",
    visibility: "private",
    defaultBranch: "main",
    branches: ["main"],
    updatedAt: "just now",
    files: [],
    commits: [],
  },
];

const standaloneDiffs: ArtifactDiffFile[] = mockArtifactRepos[0].commits[0].diffs;

function MultiRepoArtifactsDemo() {
  const toast = useToastManager();
  const [repos, setRepos] = React.useState<ArtifactRepo[]>(mockArtifactRepos);

  return (
    <div className="grid gap-3">
      {repos.length !== mockArtifactRepos.length && (
        <div className="flex items-center justify-end">
          <Button
            size="xs"
            variant="ghost"
            onClick={() => setRepos(mockArtifactRepos)}
          >
            Reset demo repositories
          </Button>
        </div>
      )}
      <Artifacts
        repos={repos}
        defaultLocation={null}
        onForkRepo={(repo) => {
          const forkName = `${repo.name}-fork`;
          if (!repos.some((r) => r.name === forkName)) {
            setRepos((prev) => [
              ...prev,
              { ...repo, name: forkName, updatedAt: "just now" },
            ]);
          }
          toast.add({
            type: "success",
            title: "Repository forked",
            description: `Created ${repo.namespace ?? "acme"}/${forkName}.`,
          });
        }}
        onDeleteRepo={(repo) => {
          setRepos((prev) => prev.filter((r) => r.name !== repo.name));
          toast.add({
            type: "info",
            title: "Repository deleted",
            description: `Removed ${repo.name} from the demo list.`,
          });
        }}
      />
    </div>
  );
}

function SingleRepoArtifactsDemo() {
  return (
    <div className="grid gap-2">
      <p className="text-xs text-muted-foreground">
        Click inside the browser and press <Kbd>/</Kbd> to jump straight to the fuzzy file finder.
      </p>
      <Artifacts
        repos={[mockArtifactRepos[0]]}
        singleRepo
        defaultLocation={{
          repo: "edge-gateway",
          tab: "code",
          ref: "main",
          file: "src/index.ts",
        }}
      />
    </div>
  );
}

function StandaloneDiffDemo() {
  const [mode, setMode] = React.useState<"unified" | "split">("unified");

  return (
    <ArtifactsDiff
      diffs={standaloneDiffs}
      mode={mode}
      onModeChange={setMode}
    />
  );
}

const doc: ComponentDoc = {
  slug: "artifacts",
  usage: `import { Artifacts, type ArtifactRepo } from "@/components/ui/artifacts";

export function Example({ repos }: { repos: ArtifactRepo[] }) {
  return (
    <Artifacts
      repos={repos}
      defaultLocation={null}
      onForkRepo={(repo) => console.log("Fork", repo.name)}
    />
  );
}`,
  hero: {
    description:
      "Full repository browser block with searchable repo list, file tree, syntax-highlighted code viewer, commit history, unified/split diffs, branch compare, clone popover, fork, and typed-confirm delete.",
    layout: "padded",
    expandable: true,
    code: `import * as React from "react";
import { Artifacts, type ArtifactRepo } from "@/components/ui/artifacts";
import { useToastManager } from "@/components/ui/toast";

export function ArtifactsWorkspace({ initialRepos }: { initialRepos: ArtifactRepo[] }) {
  const toast = useToastManager();
  const [repos, setRepos] = React.useState(initialRepos);

  return (
    <Artifacts
      repos={repos}
      defaultLocation={null}
      onForkRepo={(repo) => {
        const forkName = \`\${repo.name}-fork\`;
        setRepos((prev) => [...prev, { ...repo, name: forkName, updatedAt: "just now" }]);
        toast.add({ type: "success", title: "Repository forked", description: forkName });
      }}
      onDeleteRepo={(repo) => {
        setRepos((prev) => prev.filter((r) => r.name !== repo.name));
        toast.add({ type: "info", title: "Repository deleted", description: repo.name });
      }}
    />
  );
}`,
    render: () => <MultiRepoArtifactsDemo />,
  },
  examples: [
    {
      id: "single-repo-browser",
      title: "Embedded Single-Repository Browser",
      description:
        "Pass singleRepo and an initial defaultLocation to embed a focused code browser without the repository list or back button.",
      layout: "padded",
      expandable: true,
      code: `<Artifacts
  repos={[edgeGatewayRepo]}
  singleRepo
  defaultLocation={{
    repo: "edge-gateway",
    tab: "code",
    ref: "main",
    file: "src/index.ts",
  }}
/>`,
      render: () => <SingleRepoArtifactsDemo />,
    },
    {
      id: "standalone-diff",
      title: "Standalone Diff Viewer (ArtifactsDiff)",
      description:
        "Import ArtifactsDiff directly to display unified or split file diffs inside pull requests, audit logs, or release notes.",
      layout: "padded",
      expandable: true,
      code: `import * as React from "react";
import { ArtifactsDiff, type ArtifactDiffFile } from "@/components/ui/artifacts";

export function CommitDiffPreview({ diffs }: { diffs: ArtifactDiffFile[] }) {
  const [mode, setMode] = React.useState<"unified" | "split">("unified");

  return (
    <ArtifactsDiff
      diffs={diffs}
      mode={mode}
      onModeChange={setMode}
    />
  );
}`,
      render: () => <StandaloneDiffDemo />,
    },
  ],
  exports: ["Artifacts", "ArtifactsDiff"],
  api: [
    {
      name: "Artifacts",
      description:
        "Complete Git and repository browser block supporting both multi-repo workspace navigation and embedded single-repo browsing.",
      props: [
        {
          name: "repos",
          type: "ArtifactRepo[]",
          description:
            "Array of repositories with branches, files, commits, optional cloneUrl, and optional precomputed comparisons keyed by \"base..head\".",
        },
        {
          name: "location",
          type: "ArtifactsLocation",
          description:
            "Controlled navigation state (null for the repository list, or { repo, tab?, ref?, file?, commit? }).",
        },
        {
          name: "defaultLocation",
          type: "ArtifactsLocation",
          default: "null",
          description:
            "Initial uncontrolled location when location is not provided.",
        },
        {
          name: "onLocationChange",
          type: "(location: ArtifactsLocation) => void",
          description:
            "Called whenever the active repository, tab, branch ref, selected file, or inspected commit changes.",
        },
        {
          name: "singleRepo",
          type: "boolean",
          default: "false",
          description:
            "Hides the Back-to-Repos button when embedding a single repository view.",
        },
        {
          name: "onForkRepo",
          type: "(repo: ArtifactRepo) => void",
          description:
            "Renders the Fork button in the repository header and invokes this handler when clicked.",
        },
        {
          name: "onDeleteRepo",
          type: "(repo: ArtifactRepo) => void | Promise<void>",
          description:
            "Renders the Delete action backed by DeleteResourceDialog and invokes this handler after typed confirmation.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the outer container.",
        },
      ],
    },
    {
      name: "ArtifactsDiff",
      description:
        "Standalone unified/split code diff viewer with per-file addition/deletion badges and empty-state fallback.",
      props: [
        {
          name: "diffs",
          type: "ArtifactDiffFile[]",
          description:
            "Changed files with status (\"added\" | \"modified\" | \"deleted\"), additions, deletions, and line-level diff entries.",
        },
        {
          name: "mode",
          type: '"unified" | "split"',
          description: "Controls whether diffs render inline or side-by-side.",
        },
        {
          name: "onModeChange",
          type: '(mode: "unified" | "split") => void',
          description:
            "Called when the user switches between Unified and Split diff views.",
        },
      ],
    },
  ],
  notes: [
    "Pressing / anywhere inside the Code tab focuses the file-tree filter input (ignored when typing inside another input or textarea).",
    "Artifacts composes Kumi primitives—CodeHighlighted, LayerCard, Tabs, Select, Popover, Breadcrumbs, ScrollArea, ClipboardText, InlineCopyText, and DeleteResourceDialog—with zero extra external dependencies.",
    "Empty repositories automatically show an Empty state with copyable git remote add / git push instructions, and empty commit lists or identical branch comparisons show clear empty states.",
    "Click the expand icon on the preview frame to test the full-width file tree and side-by-side split diff layout.",
  ],
};

export default doc;

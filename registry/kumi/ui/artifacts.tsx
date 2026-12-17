"use client";

import * as React from "react";
import {
  ArrowLeftIcon,
  ArrowsLeftRightIcon,
  CodeIcon,
  DownloadSimpleIcon,
  FileCodeIcon,
  FileTextIcon,
  FolderIcon,
  FolderOpenIcon,
  GitBranchIcon,
  GitCommitIcon,
  GitForkIcon,
  MagnifyingGlassIcon,
  TrashIcon,
} from "@phosphor-icons/react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  Breadcrumbs,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import { ClipboardText } from "@/components/ui/clipboard-text";
import { CodeHighlighted, ShikiProvider } from "@/components/ui/code-highlighted";
import { DeleteResourceDialog } from "@/components/ui/delete-resource";
import { Empty } from "@/components/ui/empty";
import { InlineCopyText } from "@/components/ui/inline-copy-text";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import { LayerCard } from "@/components/ui/layer-card";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

/* Types -------------------------------------------------------------------- */

export interface ArtifactFile {
  path: string;
  content: string;
  lang?: string;
}

export interface ArtifactDiffLine {
  type: "context" | "add" | "del";
  oldLine?: number;
  newLine?: number;
  content: string;
}

export interface ArtifactDiffFile {
  path: string;
  status: "added" | "modified" | "deleted";
  additions: number;
  deletions: number;
  lines: ArtifactDiffLine[];
}

export interface ArtifactCommit {
  sha: string;
  message: string;
  author: string;
  isBot?: boolean;
  date: string;
  diffs: ArtifactDiffFile[];
}

export interface ArtifactRepo {
  name: string;
  namespace?: string;
  description?: string;
  visibility?: "public" | "private";
  defaultBranch: string;
  branches: string[];
  updatedAt: string;
  cloneUrl?: string;
  files: ArtifactFile[];
  commits: ArtifactCommit[];
  /** Optional precomputed compare diffs keyed by `"base..head"`. */
  comparisons?: Record<string, ArtifactDiffFile[]>;
}

export type ArtifactsLocation =
  | null
  | {
      repo: string;
      tab?: "code" | "commits" | "compare";
      ref?: string;
      file?: string;
      commit?: string;
    };

export interface ArtifactsProps extends Omit<React.ComponentProps<"div">, "children"> {
  repos: ArtifactRepo[];
  /** Controlled location (`null` = repository list). */
  location?: ArtifactsLocation;
  defaultLocation?: ArtifactsLocation;
  onLocationChange?: (location: ArtifactsLocation) => void;
  /** Hide the Back-to-repos button when embedding a single repository. */
  singleRepo?: boolean;
  onForkRepo?: (repo: ArtifactRepo) => void;
  onDeleteRepo?: (repo: ArtifactRepo) => void | Promise<void>;
}

/* Helpers ------------------------------------------------------------------ */

function inferLang(path: string, explicit?: string): string {
  if (explicit) return explicit;
  const ext = path.split(".").pop()?.toLowerCase() ?? "";
  const map: Record<string, string> = {
    ts: "typescript",
    tsx: "tsx",
    js: "javascript",
    jsx: "jsx",
    json: "json",
    sh: "bash",
    bash: "bash",
    css: "css",
    html: "html",
    md: "markdown",
    yml: "yaml",
    yaml: "yaml",
    sql: "sql",
    toml: "toml",
  };
  return map[ext] ?? "typescript";
}

interface TreeNode {
  name: string;
  path: string;
  type: "dir" | "file";
  children?: TreeNode[];
}

function buildFileTree(files: ArtifactFile[]): TreeNode[] {
  const root: TreeNode[] = [];
  for (const file of files) {
    const parts = file.path.split("/");
    let current = root;
    parts.forEach((part, idx) => {
      const fullPath = parts.slice(0, idx + 1).join("/");
      const isFile = idx === parts.length - 1;
      let node = current.find((n) => n.name === part);
      if (!node) {
        node = {
          name: part,
          path: fullPath,
          type: isFile ? "file" : "dir",
          children: isFile ? undefined : [],
        };
        current.push(node);
      }
      if (node.children) current = node.children;
    });
  }
  const sortNodes = (nodes: TreeNode[]): TreeNode[] =>
    nodes
      .sort((a, b) =>
        a.type === b.type
          ? a.name.localeCompare(b.name)
          : a.type === "dir"
            ? -1
            : 1,
      )
      .map((n) => (n.children ? { ...n, children: sortNodes(n.children) } : n));
  return sortNodes(root);
}

/* Diff Viewer -------------------------------------------------------------- */

function ArtifactsDiff({
  diffs,
  mode,
  onModeChange,
}: {
  diffs: ArtifactDiffFile[];
  mode: "unified" | "split";
  onModeChange: (mode: "unified" | "split") => void;
}) {
  if (diffs.length === 0) {
    return (
      <Empty
        icon={<ArrowsLeftRightIcon aria-hidden />}
        title="No file differences"
        description="The selected refs have identical file contents."
      />
    );
  }

  return (
    <div data-slot="artifacts-diff" className="grid gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">
          Showing {diffs.length} changed{" "}
          {diffs.length === 1 ? "file" : "files"}
        </span>
        <div className="inline-flex rounded-md bg-accent p-0.5 ring-1 ring-border">
          <Button
            type="button"
            size="xs"
            aria-pressed={mode === "unified"}
            variant={mode === "unified" ? "secondary" : "ghost"}
            onClick={() => onModeChange("unified")}
          >
            Unified
          </Button>
          <Button
            type="button"
            size="xs"
            aria-pressed={mode === "split"}
            variant={mode === "split" ? "secondary" : "ghost"}
            onClick={() => onModeChange("split")}
          >
            Split
          </Button>
        </div>
      </div>

      {diffs.map((file) => (
        <LayerCard key={file.path}>
          <LayerCard.Secondary className="justify-between text-xs">
            <span className="flex items-center gap-2 font-mono text-foreground">
              <FileCodeIcon className="size-3.5 text-muted-foreground" aria-hidden />
              {file.path}
              <Badge
                variant={
                  file.status === "added"
                    ? "success"
                    : file.status === "deleted"
                      ? "danger"
                      : "info"
                }
              >
                {file.status}
              </Badge>
            </span>
            <span className="flex items-center gap-2 font-mono tabular-nums">
              <span className="text-success-tint-foreground">
                +{file.additions}
              </span>
              <span className="text-destructive-tint-foreground">
                -{file.deletions}
              </span>
            </span>
          </LayerCard.Secondary>
          <LayerCard.Primary className="gap-0 p-0">
            <div className="overflow-x-auto font-mono text-xs leading-relaxed">
              {mode === "unified" ? (
                <div className="grid min-w-full">
                  {file.lines.map((line, idx) => (
                    <div
                      key={idx}
                      className={cn(
                        "flex px-3 py-0.5 whitespace-pre",
                        line.type === "add" &&
                          "bg-success-tint text-success-tint-foreground",
                        line.type === "del" &&
                          "bg-destructive-tint text-destructive-tint-foreground",
                      )}
                    >
                      <span className="w-8 shrink-0 text-right text-muted-foreground/60 tabular-nums select-none">
                        {line.oldLine ?? ""}
                      </span>
                      <span className="mr-3 w-8 shrink-0 text-right text-muted-foreground/60 tabular-nums select-none">
                        {line.newLine ?? ""}
                      </span>
                      <span className="mr-2 w-3 shrink-0 select-none">
                        {line.type === "add"
                          ? "+"
                          : line.type === "del"
                            ? "-"
                            : " "}
                      </span>
                      <span className="min-w-0 flex-1">{line.content}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid min-w-[540px] grid-cols-2 divide-x divide-border">
                  <div className="grid">
                    {file.lines.map((line, idx) => (
                      <div
                        key={`l-${idx}`}
                        className={cn(
                          "flex min-h-5 px-2.5 py-0.5 whitespace-pre",
                          line.type === "del" &&
                            "bg-destructive-tint text-destructive-tint-foreground",
                          line.type === "add" && "bg-muted/40",
                        )}
                      >
                        <span className="mr-2 w-7 shrink-0 text-right text-muted-foreground/60 tabular-nums select-none">
                          {line.type !== "add" ? (line.oldLine ?? "") : ""}
                        </span>
                        <span className="min-w-0 flex-1 truncate">
                          {line.type !== "add" ? line.content : ""}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="grid">
                    {file.lines.map((line, idx) => (
                      <div
                        key={`r-${idx}`}
                        className={cn(
                          "flex min-h-5 px-2.5 py-0.5 whitespace-pre",
                          line.type === "add" &&
                            "bg-success-tint text-success-tint-foreground",
                          line.type === "del" && "bg-muted/40",
                        )}
                      >
                        <span className="mr-2 w-7 shrink-0 text-right text-muted-foreground/60 tabular-nums select-none">
                          {line.type !== "del" ? (line.newLine ?? "") : ""}
                        </span>
                        <span className="min-w-0 flex-1 truncate">
                          {line.type !== "del" ? line.content : ""}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </LayerCard.Primary>
        </LayerCard>
      ))}
    </div>
  );
}

/* File Tree ---------------------------------------------------------------- */

function FileTreeBranch({
  nodes,
  depth = 0,
  selectedFile,
  openDirs,
  forceExpand = false,
  onToggleDir,
  onSelectFile,
}: {
  nodes: TreeNode[];
  depth?: number;
  selectedFile?: string;
  openDirs: Set<string>;
  forceExpand?: boolean;
  onToggleDir: (path: string) => void;
  onSelectFile: (path: string) => void;
}) {
  return (
    <ul className="grid gap-0.5">
      {nodes.map((node) => {
        const isDir = node.type === "dir";
        const isOpen = forceExpand || openDirs.has(node.path);
        const isSelected = !isDir && selectedFile === node.path;

        return (
          <li key={node.path} className="list-none">
            <button
              type="button"
              aria-expanded={isDir ? isOpen : undefined}
              aria-current={isSelected ? "page" : undefined}
              onClick={() =>
                isDir ? onToggleDir(node.path) : onSelectFile(node.path)
              }
              style={{ paddingLeft: `${depth * 12 + 8}px` }}
              className={cn(
                "flex w-full cursor-pointer items-center gap-1.5 rounded-md py-1 pr-2 text-left text-xs transition-colors outline-none focus-visible:ring-[1.5px] focus-visible:ring-ring/50",
                isSelected
                  ? "bg-accent font-medium text-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {isDir ? (
                isOpen ? (
                  <FolderOpenIcon className="size-3.5 shrink-0" aria-hidden />
                ) : (
                  <FolderIcon className="size-3.5 shrink-0" aria-hidden />
                )
              ) : (
                <FileTextIcon className="size-3.5 shrink-0" aria-hidden />
              )}
              <span className="truncate">{node.name}</span>
            </button>
            {isDir && isOpen && node.children && (
              <FileTreeBranch
                nodes={node.children}
                depth={depth + 1}
                selectedFile={selectedFile}
                openDirs={openDirs}
                forceExpand={forceExpand}
                onToggleDir={onToggleDir}
                onSelectFile={onSelectFile}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}

/* Main Artifacts Block ----------------------------------------------------- */

/**
 * Artifacts (Tier 5 block) — generic, dependency-free Git/repository browser
 * composing kumi primitives (CodeHighlighted, Tabs, Select, Popover,
 * Breadcrumbs, DeleteResourceDialog, ClipboardText, ScrollArea). Works as a
 * full multi-repo mini-app (`defaultLocation={null}`) or embedded single-repo
 * code browser (`singleRepo defaultLocation={{ repo: "..." }}`).
 */
function Artifacts({
  repos,
  location: controlledLocation,
  defaultLocation = null,
  onLocationChange,
  singleRepo = false,
  onForkRepo,
  onDeleteRepo,
  className,
  ...props
}: ArtifactsProps) {
  const [internalLocation, setInternalLocation] =
    React.useState<ArtifactsLocation>(defaultLocation);
  const [repoQuery, setRepoQuery] = React.useState("");
  const [fileQuery, setFileQuery] = React.useState("");
  const [diffMode, setDiffMode] = React.useState<"unified" | "split">("unified");
  const [compareBase, setCompareBase] = React.useState<string>("");
  const [compareHead, setCompareHead] = React.useState<string>("");
  const [openDirs, setOpenDirs] = React.useState<Set<string>>(
    () => new Set(["src", "src/routes", "registry"]),
  );
  const fileSearchRef = React.useRef<HTMLInputElement>(null);

  const location =
    controlledLocation !== undefined ? controlledLocation : internalLocation;

  const setLocation = React.useCallback(
    (next: ArtifactsLocation) => {
      if (controlledLocation === undefined) setInternalLocation(next);
      onLocationChange?.(next);
    },
    [controlledLocation, onLocationChange],
  );

  const activeRepo = React.useMemo(
    () =>
      location ? (repos.find((r) => r.name === location.repo) ?? null) : null,
    [location, repos],
  );

  React.useEffect(() => {
    if (!activeRepo) return;
    setCompareBase(activeRepo.defaultBranch);
    setCompareHead(activeRepo.branches[1] ?? activeRepo.defaultBranch);
  }, [activeRepo]);

  // Press `/` inside the repo browser to focus the fuzzy file finder.
  const handleContainerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const activeTag =
      typeof document !== "undefined" ? document.activeElement?.tagName : undefined;
    if (
      e.key === "/" &&
      activeRepo &&
      (location?.tab ?? "code") === "code" &&
      activeTag !== "INPUT" &&
      activeTag !== "TEXTAREA"
    ) {
      e.preventDefault();
      fileSearchRef.current?.focus();
    }
  };

  const toggleDir = (dir: string) =>
    setOpenDirs((prev) => {
      const next = new Set(prev);
      if (next.has(dir)) next.delete(dir);
      else next.add(dir);
      return next;
    });

  return (
    <ShikiProvider languages={["typescript", "tsx", "json", "bash", "markdown", "css"]}>
      <div
        data-slot="artifacts"
        onKeyDown={handleContainerKeyDown}
        className={cn("grid gap-3", className)}
        {...props}
      >
        {!activeRepo ? (
          /* Repository list view */
          <LayerCard>
            <LayerCard.Secondary className="flex-wrap justify-between gap-2">
              <span className="flex items-center gap-2 text-foreground">
                <CodeIcon className="size-4 text-muted-foreground" aria-hidden />
                Repositories
                <Badge variant="outline">{repos.length}</Badge>
              </span>
              <InputGroup className="w-full sm:w-64">
                <InputGroupAddon>
                  <MagnifyingGlassIcon aria-hidden />
                </InputGroupAddon>
                <InputGroupInput
                  size="sm"
                  value={repoQuery}
                  onChange={(e) => setRepoQuery(e.target.value)}
                  placeholder="Find repository…"
                  aria-label="Find repository"
                />
              </InputGroup>
            </LayerCard.Secondary>
            <LayerCard.Primary className="gap-0 p-0">
              {repos.filter((r) =>
                `${r.namespace ?? ""}/${r.name} ${r.description ?? ""}`
                  .toLowerCase()
                  .includes(repoQuery.trim().toLowerCase()),
              ).length === 0 ? (
                <div className="p-6">
                  <Empty
                    className="border-0 bg-transparent ring-0"
                    icon={<CodeIcon aria-hidden />}
                    title="No matching repositories"
                    description="Try a different search term."
                  />
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {repos
                    .filter((r) =>
                      `${r.namespace ?? ""}/${r.name} ${r.description ?? ""}`
                        .toLowerCase()
                        .includes(repoQuery.trim().toLowerCase()),
                    )
                    .map((repo) => (
                      <div
                        key={repo.name}
                        className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-muted/50"
                      >
                        <div className="grid min-w-0 gap-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setLocation({
                                  repo: repo.name,
                                  tab: "code",
                                  ref: repo.defaultBranch,
                                  file: repo.files[0]?.path,
                                })
                              }
                              className="cursor-pointer font-mono text-sm font-semibold text-info-tint-foreground hover:underline"
                            >
                              {repo.namespace ? `${repo.namespace}/` : ""}
                              {repo.name}
                            </button>
                            <Badge variant="outline">
                              {repo.visibility ?? "private"}
                            </Badge>
                            {repo.files.length === 0 && (
                              <Badge variant="neutral">Empty</Badge>
                            )}
                          </div>
                          {repo.description && (
                            <p className="text-xs text-muted-foreground">
                              {repo.description}
                            </p>
                          )}
                        </div>
                        <div className="flex shrink-0 items-center gap-3 text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1 font-mono">
                            <GitBranchIcon className="size-3.5" aria-hidden />
                            {repo.defaultBranch}
                          </span>
                          <span>{repo.updatedAt}</span>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </LayerCard.Primary>
          </LayerCard>
        ) : (
          /* Repository browser view */
          <RepoBrowserView
            repo={activeRepo}
            location={location!}
            singleRepo={singleRepo}
            fileQuery={fileQuery}
            setFileQuery={setFileQuery}
            fileSearchRef={fileSearchRef}
            openDirs={openDirs}
            onToggleDir={toggleDir}
            diffMode={diffMode}
            setDiffMode={setDiffMode}
            compareBase={compareBase}
            setCompareBase={setCompareBase}
            compareHead={compareHead}
            setCompareHead={setCompareHead}
            onLocationChange={setLocation}
            onForkRepo={onForkRepo}
            onDeleteRepo={onDeleteRepo}
          />
        )}
      </div>
    </ShikiProvider>
  );
}

function RepoBrowserView({
  repo,
  location,
  singleRepo,
  fileQuery,
  setFileQuery,
  fileSearchRef,
  openDirs,
  onToggleDir,
  diffMode,
  setDiffMode,
  compareBase,
  setCompareBase,
  compareHead,
  setCompareHead,
  onLocationChange,
  onForkRepo,
  onDeleteRepo,
}: {
  repo: ArtifactRepo;
  location: NonNullable<ArtifactsLocation>;
  singleRepo: boolean;
  fileQuery: string;
  setFileQuery: (q: string) => void;
  fileSearchRef: React.RefObject<HTMLInputElement | null>;
  openDirs: Set<string>;
  onToggleDir: (path: string) => void;
  diffMode: "unified" | "split";
  setDiffMode: (mode: "unified" | "split") => void;
  compareBase: string;
  setCompareBase: (ref: string) => void;
  compareHead: string;
  setCompareHead: (ref: string) => void;
  onLocationChange: (loc: ArtifactsLocation) => void;
  onForkRepo?: (repo: ArtifactRepo) => void;
  onDeleteRepo?: (repo: ArtifactRepo) => void | Promise<void>;
}) {
  const currentTab = location.tab ?? "code";
  const currentRef = location.ref ?? repo.defaultBranch;
  const selectedFilePath = location.file ?? repo.files[0]?.path;
  const selectedFile = repo.files.find((f) => f.path === selectedFilePath);
  const selectedCommit = repo.commits.find((c) => c.sha === location.commit);

  const filteredFiles = React.useMemo(() => {
    const q = fileQuery.trim().toLowerCase();
    if (!q) return repo.files;
    return repo.files.filter((f) => f.path.toLowerCase().includes(q));
  }, [fileQuery, repo.files]);

  const tree = React.useMemo(
    () => buildFileTree(filteredFiles),
    [filteredFiles],
  );

  const cloneUrl =
    repo.cloneUrl ??
    `https://git.acme.dev/${repo.namespace ?? "acme"}/${repo.name}.git`;

  const compareKey = `${compareBase}..${compareHead}`;
  const compareDiffs =
    repo.comparisons?.[compareKey] ??
    (compareBase !== compareHead ? (repo.commits[0]?.diffs ?? []) : []);

  return (
    <LayerCard>
      <LayerCard.Secondary className="flex-wrap justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {!singleRepo && (
            <Button
              type="button"
              size="xs"
              variant="ghost"
              onClick={() => onLocationChange(null)}
            >
              <ArrowLeftIcon aria-hidden /> Repos
            </Button>
          )}
          <span className="font-mono text-sm font-semibold text-foreground">
            {repo.namespace ? `${repo.namespace}/` : ""}
            {repo.name}
          </span>
          <Badge variant="outline">{repo.visibility ?? "private"}</Badge>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="w-36">
            <Select
              value={currentRef}
              onValueChange={(val) =>
                val &&
                onLocationChange({ ...location, ref: String(val) })
              }
              items={repo.branches.map((b) => ({ value: b, label: b }))}
            >
              <SelectTrigger aria-label="Branch" className="h-7 text-xs">
                <span className="flex items-center gap-1.5 truncate font-mono">
                  <GitBranchIcon className="size-3.5 shrink-0" aria-hidden />
                  <SelectValue />
                </span>
              </SelectTrigger>
              <SelectContent>
                {repo.branches.map((branch) => (
                  <SelectItem key={branch} value={branch}>
                    {branch}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Popover>
            <PopoverTrigger
              render={
                <Button size="xs" variant="primary">
                  <DownloadSimpleIcon aria-hidden /> Clone
                </Button>
              }
            />
            <PopoverContent align="end" className="w-80">
              <div className="grid gap-2.5">
                <PopoverTitle>Clone repository</PopoverTitle>
                <ClipboardText
                  title="HTTPS"
                  text={`git clone ${cloneUrl}`}
                />
              </div>
            </PopoverContent>
          </Popover>

          {onForkRepo && (
            <Button
              type="button"
              size="xs"
              onClick={() => onForkRepo(repo)}
            >
              <GitForkIcon aria-hidden /> Fork
            </Button>
          )}

          {onDeleteRepo && (
            <DeleteResourceDialog
              resourceName={repo.name}
              resourceType="repository"
              onConfirm={async () => {
                await onDeleteRepo(repo);
                onLocationChange(null);
              }}
              trigger={
                <Button
                  type="button"
                  size="xs"
                  variant="secondary-destructive"
                  shape="square"
                  aria-label={`Delete ${repo.name}`}
                >
                  <TrashIcon aria-hidden />
                </Button>
              }
            />
          )}
        </div>
      </LayerCard.Secondary>

      <LayerCard.Primary className="gap-4">
        <Tabs
          value={currentTab}
          onValueChange={(val) =>
            onLocationChange({
              ...location,
              tab: val as "code" | "commits" | "compare",
              commit: undefined,
            })
          }
        >
          <TabsList variant="underline" size="sm">
            <TabsTrigger value="code">
              <CodeIcon aria-hidden /> Code
            </TabsTrigger>
            <TabsTrigger value="commits">
              <GitCommitIcon aria-hidden /> Commits ({repo.commits.length})
            </TabsTrigger>
            <TabsTrigger value="compare">
              <ArrowsLeftRightIcon aria-hidden /> Compare
            </TabsTrigger>
          </TabsList>

          {/* Code Tab */}
          <TabsContent value="code">
            {repo.files.length === 0 ? (
              <Empty
                icon={<CodeIcon aria-hidden />}
                title="Empty repository"
                description="Push your first commit to start browsing files."
              >
                <ClipboardText
                  text={`git remote add origin ${cloneUrl}\ngit push -u origin ${repo.defaultBranch}`}
                />
              </Empty>
            ) : (
              <div className="grid gap-3 lg:grid-cols-[220px_1fr]">
                <div className="grid content-start gap-2">
                  <InputGroup>
                    <InputGroupAddon>
                      <MagnifyingGlassIcon aria-hidden />
                    </InputGroupAddon>
                    <InputGroupInput
                      ref={fileSearchRef}
                      size="xs"
                      value={fileQuery}
                      onChange={(e) => setFileQuery(e.target.value)}
                      placeholder="Find file…"
                      aria-label="Find file"
                    />
                    <InputGroupAddon>
                      <Kbd>/</Kbd>
                    </InputGroupAddon>
                  </InputGroup>

                  <ScrollArea className="max-h-72 rounded-lg bg-elevated p-1.5 ring-1 ring-border">
                    {tree.length === 0 ? (
                      <p className="px-2 py-4 text-center text-xs text-muted-foreground">
                        No matching files
                      </p>
                    ) : (
                      <FileTreeBranch
                        nodes={tree}
                        selectedFile={selectedFile?.path}
                        openDirs={openDirs}
                        forceExpand={Boolean(fileQuery.trim())}
                        onToggleDir={onToggleDir}
                        onSelectFile={(path) =>
                          onLocationChange({ ...location, file: path })
                        }
                      />
                    )}
                  </ScrollArea>
                </div>

                <div className="grid min-w-0 content-start gap-2">
                  {selectedFile && (
                    <>
                      <Breadcrumbs>
                        <BreadcrumbList>
                          <BreadcrumbItem>
                            <BreadcrumbLink
                              href={`#${repo.name}`}
                              onClick={(e) => {
                                e.preventDefault();
                                setFileQuery("");
                              }}
                            >
                              {repo.name}
                            </BreadcrumbLink>
                          </BreadcrumbItem>
                          {selectedFile.path.split("/").map((seg, i, arr) => (
                            <React.Fragment key={`${seg}-${i}`}>
                              <BreadcrumbSeparator />
                              <BreadcrumbItem>
                                {i === arr.length - 1 ? (
                                  <BreadcrumbPage>{seg}</BreadcrumbPage>
                                ) : (
                                  <span>{seg}</span>
                                )}
                              </BreadcrumbItem>
                            </React.Fragment>
                          ))}
                        </BreadcrumbList>
                      </Breadcrumbs>

                      <CodeHighlighted
                        title={selectedFile.path}
                        lang={inferLang(selectedFile.path, selectedFile.lang)}
                        code={selectedFile.content}
                        showLineNumbers
                        showCopyButton
                      />
                    </>
                  )}
                </div>
              </div>
            )}
          </TabsContent>

          {/* Commits Tab */}
          <TabsContent value="commits">
            {selectedCommit ? (
              <div className="grid gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="xs"
                      variant="ghost"
                      onClick={() =>
                        onLocationChange({ ...location, commit: undefined })
                      }
                    >
                      <ArrowLeftIcon aria-hidden /> All commits
                    </Button>
                    <span className="text-sm font-medium text-foreground">
                      {selectedCommit.message}
                    </span>
                  </div>
                  <InlineCopyText text={selectedCommit.sha} />
                </div>
                <ArtifactsDiff
                  diffs={selectedCommit.diffs}
                  mode={diffMode}
                  onModeChange={setDiffMode}
                />
              </div>
            ) : repo.commits.length === 0 ? (
              <Empty
                icon={<GitCommitIcon aria-hidden />}
                title="No commits yet"
                description="Commit history will appear once code is pushed."
              />
            ) : (
              <div className="divide-y divide-border overflow-hidden rounded-lg ring-1 ring-border">
                {repo.commits.map((commit) => (
                  <div
                    key={commit.sha}
                    className="flex flex-wrap items-center justify-between gap-3 bg-card px-3.5 py-2.5 transition-colors hover:bg-muted/50"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Avatar size="sm">
                        <AvatarFallback>
                          {commit.author.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="grid min-w-0 gap-0.5">
                        <button
                          type="button"
                          onClick={() =>
                            onLocationChange({
                              ...location,
                              commit: commit.sha,
                            })
                          }
                          className="cursor-pointer truncate text-left text-sm font-medium text-foreground hover:text-info-tint-foreground hover:underline"
                        >
                          {commit.message}
                        </button>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <span>{commit.author}</span>
                          {commit.isBot && <Badge variant="neutral">bot</Badge>}
                          <span>· {commit.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <InlineCopyText text={commit.sha} />
                      <Button
                        type="button"
                        size="xs"
                        onClick={() =>
                          onLocationChange({
                            ...location,
                            commit: commit.sha,
                          })
                        }
                      >
                        View diff
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Compare Tab */}
          <TabsContent value="compare">
            <div className="grid gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span>Base</span>
                <div className="w-36">
                  <Select
                    value={compareBase}
                    onValueChange={(v) => v && setCompareBase(String(v))}
                    items={repo.branches.map((b) => ({ value: b, label: b }))}
                  >
                    <SelectTrigger aria-label="Base branch" className="h-7 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {repo.branches.map((b) => (
                        <SelectItem key={b} value={b}>
                          {b}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <ArrowsLeftRightIcon className="size-3.5" aria-hidden />
                <span>Compare</span>
                <div className="w-36">
                  <Select
                    value={compareHead}
                    onValueChange={(v) => v && setCompareHead(String(v))}
                    items={repo.branches.map((b) => ({ value: b, label: b }))}
                  >
                    <SelectTrigger aria-label="Compare branch" className="h-7 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {repo.branches.map((b) => (
                        <SelectItem key={b} value={b}>
                          {b}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <ArtifactsDiff
                diffs={compareDiffs}
                mode={diffMode}
                onModeChange={setDiffMode}
              />
            </div>
          </TabsContent>
        </Tabs>
      </LayerCard.Primary>
    </LayerCard>
  );
}

export { Artifacts, ArtifactsDiff };

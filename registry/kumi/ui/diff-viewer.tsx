"use client";

import * as React from "react";
import {
  ArrowsLeftRightIcon,
  CaretDownIcon,
  CaretRightIcon,
  FileCodeIcon,
} from "@phosphor-icons/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/empty";
import { LayerCard } from "@/components/ui/layer-card";
import { cn } from "@/lib/utils";

/* Types -------------------------------------------------------------------- */

export type DiffViewMode = "unified" | "split";

export interface DiffLine {
  type: "context" | "add" | "del" | "hunk";
  oldLine?: number;
  newLine?: number;
  content: string;
}

export interface DiffFile {
  path: string;
  /** Optional previous path for renamed files. */
  oldPath?: string;
  status: "added" | "modified" | "deleted" | "renamed";
  /** Number of added lines (computed from `lines` if omitted). */
  additions?: number;
  /** Number of deleted lines (computed from `lines` if omitted). */
  deletions?: number;
  lines: DiffLine[];
}

export interface DiffViewerProps
  extends Omit<React.ComponentProps<"div">, "children"> {
  /** Changed files to display. */
  files: DiffFile[];
  /** Controlled layout mode (`"unified"` or `"split"`). */
  view?: DiffViewMode;
  /** Initial uncontrolled layout mode. */
  defaultView?: DiffViewMode;
  /** Called when the user switches between unified and split modes. */
  onViewChange?: (view: DiffViewMode) => void;
  /** Show the file count summary and Unified/Split switcher bar. */
  showViewToggle?: boolean;
  /** Allow collapsing and expanding individual file cards. */
  collapsible?: boolean;
  /** File paths that start collapsed. */
  defaultCollapsed?: string[];
  /** Empty-state title when `files` is empty. */
  emptyTitle?: string;
  /** Empty-state description when `files` is empty. */
  emptyDescription?: string;
}

/* Helpers ------------------------------------------------------------------ */

type SplitRow =
  | { kind: "hunk"; content: string }
  | { kind: "pair"; left?: DiffLine; right?: DiffLine };

function buildSplitRows(lines: DiffLine[]): SplitRow[] {
  const rows: SplitRow[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.type === "hunk") {
      rows.push({ kind: "hunk", content: line.content });
      i += 1;
      continue;
    }

    if (line.type === "context") {
      rows.push({ kind: "pair", left: line, right: line });
      i += 1;
      continue;
    }

    // Group consecutive del + add lines side-by-side for aligned split view.
    const dels: DiffLine[] = [];
    const adds: DiffLine[] = [];
    while (i < lines.length && lines[i].type === "del") {
      dels.push(lines[i]);
      i += 1;
    }
    while (i < lines.length && lines[i].type === "add") {
      adds.push(lines[i]);
      i += 1;
    }

    const pairCount = Math.max(dels.length, adds.length);
    for (let k = 0; k < pairCount; k += 1) {
      rows.push({ kind: "pair", left: dels[k], right: adds[k] });
    }
  }

  return rows;
}

function getFileStats(file: DiffFile) {
  const additions =
    file.additions ?? file.lines.filter((line) => line.type === "add").length;
  const deletions =
    file.deletions ?? file.lines.filter((line) => line.type === "del").length;
  return { additions, deletions };
}

function statusBadgeVariant(status: DiffFile["status"]) {
  switch (status) {
    case "added":
      return "success" as const;
    case "deleted":
      return "danger" as const;
    case "renamed":
      return "warning" as const;
    case "modified":
    default:
      return "info" as const;
  }
}

/* DiffViewer --------------------------------------------------------------- */

function DiffViewer({
  files,
  view: controlledView,
  defaultView = "unified",
  onViewChange,
  showViewToggle = true,
  collapsible = true,
  defaultCollapsed = [],
  emptyTitle = "No file differences",
  emptyDescription = "There are no changed lines to display.",
  className,
  ...props
}: DiffViewerProps) {
  const instanceId = React.useId();
  const [internalView, setInternalView] =
    React.useState<DiffViewMode>(defaultView);
  const [collapsedPaths, setCollapsedPaths] = React.useState<Set<string>>(
    () => new Set(defaultCollapsed),
  );

  const view = controlledView ?? internalView;

  const setView = React.useCallback(
    (next: DiffViewMode) => {
      if (controlledView === undefined) {
        setInternalView(next);
      }
      onViewChange?.(next);
    },
    [controlledView, onViewChange],
  );

  const toggleFile = React.useCallback((path: string) => {
    setCollapsedPaths((prev) => {
      const next = new Set(prev);
      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }
      return next;
    });
  }, []);

  if (files.length === 0) {
    return (
      <div
        data-slot="diff-viewer"
        data-view={view}
        data-empty=""
        className={cn("grid gap-3", className)}
        {...props}
      >
        <Empty
          icon={<ArrowsLeftRightIcon aria-hidden />}
          title={emptyTitle}
          description={emptyDescription}
        />
      </div>
    );
  }

  return (
    <div
      data-slot="diff-viewer"
      data-view={view}
      className={cn("grid gap-3", className)}
      {...props}
    >
      {showViewToggle && (
        <div
          data-slot="diff-viewer-header"
          className="flex flex-wrap items-center justify-between gap-2"
        >
          <span className="text-xs text-muted-foreground">
            Showing {files.length} changed{" "}
            {files.length === 1 ? "file" : "files"}
          </span>
          <div
            role="group"
            aria-label="Diff view mode"
            className="inline-flex rounded-md bg-accent p-0.5 ring-1 ring-border"
          >
            <Button
              type="button"
              size="xs"
              aria-pressed={view === "unified"}
              variant={view === "unified" ? "secondary" : "ghost"}
              onClick={() => setView("unified")}
            >
              Unified
            </Button>
            <Button
              type="button"
              size="xs"
              aria-pressed={view === "split"}
              variant={view === "split" ? "secondary" : "ghost"}
              onClick={() => setView("split")}
            >
              Split
            </Button>
          </div>
        </div>
      )}

      {files.map((file, fileIndex) => {
        const isCollapsed = collapsible && collapsedPaths.has(file.path);
        const { additions, deletions } = getFileStats(file);
        const contentId = `${instanceId}-file-${fileIndex}`;
        const splitRows =
          view === "split" && !isCollapsed ? buildSplitRows(file.lines) : null;

        const fileIdentity = (
          <>
            <FileCodeIcon
              className="size-3.5 shrink-0 text-muted-foreground"
              aria-hidden
            />
            <span className="truncate font-mono text-foreground">
              {file.status === "renamed" && file.oldPath
                ? `${file.oldPath} → ${file.path}`
                : file.path}
            </span>
            <Badge variant={statusBadgeVariant(file.status)}>
              {file.status}
            </Badge>
          </>
        );

        return (
          <LayerCard
            key={file.path}
            data-slot="diff-viewer-file"
            data-status={file.status}
            data-collapsed={isCollapsed ? "" : undefined}
          >
            <LayerCard.Secondary
              data-slot="diff-viewer-file-header"
              className="justify-between gap-2 text-xs"
            >
              {collapsible ? (
                <button
                  type="button"
                  aria-expanded={!isCollapsed}
                  aria-controls={contentId}
                  onClick={() => toggleFile(file.path)}
                  className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-sm text-left outline-none focus-visible:ring-[1.5px] focus-visible:ring-ring/50"
                >
                  {isCollapsed ? (
                    <CaretRightIcon
                      className="size-3.5 shrink-0 text-muted-foreground"
                      aria-hidden
                    />
                  ) : (
                    <CaretDownIcon
                      className="size-3.5 shrink-0 text-muted-foreground"
                      aria-hidden
                    />
                  )}
                  {fileIdentity}
                </button>
              ) : (
                <span className="flex min-w-0 flex-1 items-center gap-2">
                  {fileIdentity}
                </span>
              )}

              <span
                data-slot="diff-viewer-stats"
                className="flex shrink-0 items-center gap-1.5 font-mono tabular-nums"
              >
                <Badge variant="success" className="font-mono tabular-nums">
                  {`+${additions}`}
                </Badge>
                <Badge variant="danger" className="font-mono tabular-nums">
                  {`-${deletions}`}
                </Badge>
              </span>
            </LayerCard.Secondary>

            {!isCollapsed && (
              <LayerCard.Primary
                id={contentId}
                data-slot="diff-viewer-content"
                className="gap-0 p-0"
              >
                <div className="overflow-x-auto font-mono text-xs leading-relaxed">
                  {view === "unified" ? (
                    <div
                      data-slot="diff-viewer-unified"
                      className="grid min-w-full"
                    >
                      {file.lines.map((line, idx) =>
                        line.type === "hunk" ? (
                          <div
                            key={idx}
                            data-slot="diff-viewer-hunk"
                            className="flex border-y border-border/60 bg-info-tint px-3 py-1 whitespace-pre text-info-tint-foreground first:border-t-0"
                          >
                            <span className="min-w-0 flex-1">
                              {line.content}
                            </span>
                          </div>
                        ) : (
                          <div
                            key={idx}
                            data-slot="diff-viewer-line"
                            data-line-type={line.type}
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
                            <span
                              className="mr-2 w-3 shrink-0 select-none"
                              aria-hidden
                            >
                              {line.type === "add"
                                ? "+"
                                : line.type === "del"
                                  ? "-"
                                  : " "}
                            </span>
                            <span className="min-w-0 flex-1">
                              {line.content}
                            </span>
                          </div>
                        ),
                      )}
                    </div>
                  ) : (
                    <div
                      data-slot="diff-viewer-split"
                      className="grid min-w-[540px] grid-cols-2"
                    >
                      {splitRows?.map((row, idx) =>
                        row.kind === "hunk" ? (
                          <div
                            key={`h-${idx}`}
                            data-slot="diff-viewer-hunk"
                            className="col-span-2 border-y border-border/60 bg-info-tint px-3 py-1 whitespace-pre text-info-tint-foreground first:border-t-0"
                          >
                            {row.content}
                          </div>
                        ) : (
                          <React.Fragment key={`p-${idx}`}>
                            <div
                              data-slot="diff-viewer-line"
                              data-side="left"
                              data-line-type={row.left?.type ?? "empty"}
                              className={cn(
                                "flex min-h-5 border-r border-border px-2.5 py-0.5 whitespace-pre",
                                row.left?.type === "del" &&
                                  "bg-destructive-tint text-destructive-tint-foreground",
                                !row.left && "bg-muted/40",
                              )}
                            >
                              <span className="mr-2 w-7 shrink-0 text-right text-muted-foreground/60 tabular-nums select-none">
                                {row.left?.oldLine ?? ""}
                              </span>
                              <span
                                className="mr-1.5 w-2.5 shrink-0 select-none"
                                aria-hidden
                              >
                                {row.left?.type === "del" ? "-" : " "}
                              </span>
                              <span className="min-w-0 flex-1 truncate">
                                {row.left?.content ?? ""}
                              </span>
                            </div>
                            <div
                              data-slot="diff-viewer-line"
                              data-side="right"
                              data-line-type={row.right?.type ?? "empty"}
                              className={cn(
                                "flex min-h-5 px-2.5 py-0.5 whitespace-pre",
                                row.right?.type === "add" &&
                                  "bg-success-tint text-success-tint-foreground",
                                !row.right && "bg-muted/40",
                              )}
                            >
                              <span className="mr-2 w-7 shrink-0 text-right text-muted-foreground/60 tabular-nums select-none">
                                {row.right?.newLine ?? ""}
                              </span>
                              <span
                                className="mr-1.5 w-2.5 shrink-0 select-none"
                                aria-hidden
                              >
                                {row.right?.type === "add" ? "+" : " "}
                              </span>
                              <span className="min-w-0 flex-1 truncate">
                                {row.right?.content ?? ""}
                              </span>
                            </div>
                          </React.Fragment>
                        ),
                      )}
                    </div>
                  )}
                </div>
              </LayerCard.Primary>
            )}
          </LayerCard>
        );
      })}
    </div>
  );
}

export { DiffViewer };

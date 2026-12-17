"use client";

import * as React from "react";
import {
  CaretDownIcon,
  CaretRightIcon,
  FileCodeIcon,
  FileTextIcon,
  FolderIcon,
  FolderOpenIcon,
} from "@phosphor-icons/react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/* Types -------------------------------------------------------------------- */

export interface FileTreeItem {
  path: string;
  badge?: string;
  disabled?: boolean;
}

export interface FileTreeNode {
  name: string;
  path: string;
  type: "dir" | "file";
  badge?: string;
  disabled?: boolean;
  children?: FileTreeNode[];
}

export interface FileTreeProps
  extends Omit<React.ComponentProps<"div">, "children" | "onSelect"> {
  /** Flat list of file paths converted into a sorted folder/file tree. */
  items?: FileTreeItem[];
  /** Pre-built hierarchical tree nodes (takes precedence over `items` when provided). */
  nodes?: FileTreeNode[];
  /** Currently selected file path. */
  selectedPath?: string;
  /** Called when a non-disabled file is selected via click or keyboard. */
  onSelect?: (path: string, node: FileTreeNode) => void;
  /** Controlled list of expanded directory paths. */
  expanded?: string[];
  /** Initial expanded directory paths when uncontrolled. */
  defaultExpanded?: string[];
  /** Expand every directory initially when uncontrolled (ignored if `defaultExpanded` is set). */
  defaultExpandAll?: boolean;
  /** Called whenever the set of expanded directories changes. */
  onExpandedChange?: (expanded: string[]) => void;
  /** Optional search query that filters matching files/folders and expands matching branches. */
  filter?: string;
  /** Empty-state text when no files match. */
  emptyMessage?: string;
  /** Accessible label for the `role="tree"` container. */
  "aria-label"?: string;
}

/* Helpers ------------------------------------------------------------------ */

const CODE_EXTENSIONS = new Set([
  "ts",
  "tsx",
  "js",
  "jsx",
  "mjs",
  "cjs",
  "json",
  "css",
  "scss",
  "html",
  "xml",
  "svg",
  "py",
  "go",
  "rs",
  "rb",
  "php",
  "java",
  "kt",
  "swift",
  "c",
  "cpp",
  "h",
  "sh",
  "bash",
  "zsh",
  "sql",
  "yml",
  "yaml",
  "toml",
  "graphql",
]);

function isCodeFile(name: string): boolean {
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  return CODE_EXTENSIONS.has(ext);
}

/**
 * Convert a flat list of file paths into a sorted hierarchical tree
 * (directories before files, alphabetical within each group).
 */
function buildFileTree(items: FileTreeItem[]): FileTreeNode[] {
  const root: FileTreeNode[] = [];

  for (const item of items) {
    const parts = item.path
      .split("/")
      .map((segment) => segment.trim())
      .filter(Boolean);
    if (parts.length === 0) continue;

    let current = root;
    parts.forEach((part, idx) => {
      const fullPath = parts.slice(0, idx + 1).join("/");
      const isFile = idx === parts.length - 1;
      let node = current.find(
        (candidate) => candidate.name === part && candidate.type === (isFile ? "file" : "dir"),
      );
      if (!node) {
        node = {
          name: part,
          path: fullPath,
          type: isFile ? "file" : "dir",
          badge: isFile ? item.badge : undefined,
          disabled: isFile ? item.disabled : undefined,
          children: isFile ? undefined : [],
        };
        current.push(node);
      } else if (isFile) {
        node.badge = item.badge;
        node.disabled = item.disabled;
      }
      if (node.children) {
        current = node.children;
      }
    });
  }

  const sortNodes = (nodes: FileTreeNode[]): FileTreeNode[] =>
    [...nodes]
      .sort((a, b) =>
        a.type === b.type
          ? a.name.localeCompare(b.name)
          : a.type === "dir"
            ? -1
            : 1,
      )
      .map((node) =>
        node.children ? { ...node, children: sortNodes(node.children) } : node,
      );

  return sortNodes(root);
}

function collectDirPaths(nodes: FileTreeNode[]): string[] {
  const dirs: string[] = [];
  const walk = (list: FileTreeNode[]) => {
    for (const node of list) {
      if (node.type === "dir") {
        dirs.push(node.path);
        if (node.children) walk(node.children);
      }
    }
  };
  walk(nodes);
  return dirs;
}

function filterTreeNodes(nodes: FileTreeNode[], query: string): FileTreeNode[] {
  const q = query.trim().toLowerCase();
  if (!q) return nodes;

  const result: FileTreeNode[] = [];
  for (const node of nodes) {
    const selfMatches =
      node.path.toLowerCase().includes(q) ||
      node.name.toLowerCase().includes(q);
    if (node.type === "dir") {
      const filteredChildren = node.children
        ? filterTreeNodes(node.children, q)
        : [];
      if (filteredChildren.length > 0) {
        result.push({ ...node, children: filteredChildren });
      } else if (selfMatches) {
        result.push(node);
      }
    } else if (selfMatches) {
      result.push(node);
    }
  }
  return result;
}

interface VisibleEntry {
  node: FileTreeNode;
  parentPath: string | null;
}

function flattenVisible(
  nodes: FileTreeNode[],
  expandedSet: Set<string>,
  forceExpand: boolean,
  parentPath: string | null = null,
): VisibleEntry[] {
  const entries: VisibleEntry[] = [];
  for (const node of nodes) {
    entries.push({ node, parentPath });
    if (
      node.type === "dir" &&
      (forceExpand || expandedSet.has(node.path)) &&
      node.children?.length
    ) {
      entries.push(
        ...flattenVisible(node.children, expandedSet, forceExpand, node.path),
      );
    }
  }
  return entries;
}

/* FileTree ----------------------------------------------------------------- */

function FileTree({
  items,
  nodes: providedNodes,
  selectedPath,
  onSelect,
  expanded: controlledExpanded,
  defaultExpanded,
  defaultExpandAll = false,
  onExpandedChange,
  filter = "",
  emptyMessage = "No matching files",
  "aria-label": ariaLabel = "File tree",
  className,
  ...props
}: FileTreeProps) {
  const baseNodes = React.useMemo(
    () => providedNodes ?? buildFileTree(items ?? []),
    [providedNodes, items],
  );

  const [internalExpanded, setInternalExpanded] = React.useState<string[]>(
    () => {
      if (defaultExpanded !== undefined) return defaultExpanded;
      if (defaultExpandAll) return collectDirPaths(baseNodes);
      return [];
    },
  );

  const expandedList = controlledExpanded ?? internalExpanded;
  const expandedSet = React.useMemo(
    () => new Set(expandedList),
    [expandedList],
  );

  const setExpanded = React.useCallback(
    (next: string[]) => {
      if (controlledExpanded === undefined) {
        setInternalExpanded(next);
      }
      onExpandedChange?.(next);
    },
    [controlledExpanded, onExpandedChange],
  );

  const toggleDir = React.useCallback(
    (dirPath: string) => {
      const next = new Set(expandedSet);
      if (next.has(dirPath)) {
        next.delete(dirPath);
      } else {
        next.add(dirPath);
      }
      setExpanded(Array.from(next));
    },
    [expandedSet, setExpanded],
  );

  const expandDir = React.useCallback(
    (dirPath: string) => {
      if (expandedSet.has(dirPath)) return;
      setExpanded([...expandedList, dirPath]);
    },
    [expandedList, expandedSet, setExpanded],
  );

  const collapseDir = React.useCallback(
    (dirPath: string) => {
      if (!expandedSet.has(dirPath)) return;
      setExpanded(expandedList.filter((path) => path !== dirPath));
    },
    [expandedList, expandedSet, setExpanded],
  );

  const isFiltering = filter.trim().length > 0;
  const visibleTree = React.useMemo(
    () => filterTreeNodes(baseNodes, filter),
    [baseNodes, filter],
  );

  const visibleEntries = React.useMemo(
    () => flattenVisible(visibleTree, expandedSet, isFiltering),
    [visibleTree, expandedSet, isFiltering],
  );

  const [focusedPath, setFocusedPath] = React.useState<string | null>(
    () => selectedPath ?? visibleEntries[0]?.node.path ?? null,
  );

  const itemRefs = React.useRef<Map<string, HTMLDivElement>>(new Map());

  const activeFocusPath = React.useMemo(() => {
    if (
      focusedPath &&
      visibleEntries.some((entry) => entry.node.path === focusedPath)
    ) {
      return focusedPath;
    }
    if (
      selectedPath &&
      visibleEntries.some((entry) => entry.node.path === selectedPath)
    ) {
      return selectedPath;
    }
    return visibleEntries[0]?.node.path ?? null;
  }, [focusedPath, selectedPath, visibleEntries]);

  const focusNode = React.useCallback((path: string) => {
    setFocusedPath(path);
    const el = itemRefs.current.get(path);
    if (el) {
      el.focus();
    }
  }, []);

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>, node: FileTreeNode) => {
      const currentIdx = visibleEntries.findIndex(
        (entry) => entry.node.path === node.path,
      );
      if (currentIdx === -1) return;

      const isDir = node.type === "dir";
      const isOpen = isFiltering || expandedSet.has(node.path);

      switch (event.key) {
        case "ArrowDown": {
          event.preventDefault();
          const nextEntry = visibleEntries[currentIdx + 1];
          if (nextEntry) focusNode(nextEntry.node.path);
          break;
        }
        case "ArrowUp": {
          event.preventDefault();
          const prevEntry = visibleEntries[currentIdx - 1];
          if (prevEntry) focusNode(prevEntry.node.path);
          break;
        }
        case "ArrowRight": {
          event.preventDefault();
          if (isDir) {
            if (!isOpen) {
              expandDir(node.path);
            } else if (node.children && node.children.length > 0) {
              focusNode(node.children[0].path);
            }
          }
          break;
        }
        case "ArrowLeft": {
          event.preventDefault();
          if (isDir && isOpen && !isFiltering) {
            collapseDir(node.path);
          } else {
            const parentPath = visibleEntries[currentIdx]?.parentPath;
            if (parentPath) focusNode(parentPath);
          }
          break;
        }
        case "Home": {
          event.preventDefault();
          const first = visibleEntries[0];
          if (first) focusNode(first.node.path);
          break;
        }
        case "End": {
          event.preventDefault();
          const last = visibleEntries[visibleEntries.length - 1];
          if (last) focusNode(last.node.path);
          break;
        }
        case "Enter":
        case " ": {
          event.preventDefault();
          if (node.disabled) return;
          if (isDir) {
            toggleDir(node.path);
          } else {
            onSelect?.(node.path, node);
          }
          break;
        }
        default:
          break;
      }
    },
    [
      visibleEntries,
      isFiltering,
      expandedSet,
      focusNode,
      expandDir,
      collapseDir,
      toggleDir,
      onSelect,
    ],
  );

  const renderBranch = (branchNodes: FileTreeNode[], depth: number) =>
    branchNodes.map((node) => {
      const isDir = node.type === "dir";
      const isOpen = isDir && (isFiltering || expandedSet.has(node.path));
      const isSelected = !isDir && selectedPath === node.path;
      const isTabStop = activeFocusPath === node.path;

      return (
        <li key={node.path} role="none" className="list-none">
          <div
            ref={(el) => {
              if (el) {
                itemRefs.current.set(node.path, el);
              } else {
                itemRefs.current.delete(node.path);
              }
            }}
            role="treeitem"
            data-slot="file-tree-item"
            data-type={node.type}
            data-selected={isSelected ? "" : undefined}
            data-expanded={isOpen ? "" : undefined}
            data-disabled={node.disabled ? "" : undefined}
            aria-level={depth + 1}
            aria-expanded={isDir ? isOpen : undefined}
            aria-selected={isSelected}
            aria-disabled={node.disabled || undefined}
            tabIndex={isTabStop ? 0 : -1}
            onClick={() => {
              setFocusedPath(node.path);
              if (node.disabled) return;
              if (isDir) {
                toggleDir(node.path);
              } else {
                onSelect?.(node.path, node);
              }
            }}
            onKeyDown={(event) => handleKeyDown(event, node)}
            style={{ paddingLeft: `${depth * 12 + 8}px` }}
            className={cn(
              "flex w-full items-center gap-1.5 rounded-md py-1 pr-2 text-left text-xs transition-colors outline-none select-none focus-visible:ring-[1.5px] focus-visible:ring-ring/50",
              node.disabled
                ? "cursor-not-allowed text-muted-foreground/50"
                : isSelected
                  ? "cursor-pointer bg-accent font-medium text-foreground"
                  : "cursor-pointer text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {isDir ? (
              isOpen ? (
                <CaretDownIcon className="size-3 shrink-0" aria-hidden />
              ) : (
                <CaretRightIcon className="size-3 shrink-0" aria-hidden />
              )
            ) : (
              <span className="inline-block size-3 shrink-0" aria-hidden />
            )}

            {isDir ? (
              isOpen ? (
                <FolderOpenIcon className="size-3.5 shrink-0" aria-hidden />
              ) : (
                <FolderIcon className="size-3.5 shrink-0" aria-hidden />
              )
            ) : isCodeFile(node.name) ? (
              <FileCodeIcon className="size-3.5 shrink-0" aria-hidden />
            ) : (
              <FileTextIcon className="size-3.5 shrink-0" aria-hidden />
            )}

            <span className="min-w-0 flex-1 truncate">{node.name}</span>

            {node.badge && (
              <Badge
                variant="neutral"
                data-slot="file-tree-badge"
                className="ml-auto px-1 py-0 text-[10px]"
              >
                {node.badge}
              </Badge>
            )}
          </div>

          {isDir && isOpen && node.children && node.children.length > 0 && (
            <ul
              role="group"
              data-slot="file-tree-group"
              className="grid gap-0.5"
            >
              {renderBranch(node.children, depth + 1)}
            </ul>
          )}
        </li>
      );
    });

  return (
    <div
      data-slot="file-tree"
      data-empty={visibleTree.length === 0 ? "" : undefined}
      className={cn("w-full", className)}
      {...props}
    >
      {visibleTree.length === 0 ? (
        <p
          data-slot="file-tree-empty"
          className="px-2 py-4 text-center text-xs text-muted-foreground"
        >
          {emptyMessage}
        </p>
      ) : (
        <ul
          role="tree"
          aria-label={ariaLabel}
          data-slot="file-tree-list"
          className="grid gap-0.5"
        >
          {renderBranch(visibleTree, 0)}
        </ul>
      )}
    </div>
  );
}

export { FileTree, buildFileTree };

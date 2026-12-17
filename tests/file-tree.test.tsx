import * as React from "react";
import { renderToString } from "react-dom/server";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import {
  buildFileTree,
  FileTree,
  type FileTreeItem,
  type FileTreeNode,
} from "@/components/ui/file-tree";

const sampleItems: FileTreeItem[] = [
  { path: "README.md" },
  { path: "src/index.ts", badge: "M" },
  { path: "src/routes/auth.ts" },
  { path: "src/routes/health.ts", badge: "A" },
  { path: "config/secrets.env", disabled: true },
];

describe("FileTree", () => {
  it("builds a sorted folder-first hierarchy via buildFileTree", () => {
    const nodes = buildFileTree(sampleItems);

    expect(nodes.map((n) => `${n.type}:${n.name}`)).toEqual([
      "dir:config",
      "dir:src",
      "file:README.md",
    ]);

    const srcNode = nodes.find((n) => n.name === "src");
    expect(srcNode?.children?.map((n) => `${n.type}:${n.name}`)).toEqual([
      "dir:routes",
      "file:index.ts",
    ]);
    expect(srcNode?.children?.[1]?.badge).toBe("M");

    const configNode = nodes.find((n) => n.name === "config");
    expect(configNode?.children?.[0]?.disabled).toBe(true);
  });

  it("renders cleanly on the server via renderToString", () => {
    const html = renderToString(
      <FileTree
        items={sampleItems}
        defaultExpanded={["src", "src/routes"]}
        selectedPath="src/index.ts"
      />,
    );

    expect(html).toContain('data-slot="file-tree"');
    expect(html).toContain('role="tree"');
    expect(html).toContain('role="treeitem"');
    expect(html).toContain('aria-expanded="true"');
    expect(html).toContain('aria-selected="true"');
    expect(html).toContain("index.ts");
    expect(html).toContain("auth.ts");
  });

  it("toggles folders on click and calls onSelect for non-disabled files", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    const { container } = render(
      <FileTree
        items={sampleItems}
        defaultExpanded={["config"]}
        selectedPath="README.md"
        onSelect={onSelect}
      />,
    );

    const srcItem = screen.getByRole("treeitem", { name: "src" });
    expect(srcItem).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("treeitem", { name: /index\.ts/ })).not.toBeInTheDocument();

    await user.click(srcItem);
    expect(srcItem).toHaveAttribute("aria-expanded", "true");

    const indexItem = screen.getByRole("treeitem", { name: /index\.ts/ });
    await user.click(indexItem);
    expect(onSelect).toHaveBeenCalledWith(
      "src/index.ts",
      expect.objectContaining({ path: "src/index.ts", name: "index.ts", type: "file" }),
    );

    // Disabled items must not fire onSelect
    const secretItem = screen.getByRole("treeitem", { name: "secrets.env" });
    expect(secretItem).toHaveAttribute("aria-disabled", "true");
    await user.click(secretItem);
    expect(onSelect).toHaveBeenCalledTimes(1);

    expect(await axe(container)).toHaveNoViolations();
  });

  it("supports controlled expanded state and defaultExpandAll", async () => {
    const user = userEvent.setup();
    const onExpandedChange = vi.fn();

    const { unmount } = render(
      <FileTree
        items={sampleItems}
        expanded={["src"]}
        onExpandedChange={onExpandedChange}
      />,
    );

    expect(screen.getByRole("treeitem", { name: "src" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(screen.getByRole("treeitem", { name: "routes" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );

    await user.click(screen.getByRole("treeitem", { name: "routes" }));
    expect(onExpandedChange).toHaveBeenCalledWith(["src", "src/routes"]);

    unmount();

    render(<FileTree items={sampleItems} defaultExpandAll />);
    expect(screen.getByRole("treeitem", { name: "src" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(screen.getByRole("treeitem", { name: "routes" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });

  it("filters files by query, auto-expands matches, and shows empty state", () => {
    const { rerender } = render(
      <FileTree items={sampleItems} filter="health" />,
    );

    expect(screen.getByRole("treeitem", { name: "src" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(screen.getByRole("treeitem", { name: "routes" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(screen.getByRole("treeitem", { name: /health\.ts/ })).toBeInTheDocument();
    expect(screen.queryByRole("treeitem", { name: "README.md" })).not.toBeInTheDocument();

    rerender(
      <FileTree
        items={sampleItems}
        filter="does-not-exist"
        emptyMessage="Nothing found"
      />,
    );
    expect(screen.getByText("Nothing found")).toBeInTheDocument();
  });

  it("supports full keyboard navigation (ArrowDown/Up/Right/Left, Enter/Space)", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(<FileTree items={sampleItems} onSelect={onSelect} />);

    // Initial visible items: config (dir), src (dir), README.md (file)
    const configDir = screen.getByRole("treeitem", { name: "config" });
    const srcDir = screen.getByRole("treeitem", { name: "src" });
    const readmeFile = screen.getByRole("treeitem", { name: "README.md" });

    configDir.focus();
    expect(configDir).toHaveFocus();

    // ArrowDown moves to src
    await user.keyboard("{ArrowDown}");
    expect(srcDir).toHaveFocus();

    // ArrowRight on collapsed dir expands it without moving focus
    await user.keyboard("{ArrowRight}");
    expect(srcDir).toHaveAttribute("aria-expanded", "true");
    expect(srcDir).toHaveFocus();

    // ArrowRight on expanded dir moves focus to first child (routes)
    await user.keyboard("{ArrowRight}");
    const routesDir = screen.getByRole("treeitem", { name: "routes" });
    expect(routesDir).toHaveFocus();

    // ArrowDown moves to index.ts
    await user.keyboard("{ArrowDown}");
    const indexFile = screen.getByRole("treeitem", { name: /index\.ts/ });
    expect(indexFile).toHaveFocus();

    // Enter selects the focused file
    await user.keyboard("{Enter}");
    expect(onSelect).toHaveBeenCalledWith(
      "src/index.ts",
      expect.objectContaining({ path: "src/index.ts" }),
    );

    // ArrowLeft on a file moves focus to its parent directory (src)
    await user.keyboard("{ArrowLeft}");
    expect(srcDir).toHaveFocus();

    // ArrowLeft on an expanded dir collapses it
    await user.keyboard("{ArrowLeft}");
    expect(srcDir).toHaveAttribute("aria-expanded", "false");
    expect(srcDir).toHaveFocus();

    // ArrowDown moves to README.md, Space selects it
    await user.keyboard("{ArrowDown}");
    expect(readmeFile).toHaveFocus();
    await user.keyboard(" ");
    expect(onSelect).toHaveBeenCalledWith(
      "README.md",
      expect.objectContaining({ path: "README.md" }),
    );

    // ArrowUp moves back to src
    await user.keyboard("{ArrowUp}");
    expect(srcDir).toHaveFocus();
  });

  it("accepts pre-built nodes and passes axe", async () => {
    const customNodes: FileTreeNode[] = [
      {
        name: "packages",
        path: "packages",
        type: "dir",
        children: [
          { name: "core.ts", path: "packages/core.ts", type: "file", badge: "TS" },
        ],
      },
    ];

    const { container } = render(
      <FileTree
        nodes={customNodes}
        defaultExpandAll
        selectedPath="packages/core.ts"
      />,
    );

    expect(screen.getByRole("treeitem", { name: /core\.ts/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

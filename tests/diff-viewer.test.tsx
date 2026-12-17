import * as React from "react";
import { renderToString } from "react-dom/server";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import {
  DiffViewer,
  type DiffFile,
  type DiffViewMode,
} from "@/components/ui/diff-viewer";

const sampleFiles: DiffFile[] = [
  {
    path: "src/index.ts",
    status: "modified",
    lines: [
      { type: "hunk", content: "@@ -1,3 +1,4 @@" },
      { type: "context", oldLine: 1, newLine: 1, content: "export const name = 'kumi';" },
      { type: "del", oldLine: 2, content: "export const version = '0.9.0';" },
      { type: "add", newLine: 2, content: "export const version = '1.0.0';" },
      { type: "add", newLine: 3, content: "export const ready = true;" },
    ],
  },
  {
    path: "src/config/edge.ts",
    oldPath: "src/config/worker.ts",
    status: "renamed",
    additions: 1,
    deletions: 1,
    lines: [
      { type: "del", oldLine: 1, content: "export const target = 'worker';" },
      { type: "add", newLine: 1, content: "export const target = 'edge';" },
    ],
  },
  {
    path: "src/legacy.ts",
    status: "deleted",
    lines: [
      { type: "del", oldLine: 1, content: "export const deprecated = true;" },
    ],
  },
  {
    path: "src/health.ts",
    status: "added",
    lines: [
      { type: "add", newLine: 1, content: "export const ok = () => true;" },
    ],
  },
];

describe("DiffViewer", () => {
  it("renders cleanly on the server via renderToString", () => {
    const html = renderToString(<DiffViewer files={sampleFiles} />);

    expect(html).toContain('data-slot="diff-viewer"');
    expect(html).toContain('data-view="unified"');
    expect(html).toContain('data-slot="diff-viewer-hunk"');
    expect(html).toContain("@@ -1,3 +1,4 @@");
    expect(html).toContain("src/index.ts");
    expect(html).toContain("src/config/worker.ts → src/config/edge.ts");
    expect(html).toContain("+2");
    expect(html).toContain("-1");
  });

  it("switches between unified and split view modes (uncontrolled and controlled)", async () => {
    const user = userEvent.setup();
    const onViewChange = vi.fn();

    const { container } = render(
      <DiffViewer files={[sampleFiles[0]]} onViewChange={onViewChange} />,
    );

    const root = container.querySelector('[data-slot="diff-viewer"]');
    expect(root).toHaveAttribute("data-view", "unified");
    expect(container.querySelector('[data-slot="diff-viewer-unified"]')).toBeInTheDocument();

    const unifiedBtn = screen.getByRole("button", { name: "Unified" });
    const splitBtn = screen.getByRole("button", { name: "Split" });
    expect(unifiedBtn).toHaveAttribute("aria-pressed", "true");
    expect(splitBtn).toHaveAttribute("aria-pressed", "false");

    await user.click(splitBtn);

    expect(onViewChange).toHaveBeenCalledWith("split");
    expect(root).toHaveAttribute("data-view", "split");
    expect(splitBtn).toHaveAttribute("aria-pressed", "true");
    expect(container.querySelector('[data-slot="diff-viewer-split"]')).toBeInTheDocument();
    expect(container.querySelector('[data-slot="diff-viewer-hunk"]')).toBeInTheDocument();

    expect(await axe(container)).toHaveNoViolations();
  });

  it("supports controlled view mode", async () => {
    const user = userEvent.setup();

    function ControlledWrapper() {
      const [view, setView] = React.useState<DiffViewMode>("split");
      return (
        <DiffViewer
          files={[sampleFiles[0]]}
          view={view}
          onViewChange={setView}
        />
      );
    }

    const { container } = render(<ControlledWrapper />);
    expect(container.querySelector('[data-slot="diff-viewer"]')).toHaveAttribute(
      "data-view",
      "split",
    );

    await user.click(screen.getByRole("button", { name: "Unified" }));
    expect(container.querySelector('[data-slot="diff-viewer"]')).toHaveAttribute(
      "data-view",
      "unified",
    );
  });

  it("collapses and expands individual file diffs and honors defaultCollapsed", async () => {
    const user = userEvent.setup();

    const { container } = render(
      <DiffViewer
        files={[sampleFiles[0], sampleFiles[2]]}
        defaultCollapsed={["src/legacy.ts"]}
      />,
    );

    const indexToggle = screen.getByRole("button", { name: /src\/index\.ts/i });
    const legacyToggle = screen.getByRole("button", { name: /src\/legacy\.ts/i });

    expect(indexToggle).toHaveAttribute("aria-expanded", "true");
    expect(legacyToggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("export const ready = true;")).toBeInTheDocument();
    expect(screen.queryByText("export const deprecated = true;")).not.toBeInTheDocument();

    await user.click(indexToggle);
    expect(indexToggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("export const ready = true;")).not.toBeInTheDocument();

    await user.click(legacyToggle);
    expect(legacyToggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("export const deprecated = true;")).toBeInTheDocument();

    expect(await axe(container)).toHaveNoViolations();
  });

  it("renders empty state cleanly and passes axe", async () => {
    const { container } = render(
      <DiffViewer
        files={[]}
        emptyTitle="Clean working tree"
        emptyDescription="No modified files between refs."
      />,
    );

    expect(container.querySelector('[data-slot="diff-viewer"]')).toHaveAttribute(
      "data-empty",
      "",
    );
    expect(screen.getByText("Clean working tree")).toBeInTheDocument();
    expect(screen.getByText("No modified files between refs.")).toBeInTheDocument();

    expect(await axe(container)).toHaveNoViolations();
  });

  it("passes axe across all file statuses in unified mode", async () => {
    const { container } = render(<DiffViewer files={sampleFiles} />);

    expect(screen.getByText("modified")).toBeInTheDocument();
    expect(screen.getByText("renamed")).toBeInTheDocument();
    expect(screen.getByText("deleted")).toBeInTheDocument();
    expect(screen.getByText("added")).toBeInTheDocument();

    expect(await axe(container)).toHaveNoViolations();
  });
});

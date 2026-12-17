import * as React from "react";
import { renderToString } from "react-dom/server";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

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

function DemoContextMenu({
  onRename = vi.fn(),
  onDelete = vi.fn(),
}: {
  onRename?: () => void;
  onDelete?: () => void;
}) {
  const [showGrid, setShowGrid] = React.useState(true);
  const [density, setDensity] = React.useState("compact");

  return (
    <div>
      <ContextMenu>
        <ContextMenuTrigger data-testid="context-trigger">
          Right-click target
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuLabel>Workspace</ContextMenuLabel>
          <ContextMenuGroup>
            <ContextMenuItem onClick={onRename}>
              Rename
              <ContextMenuShortcut>⌘R</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuCheckboxItem
              checked={showGrid}
              onCheckedChange={setShowGrid}
            >
              Show grid
            </ContextMenuCheckboxItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuRadioGroup value={density} onValueChange={setDensity}>
            <ContextMenuRadioItem value="compact">Compact</ContextMenuRadioItem>
            <ContextMenuRadioItem value="comfortable">
              Comfortable
            </ContextMenuRadioItem>
          </ContextMenuRadioGroup>
          <ContextMenuSeparator />
          <ContextMenuSub>
            <ContextMenuSubTrigger>Export</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem>JSON</ContextMenuItem>
              <ContextMenuItem>YAML</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
          <ContextMenuSeparator />
          <ContextMenuItem variant="danger" onClick={onDelete}>
            Delete
            <ContextMenuShortcut>⌫</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>

      <output data-testid="state-readout">
        grid={String(showGrid)} density={density}
      </output>
    </div>
  );
}

describe("ContextMenu", () => {
  it("renders cleanly with SSR (renderToString)", () => {
    const html = renderToString(<DemoContextMenu />);
    expect(html).toContain("Right-click target");
    expect(html).toContain('data-slot="context-menu-trigger"');
  });

  it("opens on contextmenu event, invokes item onClick, and sets data-variant='danger'", async () => {
    const user = userEvent.setup();
    const onRename = vi.fn();
    const onDelete = vi.fn();

    render(<DemoContextMenu onRename={onRename} onDelete={onDelete} />);

    const trigger = screen.getByTestId("context-trigger");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();

    fireEvent.contextMenu(trigger, { clientX: 120, clientY: 80 });

    const menu = await screen.findByRole("menu");
    expect(menu).toBeInTheDocument();
    expect(menu).toHaveAttribute("data-slot", "context-menu-content");

    const deleteItem = screen.getByRole("menuitem", { name: /Delete/i });
    expect(deleteItem).toHaveAttribute("data-slot", "context-menu-item");
    expect(deleteItem).toHaveAttribute("data-variant", "danger");

    const renameItem = screen.getByRole("menuitem", { name: /Rename/i });
    expect(renameItem).toHaveAttribute("data-variant", "default");
    expect(screen.getByText("⌘R")).toHaveAttribute(
      "data-slot",
      "context-menu-shortcut",
    );

    await user.click(renameItem);
    expect(onRename).toHaveBeenCalledTimes(1);

    await waitFor(() => {
      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    });

    fireEvent.contextMenu(trigger, { clientX: 120, clientY: 80 });
    const reopenedDelete = await screen.findByRole("menuitem", {
      name: /Delete/i,
    });
    await user.click(reopenedDelete);
    expect(onDelete).toHaveBeenCalledTimes(1);
  });

  it("toggles checkbox items and updates radio group selection", async () => {
    const user = userEvent.setup();
    render(<DemoContextMenu />);

    const trigger = screen.getByTestId("context-trigger");
    expect(screen.getByTestId("state-readout")).toHaveTextContent(
      "grid=true density=compact",
    );

    fireEvent.contextMenu(trigger, { clientX: 100, clientY: 100 });
    const checkboxItem = await screen.findByRole("menuitemcheckbox", {
      name: "Show grid",
    });
    expect(checkboxItem).toHaveAttribute("aria-checked", "true");
    expect(checkboxItem).toHaveAttribute(
      "data-slot",
      "context-menu-checkbox-item",
    );

    await user.click(checkboxItem);
    expect(screen.getByTestId("state-readout")).toHaveTextContent(
      "grid=false density=compact",
    );

    fireEvent.contextMenu(trigger, { clientX: 100, clientY: 100 });
    const comfortableRadio = await screen.findByRole("menuitemradio", {
      name: "Comfortable",
    });
    expect(comfortableRadio).toHaveAttribute("aria-checked", "false");
    expect(comfortableRadio).toHaveAttribute(
      "data-slot",
      "context-menu-radio-item",
    );

    await user.click(comfortableRadio);
    expect(screen.getByTestId("state-readout")).toHaveTextContent(
      "grid=false density=comfortable",
    );

    fireEvent.contextMenu(trigger, { clientX: 100, clientY: 100 });
    expect(
      await screen.findByRole("menuitemradio", { name: "Comfortable" }),
    ).toHaveAttribute("aria-checked", "true");
  });

  it("passes axe accessibility checks when closed and when open", async () => {
    const { container, baseElement } = render(<DemoContextMenu />);

    expect(await axe(container)).toHaveNoViolations();

    fireEvent.contextMenu(screen.getByTestId("context-trigger"), {
      clientX: 140,
      clientY: 90,
    });

    const menu = await screen.findByRole("menu");
    expect(screen.getByText("Workspace")).toHaveAttribute(
      "data-slot",
      "context-menu-label",
    );
    expect(screen.getByRole("menuitem", { name: "Export" })).toHaveAttribute(
      "data-slot",
      "context-menu-sub-trigger",
    );
    expect(screen.getAllByRole("separator")[0]).toHaveAttribute(
      "data-slot",
      "context-menu-separator",
    );

    expect(await axe(container)).toHaveNoViolations();
    expect(await axe(menu)).toHaveNoViolations();
    expect(
      await axe(baseElement, { rules: { region: { enabled: false } } }),
    ).toHaveNoViolations();
  });
});

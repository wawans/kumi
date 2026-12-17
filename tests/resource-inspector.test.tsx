import * as React from "react";
import { renderToString } from "react-dom/server";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import {
  DEFAULT_INSPECTOR_RESOURCES,
  ResourceInspector,
} from "@/components/ui/resource-inspector";

describe("ResourceInspector", () => {
  it("renders cleanly on the server via renderToString", () => {
    const html = renderToString(<ResourceInspector />);

    expect(html).toContain('data-slot="resource-inspector"');
    expect(html).toContain("Production Resources");
    expect(html).toContain("edge-api-gateway");
    expect(html).toContain("billing-postgres-primary");
  });

  it("filters resources by search query and supports empty state recovery", async () => {
    const user = userEvent.setup();
    const { container } = render(<ResourceInspector />);

    const searchInput = screen.getByRole("textbox", {
      name: "Filter resources",
    });

    await user.type(searchInput, "billing");
    expect(screen.getByText("billing-postgres-primary")).toBeInTheDocument();
    expect(screen.queryByText("edge-api-gateway")).not.toBeInTheDocument();
    expect(screen.queryByText("webhook-dispatcher")).not.toBeInTheDocument();

    await user.clear(searchInput);
    await user.type(searchInput, "nonexistent-resource");
    expect(screen.getByText("No matching resources")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reset filter" }));
    expect(screen.getByText("edge-api-gateway")).toBeInTheDocument();
    expect(screen.getByText("billing-postgres-primary")).toBeInTheDocument();

    expect(await axe(container)).toHaveNoViolations();
  });

  it("opens Sheet drawer when clicking a row, switches Overview/Config/Diff tabs, and closes cleanly", async () => {
    const user = userEvent.setup();
    const onSelectedIdChange = vi.fn();
    const onPrimaryAction = vi.fn();

    render(
      <ResourceInspector
        onSelectedIdChange={onSelectedIdChange}
        onPrimaryAction={onPrimaryAction}
        primaryActionLabel="Redeploy"
      />,
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    // Click a resource row to open the Sheet drawer
    await user.click(screen.getByText("edge-api-gateway"));

    const dialog = await screen.findByRole("dialog");
    expect(dialog).toBeVisible();
    expect(onSelectedIdChange).toHaveBeenCalledWith(
      DEFAULT_INSPECTOR_RESOURCES[0].id,
    );

    const drawer = within(dialog);

    // Overview tab metadata: copyable ID, status badge, region, updated timestamp
    expect(drawer.getByText("res-gw-01f8a")).toBeInTheDocument();
    expect(
      drawer.getByRole("button", { name: "Copy res-gw-01f8a" }),
    ).toBeInTheDocument();
    expect(drawer.getAllByText("Healthy").length).toBeGreaterThan(0);
    expect(drawer.getByText("global-edge")).toBeInTheDocument();
    expect(drawer.getByText("2m ago")).toBeInTheDocument();

    // Verify axe clean while Sheet is open on Overview tab
    expect(await axe(document.body)).toHaveNoViolations();

    // Switch to Config tab and verify CodeHighlighted renders config
    await user.click(drawer.getByRole("tab", { name: /config/i }));
    expect(drawer.getByText("gateway.config.json")).toBeInTheDocument();
    expect(
      dialog.querySelector('[data-slot="code-highlighted"]'),
    ).toBeInTheDocument();
    expect(dialog.textContent).toContain('"timeoutMs": 5000');

    // Switch to Diff tab and verify DiffViewer renders latest change
    await user.click(drawer.getByRole("tab", { name: /diff/i }));
    expect(
      dialog.querySelector('[data-slot="diff-viewer"]'),
    ).toBeInTheDocument();
    expect(dialog.textContent).toContain('"requestsPerMinute": 12000,');

    // Trigger optional primary action
    await user.click(drawer.getByRole("button", { name: "Redeploy" }));
    expect(onPrimaryAction).toHaveBeenCalledWith(
      DEFAULT_INSPECTOR_RESOURCES[0],
    );

    // Close via footer Close button
    await user.click(drawer.getByRole("button", { name: "Close" }));
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
    expect(onSelectedIdChange).toHaveBeenLastCalledWith(null);

    // Reopen via explicit Inspect button and close via Escape
    await user.click(
      screen.getByRole("button", { name: "Inspect webhook-dispatcher" }),
    );
    const secondDialog = await screen.findByRole("dialog");
    expect(within(secondDialog).getByText("res-wk-03d4e")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  it("passes axe accessibility check in default closed state", async () => {
    const { container } = render(<ResourceInspector />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

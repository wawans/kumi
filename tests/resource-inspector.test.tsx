import * as React from "react";
import { renderToString } from "react-dom/server";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import {
  ResourceInspector,
  type InspectorResource,
} from "@/components/ui/resource-inspector";

const TEST_RESOURCES: InspectorResource[] = [
  {
    id: "res-gw-01f8a",
    name: "edge-api-gateway",
    kind: "Gateway",
    status: "healthy",
    region: "global-edge",
    updatedAt: "2m ago",
    owner: "platform-core",
    description: "Primary TLS termination and rate-limiting ingress.",
    metrics: [
      { label: "Requests / min", value: "148.2k" },
      { label: "P95 latency", value: "14 ms" },
    ],
    configLang: "json",
    configFilename: "gateway.config.json",
    config: `{
  "service": "edge-api-gateway",
  "timeoutMs": 5000
}`,
    revisionSummary: "rev #48 · Raised edge timeout budget",
    diff: [
      {
        path: "gateway.config.json",
        status: "modified",
        lines: [
          { type: "hunk", content: "@@ -1,3 +1,3 @@" },
          { type: "del", oldLine: 2, content: '  "timeoutMs": 3000' },
          { type: "add", newLine: 2, content: '  "timeoutMs": 5000' },
        ],
      },
    ],
  },
  {
    id: "res-db-02b9c",
    name: "billing-postgres-primary",
    kind: "Database",
    status: "healthy",
    region: "us-east-1",
    updatedAt: "14m ago",
    config: "engine: postgres-17",
    configLang: "yaml",
    diff: [],
  },
  {
    id: "res-wk-03d4e",
    name: "webhook-dispatcher",
    kind: "Worker",
    status: "degraded",
    region: "eu-west-1",
    updatedAt: "38m ago",
  },
];

describe("ResourceInspector", () => {
  it("renders cleanly on the server via renderToString with provided resources and empty default", () => {
    const html = renderToString(
      <ResourceInspector
        title="Production Resources"
        resources={TEST_RESOURCES}
      />,
    );

    expect(html).toContain('data-slot="resource-inspector"');
    expect(html).toContain("Production Resources");
    expect(html).toContain("edge-api-gateway");
    expect(html).toContain("billing-postgres-primary");

    const emptyHtml = renderToString(<ResourceInspector />);
    expect(emptyHtml).toContain("No resources yet");
  });

  it("filters resources by search query and supports empty state recovery", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <ResourceInspector resources={TEST_RESOURCES} />,
    );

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
        resources={TEST_RESOURCES}
        onSelectedIdChange={onSelectedIdChange}
        onPrimaryAction={onPrimaryAction}
        primaryActionLabel="Redeploy"
      />,
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByText("edge-api-gateway"));

    const dialog = await screen.findByRole("dialog");
    expect(dialog).toBeVisible();
    expect(onSelectedIdChange).toHaveBeenCalledWith(TEST_RESOURCES[0].id);

    const drawer = within(dialog);

    expect(drawer.getByText("res-gw-01f8a")).toBeInTheDocument();
    expect(
      drawer.getByRole("button", { name: "Copy res-gw-01f8a" }),
    ).toBeInTheDocument();
    expect(drawer.getAllByText("Healthy").length).toBeGreaterThan(0);
    expect(drawer.getByText("global-edge")).toBeInTheDocument();
    expect(drawer.getByText("2m ago")).toBeInTheDocument();

    expect(await axe(document.body)).toHaveNoViolations();

    await user.click(drawer.getByRole("tab", { name: /config/i }));
    expect(drawer.getByText("gateway.config.json")).toBeInTheDocument();
    expect(
      dialog.querySelector('[data-slot="code-highlighted"]'),
    ).toBeInTheDocument();
    expect(dialog.textContent).toContain('"timeoutMs": 5000');

    await user.click(drawer.getByRole("tab", { name: /diff/i }));
    expect(
      dialog.querySelector('[data-slot="diff-viewer"]'),
    ).toBeInTheDocument();
    expect(dialog.textContent).toContain('"timeoutMs": 5000');

    await user.click(drawer.getByRole("button", { name: "Redeploy" }));
    expect(onPrimaryAction).toHaveBeenCalledWith(TEST_RESOURCES[0]);

    await user.click(drawer.getByRole("button", { name: "Close" }));
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
    expect(onSelectedIdChange).toHaveBeenLastCalledWith(null);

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

  it("supports custom drawer details via renderDetails", async () => {
    const user = userEvent.setup();

    render(
      <ResourceInspector
        resources={TEST_RESOURCES}
        renderDetails={(resource) => (
          <div data-testid="custom-drawer-body">Custom panel: {resource.id}</div>
        )}
      />,
    );

    await user.click(screen.getByText("edge-api-gateway"));
    expect(await screen.findByTestId("custom-drawer-body")).toHaveTextContent(
      "Custom panel: res-gw-01f8a",
    );
  });

  it("passes axe accessibility check in default closed state", async () => {
    const { container } = render(
      <ResourceInspector resources={TEST_RESOURCES} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

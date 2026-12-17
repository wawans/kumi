import * as React from "react";
import { renderToString } from "react-dom/server";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import {
  ConsoleShell,
  DEFAULT_CONSOLE_DEPLOYMENTS,
  DEFAULT_CONSOLE_KPIS,
  DEFAULT_CONSOLE_TRAFFIC,
} from "@/components/ui/console-shell";

describe("ConsoleShell", () => {
  it("renders cleanly on the server via renderToString", () => {
    const html = renderToString(
      <ConsoleShell
        workspaceName="acme-cloud"
        environment="Production"
        kpis={DEFAULT_CONSOLE_KPIS}
        traffic={DEFAULT_CONSOLE_TRAFFIC}
        deployments={DEFAULT_CONSOLE_DEPLOYMENTS}
      />,
    );

    expect(html).toContain('data-slot="console-shell"');
    expect(html).toContain("acme-cloud");
    expect(html).toContain("Requests (24h)");
    expect(html).toContain("1.48M");
    expect(html).toContain("api-gateway");
  });

  it("supports embedded showcase mode without min-h-svh", () => {
    const { container } = render(<ConsoleShell embedded />);
    const root = container.querySelector('[data-slot="console-shell"]');

    expect(root).toHaveAttribute("data-embedded", "true");
    expect(root?.className).not.toContain("min-h-svh");
  });

  it("updates the active view when clicking sidebar navigation items", async () => {
    const user = userEvent.setup();
    const onActiveViewChange = vi.fn();

    const { container } = render(
      <ConsoleShell embedded onActiveViewChange={onActiveViewChange} />,
    );

    const nav = screen.getByRole("navigation", { name: "Console navigation" });
    const overviewBtn = within(nav).getByRole("button", { name: "Overview" });
    const deploymentsBtn = within(nav).getByRole("button", {
      name: "Deployments",
    });
    const analyticsBtn = within(nav).getByRole("button", { name: "Analytics" });

    expect(overviewBtn).toHaveAttribute("aria-current", "page");
    expect(
      container.querySelector('[data-slot="console-shell"]'),
    ).toHaveAttribute("data-view", "overview");

    await user.click(deploymentsBtn);
    expect(onActiveViewChange).toHaveBeenCalledWith("deployments");
    expect(deploymentsBtn).toHaveAttribute("aria-current", "page");
    expect(
      screen.getByRole("heading", { level: 1, name: /Deployments/i }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("region", { name: "Key metrics" }),
    ).not.toBeInTheDocument();

    await user.click(analyticsBtn);
    expect(onActiveViewChange).toHaveBeenCalledWith("analytics");
    expect(
      screen.getByRole("heading", { level: 1, name: /Analytics/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "Key metrics" }),
    ).toBeInTheDocument();
  });

  it("opens the Command Palette and navigates via quick jump", async () => {
    const user = userEvent.setup();

    render(<ConsoleShell embedded />);

    const trigger = screen.getByRole("button", { name: /Quick jump/i });
    await user.click(trigger);

    const dialog = await screen.findByRole("dialog", {
      name: "Console Command Palette",
    });
    expect(dialog).toBeInTheDocument();

    const input = within(dialog).getByPlaceholderText(
      "Jump to view or run an action…",
    );
    await user.type(input, "Domains");

    const domainsOption = await within(dialog).findByText("Go to Domains");
    await user.click(domainsOption);

    expect(
      screen.getByRole("heading", { level: 1, name: /Domains/i }),
    ).toBeInTheDocument();
  });

  it("filters deployment rows via DataTable search", async () => {
    const user = userEvent.setup();

    render(<ConsoleShell embedded />);

    const searchInput = screen.getByRole("textbox", {
      name: "Filter deployments…",
    });

    expect(screen.getByText("api-gateway")).toBeInTheDocument();
    expect(screen.getByText("billing-webhooks")).toBeInTheDocument();

    await user.type(searchInput, "billing");

    expect(screen.getByText("billing-webhooks")).toBeInTheDocument();
    expect(screen.queryByText("api-gateway")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Clear search" }));
    expect(screen.getByText("api-gateway")).toBeInTheDocument();
  });

  it("appends a new deployment row when clicking Deploy release", async () => {
    const user = userEvent.setup();

    render(<ConsoleShell embedded />);

    expect(screen.queryByText("Just now")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Deploy release" }));
    expect(screen.getByText("Just now")).toBeInTheDocument();
  });

  it("has zero axe accessibility violations", async () => {
    const { container } = render(<ConsoleShell embedded />);

    expect(await axe(container)).toHaveNoViolations();
  });
});

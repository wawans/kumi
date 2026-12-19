import * as React from "react";
import { renderToString } from "react-dom/server";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import {
  ConsoleShell,
  type ConsoleNavGroup,
  type ConsoleNavItem,
} from "@/components/ui/console-shell";

const TEST_NAV_GROUPS: ConsoleNavGroup[] = [
  {
    label: "Platform",
    items: [
      { id: "overview", label: "Overview", shortcut: "G O" },
      { id: "deployments", label: "Deployments", badge: "6", shortcut: "G D" },
      { id: "analytics", label: "Analytics", shortcut: "G A" },
    ],
  },
  {
    label: "Operations",
    items: [
      { id: "domains", label: "Domains", shortcut: "G M" },
      { id: "logs", label: "Runtime Logs", shortcut: "G L" },
    ],
  },
];

const TEST_FOOTER_ITEMS: ConsoleNavItem[] = [
  { id: "settings", label: "Settings", shortcut: "G S" },
];

describe("ConsoleShell", () => {
  it("renders cleanly on the server via renderToString with children", () => {
    const html = renderToString(
      <ConsoleShell
        workspaceName="acme-cloud"
        environment="Production"
        navGroups={TEST_NAV_GROUPS}
        footerItems={TEST_FOOTER_ITEMS}
        activeNavId="overview"
      >
        <h1>Workspace Overview</h1>
        <p>Primary route canvas</p>
      </ConsoleShell>,
    );

    expect(html).toContain('data-slot="console-shell"');
    expect(html).toContain("acme-cloud");
    expect(html).toContain("Workspace Overview");
    expect(html).toContain("Primary route canvas");
  });

  it("supports embedded showcase mode without min-h-svh and collapses sidebar by default", () => {
    const { container } = render(
      <ConsoleShell
        embedded
        navGroups={TEST_NAV_GROUPS}
        activeNavId="overview"
      >
        <div>Single page content</div>
      </ConsoleShell>,
    );
    const root = container.querySelector('[data-slot="console-shell"]');
    const sidebar = container.querySelector('[data-slot="sidebar"]');
    const inset = container.querySelector('[data-slot="sidebar-inset"]');

    expect(root).toHaveAttribute("data-embedded", "true");
    expect(root?.className).not.toContain("min-h-svh");
    expect(sidebar).toHaveAttribute("data-state", "collapsed");
    expect(inset?.className).toContain("@container");
  });

  it("fires onNavSelect and updates active highlight while preserving single-page children", async () => {
    const user = userEvent.setup();
    const onNavSelect = vi.fn();

    function ControlledShell() {
      const [activeId, setActiveId] = React.useState("overview");
      return (
        <ConsoleShell
          embedded
          defaultSidebarOpen
          navGroups={TEST_NAV_GROUPS}
          footerItems={TEST_FOOTER_ITEMS}
          activeNavId={activeId}
          onNavSelect={(item) => {
            onNavSelect(item.id);
            setActiveId(item.id);
          }}
        >
          <div data-testid="single-page-body">Static single page body</div>
        </ConsoleShell>
      );
    }

    const { container } = render(<ControlledShell />);

    const nav = screen.getByRole("navigation", { name: "Console navigation" });
    const overviewBtn = within(nav).getByRole("button", { name: "Overview" });
    const deploymentsBtn = within(nav).getByRole("button", {
      name: "Deployments",
    });

    expect(overviewBtn).toHaveAttribute("aria-current", "page");
    expect(
      container.querySelector('[data-slot="console-shell"]'),
    ).toHaveAttribute("data-active-nav", "overview");

    await user.click(deploymentsBtn);
    expect(onNavSelect).toHaveBeenCalledWith("deployments");
    expect(deploymentsBtn).toHaveAttribute("aria-current", "page");
    expect(overviewBtn).not.toHaveAttribute("aria-current");
    expect(screen.getByTestId("single-page-body")).toBeInTheDocument();
  });

  it("supports native router link rendering via href", () => {
    render(
      <ConsoleShell
        embedded
        defaultSidebarOpen
        activeNavId="deployments"
        navGroups={[
          {
            label: "Platform",
            items: [
              { id: "overview", label: "Overview", href: "/overview" },
              { id: "deployments", label: "Deployments", href: "/deployments" },
            ],
          },
        ]}
      >
        <div>Routed content</div>
      </ConsoleShell>,
    );

    const nav = screen.getByRole("navigation", { name: "Console navigation" });
    const deploymentsLink = within(nav).getByRole("link", {
      name: "Deployments",
    });
    expect(deploymentsLink).toHaveAttribute("href", "/deployments");
    expect(deploymentsLink).toHaveAttribute("aria-current", "page");
  });

  it("opens the Command Palette and invokes navigation and custom command actions", async () => {
    const user = userEvent.setup();
    const onNavSelect = vi.fn();
    const onDeploy = vi.fn();

    render(
      <ConsoleShell
        embedded
        navGroups={TEST_NAV_GROUPS}
        footerItems={TEST_FOOTER_ITEMS}
        activeNavId="overview"
        onNavSelect={(item) => onNavSelect(item.id)}
        commandActions={[
          {
            id: "deploy",
            label: "Trigger new deployment",
            shortcut: "⌘D",
            onSelect: onDeploy,
          },
        ]}
      >
        <div>Shell canvas</div>
      </ConsoleShell>,
    );

    await user.click(screen.getByRole("button", { name: /Quick jump/i }));
    const dialog = await screen.findByRole("dialog", {
      name: "Console Command Palette",
    });

    const input = within(dialog).getByPlaceholderText(
      "Jump to section or run an action…",
    );
    await user.type(input, "Domains");
    await user.click(await within(dialog).findByText("Domains"));
    expect(onNavSelect).toHaveBeenCalledWith("domains");

    await user.click(screen.getByRole("button", { name: /Quick jump/i }));
    const dialog2 = await screen.findByRole("dialog", {
      name: "Console Command Palette",
    });
    await user.click(
      await within(dialog2).findByText("Trigger new deployment"),
    );
    expect(onDeploy).toHaveBeenCalledTimes(1);
  });

  it("has zero axe accessibility violations", async () => {
    const { container } = render(
      <ConsoleShell
        embedded
        defaultSidebarOpen
        navGroups={TEST_NAV_GROUPS}
        footerItems={TEST_FOOTER_ITEMS}
        activeNavId="overview"
      >
        <h1>Overview</h1>
        <p>Console workspace content.</p>
      </ConsoleShell>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});

import * as React from "react";
import { renderToString } from "react-dom/server";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import {
  DEFAULT_DOCS_NAV_GROUPS,
  DocsShell,
} from "@/components/ui/docs-shell";

describe("DocsShell", () => {
  it("renders cleanly on the server via renderToString", () => {
    const html = renderToString(
      <DocsShell
        brandName="Kumi Docs"
        version="v0.4.0"
        navGroups={DEFAULT_DOCS_NAV_GROUPS}
      />,
    );

    expect(html).toContain('data-slot="docs-shell"');
    expect(html).toContain("Kumi Docs");
    expect(html).toContain("Layered Architecture");
    expect(html).toContain("On this page");
  });

  it("supports embedded showcase mode without min-h-svh and collapses sidebar by default", () => {
    const { container } = render(<DocsShell embedded />);
    const root = container.querySelector('[data-slot="docs-shell"]');
    const wrapper = container.querySelector('[data-slot="sidebar-wrapper"]');
    const inset = container.querySelector('[data-slot="sidebar-inset"]');

    expect(root).toHaveAttribute("data-embedded", "true");
    expect(root?.className).not.toContain("min-h-svh");
    expect(wrapper).toHaveAttribute("data-state", "collapsed");
    expect(inset?.className).toContain("@container");
  });

  it("navigates across collapsible sidebar groups and updates breadcrumbs & heading", async () => {
    const user = userEvent.setup();
    const onActivePageChange = vi.fn();

    const { container } = render(
      <DocsShell
        embedded
        defaultSidebarOpen
        onActivePageChange={onActivePageChange}
      />,
    );

    const nav = screen.getByRole("navigation", {
      name: "Documentation navigation",
    });
    const overviewBtn = within(nav).getByRole("button", { name: "Overview" });
    const docsShellBtn = within(nav).getByRole("button", {
      name: /Docs Shell/i,
    });

    expect(overviewBtn).toHaveAttribute("aria-current", "page");
    expect(
      container.querySelector('[data-slot="docs-shell"]'),
    ).toHaveAttribute("data-page", "overview");

    await user.click(docsShellBtn);
    expect(onActivePageChange).toHaveBeenCalledWith("docs-shell-guide");
    expect(docsShellBtn).toHaveAttribute("aria-current", "page");
    expect(
      screen.getByRole("heading", { level: 1, name: /Docs Shell/i }),
    ).toBeInTheDocument();

    const breadcrumbNav = screen.getByRole("navigation", {
      name: "Breadcrumb",
    });
    expect(within(breadcrumbNav).getByText("Full-Page Blocks")).toBeVisible();
    expect(within(breadcrumbNav).getByText("Docs Shell")).toBeVisible();
  });

  it("opens the Documentation Command Palette and navigates to searched pages", async () => {
    const user = userEvent.setup();

    render(<DocsShell embedded />);

    await user.click(
      screen.getByRole("button", { name: "Search documentation" }),
    );

    const dialog = await screen.findByRole("dialog", {
      name: "Documentation Command Palette",
    });
    expect(dialog).toBeInTheDocument();

    const input = within(dialog).getByPlaceholderText(
      "Search guides, components, or blocks…",
    );
    await user.type(input, "Design Tokens");

    const tokensOption = await within(dialog).findByText("Design Tokens");
    await user.click(tokensOption);

    expect(
      screen.getByRole("heading", { level: 1, name: /Design Tokens/i }),
    ).toBeInTheDocument();
  });

  it("scopes light/dark theme toggle strictly to the DocsShell container", async () => {
    const user = userEvent.setup();
    const onThemeChange = vi.fn();

    const { container } = render(
      <DocsShell embedded onThemeChange={onThemeChange} />,
    );
    const root = container.querySelector('[data-slot="docs-shell"]');

    expect(root).toHaveAttribute("data-theme", "light");
    expect(root?.className).not.toContain("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(false);

    await user.click(
      screen.getByRole("button", { name: "Switch to dark mode" }),
    );

    expect(onThemeChange).toHaveBeenCalledWith("dark");
    expect(root).toHaveAttribute("data-theme", "dark");
    expect(root?.className).toContain("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("supports TableOfContents selection, Prev/Next pagination, and custom renderPage", async () => {
    const user = userEvent.setup();

    render(
      <DocsShell
        embedded
        renderPage={(page) =>
          page.id === "installation" ? (
            <div data-testid="custom-install-view">Custom Install Content</div>
          ) : undefined
        }
      />,
    );

    // Activate a TOC section
    const tocNav = screen.getByRole("navigation", { name: "On this page" });
    const quickStartToc = within(tocNav).getByRole("button", {
      name: "Quick Start",
    });
    await user.click(quickStartToc);
    expect(quickStartToc).toHaveAttribute("aria-current", "location");

    // Advance via pagination footer to Installation (triggers custom renderPage)
    const pager = screen.getByRole("navigation", { name: "Page pagination" });
    await user.click(within(pager).getByRole("button", { name: /Next.*Installation/i }));
    expect(screen.getByTestId("custom-install-view")).toBeVisible();

    // Return via Previous button
    await user.click(within(pager).getByRole("button", { name: /Previous.*Overview/i }));
    expect(
      screen.getByRole("heading", { level: 1, name: /Overview/i }),
    ).toBeInTheDocument();
  });

  it("has zero axe accessibility violations in embedded light and dark modes", async () => {
    const { container, rerender } = render(
      <DocsShell embedded defaultSidebarOpen />,
    );
    expect(await axe(container)).toHaveNoViolations();

    rerender(<DocsShell embedded defaultSidebarOpen theme="dark" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

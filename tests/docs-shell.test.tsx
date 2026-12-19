import * as React from "react";
import { renderToString } from "react-dom/server";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import {
  DocsShell,
  type DocsShellNavGroup,
} from "@/components/ui/docs-shell";

const TEST_NAV_GROUPS: DocsShellNavGroup[] = [
  {
    id: "getting-started",
    label: "Getting Started",
    collapsible: false,
    items: [
      { id: "overview", title: "Overview", badge: "Guide" },
      { id: "installation", title: "Installation", badge: "CLI" },
      { id: "design-tokens", title: "Design Tokens", badge: "Tokens" },
    ],
  },
  {
    id: "blocks",
    label: "Full-Page Blocks",
    collapsible: true,
    defaultOpen: true,
    items: [
      { id: "docs-shell-guide", title: "Docs Shell", badge: "Block" },
      { id: "console-shell-guide", title: "Console Shell", badge: "Block" },
    ],
  },
];

const SAMPLE_TOC = [
  { id: "sec-architecture", title: "Layered Architecture" },
  { id: "sec-quick-start", title: "Quick Start" },
];

describe("DocsShell", () => {
  it("renders cleanly on the server via renderToString with children and TOC", () => {
    const html = renderToString(
      <DocsShell
        brandName="Kumi Docs"
        version="v0.4.0"
        navGroups={TEST_NAV_GROUPS}
        activeNavId="overview"
        toc={SAMPLE_TOC}
      >
        <h1>Overview</h1>
        <section id="sec-architecture">
          <h2>Layered Architecture</h2>
        </section>
      </DocsShell>,
    );

    expect(html).toContain('data-slot="docs-shell"');
    expect(html).toContain("Kumi Docs");
    expect(html).toContain("Layered Architecture");
    expect(html).toContain("On this page");
  });

  it("supports embedded showcase mode without min-h-svh and collapses sidebar by default", () => {
    const { container } = render(
      <DocsShell embedded navGroups={TEST_NAV_GROUPS} activeNavId="overview">
        <h1>Overview</h1>
      </DocsShell>,
    );
    const root = container.querySelector('[data-slot="docs-shell"]');
    const wrapper = container.querySelector('[data-slot="sidebar-wrapper"]');
    const inset = container.querySelector('[data-slot="sidebar-inset"]');

    expect(root).toHaveAttribute("data-embedded", "true");
    expect(root?.className).not.toContain("min-h-svh");
    expect(wrapper).toHaveAttribute("data-state", "collapsed");
    expect(inset?.className).toContain("@container");
  });

  it("updates active highlight and breadcrumbs across collapsible sidebar groups while keeping children", async () => {
    const user = userEvent.setup();
    const onNavSelect = vi.fn();

    function ControlledDocsShell() {
      const [activeId, setActiveId] = React.useState("overview");
      return (
        <DocsShell
          embedded
          defaultSidebarOpen
          navGroups={TEST_NAV_GROUPS}
          activeNavId={activeId}
          onNavSelect={(item) => {
            onNavSelect(item.id);
            setActiveId(item.id);
          }}
        >
          <div data-testid="single-doc-page">Single page article content</div>
        </DocsShell>
      );
    }

    const { container } = render(<ControlledDocsShell />);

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
    ).toHaveAttribute("data-active-nav", "overview");

    await user.click(docsShellBtn);
    expect(onNavSelect).toHaveBeenCalledWith("docs-shell-guide");
    expect(docsShellBtn).toHaveAttribute("aria-current", "page");
    expect(screen.getByTestId("single-doc-page")).toBeInTheDocument();

    const breadcrumbNav = screen.getByRole("navigation", {
      name: "Breadcrumb",
    });
    expect(within(breadcrumbNav).getByText("Full-Page Blocks")).toBeVisible();
    expect(within(breadcrumbNav).getByText("Docs Shell")).toBeVisible();
  });

  it("opens the Documentation Command Palette and fires onNavSelect", async () => {
    const user = userEvent.setup();
    const onNavSelect = vi.fn();

    render(
      <DocsShell
        embedded
        navGroups={TEST_NAV_GROUPS}
        activeNavId="overview"
        onNavSelect={(item) => onNavSelect(item.id)}
      >
        <h1>Overview</h1>
      </DocsShell>,
    );

    await user.click(
      screen.getByRole("button", { name: "Search documentation" }),
    );

    const dialog = await screen.findByRole("dialog", {
      name: "Documentation Command Palette",
    });
    const input = within(dialog).getByPlaceholderText("Search documentation…");
    await user.type(input, "Design Tokens");
    await user.click(await within(dialog).findByText("Design Tokens"));

    expect(onNavSelect).toHaveBeenCalledWith("design-tokens");
  });

  it("scopes light/dark theme toggle strictly to the DocsShell container", async () => {
    const user = userEvent.setup();
    const onThemeChange = vi.fn();

    const { container } = render(
      <DocsShell embedded navGroups={TEST_NAV_GROUPS} onThemeChange={onThemeChange}>
        <h1>Overview</h1>
      </DocsShell>,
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

  it("supports TableOfContents selection and Prev/Next pager slots", async () => {
    const user = userEvent.setup();
    const onTocSelect = vi.fn();
    const onPrev = vi.fn();
    const onNext = vi.fn();

    render(
      <DocsShell
        embedded
        navGroups={TEST_NAV_GROUPS}
        activeNavId="installation"
        toc={SAMPLE_TOC}
        onTocSelect={onTocSelect}
        prevPage={{ title: "Overview", onClick: onPrev }}
        nextPage={{ title: "Design Tokens", onClick: onNext }}
      >
        <h1>Installation</h1>
        <section id="sec-architecture">
          <h2>Layered Architecture</h2>
        </section>
        <section id="sec-quick-start">
          <h2>Quick Start</h2>
        </section>
      </DocsShell>,
    );

    const tocNav = screen.getByRole("navigation", { name: "On this page" });
    const quickStartToc = within(tocNav).getByRole("button", {
      name: "Quick Start",
    });
    await user.click(quickStartToc);
    expect(onTocSelect).toHaveBeenCalledWith("sec-quick-start");
    expect(quickStartToc).toHaveAttribute("aria-current", "location");

    const pager = screen.getByRole("navigation", { name: "Page pagination" });
    await user.click(
      within(pager).getByRole("button", { name: /Previous.*Overview/i }),
    );
    await user.click(
      within(pager).getByRole("button", { name: /Next.*Design Tokens/i }),
    );
    expect(onPrev).toHaveBeenCalledTimes(1);
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it("has zero axe accessibility violations in embedded light and dark modes", async () => {
    const { container, rerender } = render(
      <DocsShell
        embedded
        defaultSidebarOpen
        navGroups={TEST_NAV_GROUPS}
        activeNavId="overview"
        toc={SAMPLE_TOC}
      >
        <h1>Overview</h1>
        <section id="sec-architecture">
          <h2>Layered Architecture</h2>
          <p>Surface hierarchy summary.</p>
        </section>
      </DocsShell>,
    );
    expect(await axe(container)).toHaveNoViolations();

    rerender(
      <DocsShell
        embedded
        defaultSidebarOpen
        navGroups={TEST_NAV_GROUPS}
        activeNavId="overview"
        theme="dark"
        toc={SAMPLE_TOC}
      >
        <h1>Overview</h1>
        <section id="sec-architecture">
          <h2>Layered Architecture</h2>
          <p>Surface hierarchy summary.</p>
        </section>
      </DocsShell>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

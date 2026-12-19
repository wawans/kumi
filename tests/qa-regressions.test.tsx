import * as React from "react";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import App from "@/App";
import { DocsCommandPalette } from "@/components/DocsCommandPalette";
import { ThemeProvider } from "@/components/ThemeContext";
import { ClipboardText } from "@/components/ui/clipboard-text";
import { ShikiProvider } from "@/components/ui/code-highlighted";
import { ToastProvider } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import {
  BLOCKS,
  CATEGORIES,
  COMPONENTS,
  UI_COMPONENTS,
  getComponentBySlug,
  getComponentsByCategory,
  getItemPath,
} from "@/data/catalog";
import { ComponentsIndexPage } from "@/pages/ComponentsIndexPage";
import { RouterProvider } from "@/router";

function TestProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <RouterProvider>
        <ToastProvider>
          <TooltipProvider delay={0}>
            <ShikiProvider languages={["tsx", "bash"]}>{children}</ShikiProvider>
          </TooltipProvider>
        </ToastProvider>
      </RouterProvider>
    </ThemeProvider>
  );
}

function renderAppAt(pathname: string) {
  window.history.replaceState(null, "", pathname);
  return render(
    <TestProviders>
      <App />
    </TestProviders>,
  );
}

afterEach(() => {
  window.history.replaceState(null, "", "/");
});

describe("Blocks IA & catalog helpers", () => {
  it("getItemPath returns /blocks/<slug> for blocks and /components/<slug> for UI items", () => {
    expect(getItemPath({ slug: "page-header", type: "registry:block" })).toBe(
      "/blocks/page-header",
    );
    expect(getItemPath({ slug: "data-table", type: "registry:block" })).toBe(
      "/blocks/data-table",
    );
    expect(getItemPath({ slug: "button", type: "registry:ui" })).toBe(
      "/components/button",
    );
    expect(getItemPath({ slug: "clipboard-text", type: "registry:ui" })).toBe(
      "/components/clipboard-text",
    );
  });

  it("partitions COMPONENTS into UI_COMPONENTS and BLOCKS and moves data-table to blocks", () => {
    expect(UI_COMPONENTS.length + BLOCKS.length).toBe(COMPONENTS.length);
    expect(BLOCKS.every((item) => item.type === "registry:block")).toBe(true);
    expect(UI_COMPONENTS.every((item) => item.type === "registry:ui")).toBe(
      true,
    );

    const categoryIds = CATEGORIES.map((c) => c.id);
    expect(categoryIds).toContain("utilities-code");
    expect(categoryIds).toContain("blocks");

    const dataTable = getComponentBySlug("data-table");
    expect(dataTable?.type).toBe("registry:block");
    expect(dataTable?.category).toBe("blocks");

    const blockCategorySlugs = getComponentsByCategory("blocks").map(
      (i) => i.slug,
    );
    expect(blockCategorySlugs).toEqual(
      expect.arrayContaining([
        "page-header",
        "resource-list",
        "delete-resource",
        "data-table",
        "artifacts",
      ]),
    );
  });
});

describe("App routing for /blocks & legacy block redirects", () => {
  it("renders BlocksIndexPage on /blocks with viewport toggles and Docs > Blocks breadcrumb", async () => {
    const user = userEvent.setup();
    renderAppAt("/blocks");

    expect(
      screen.getByRole("heading", { level: 1, name: /Blocks/i }),
    ).toBeInTheDocument();

    const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(within(breadcrumb).getByText("Docs")).toBeInTheDocument();
    expect(within(breadcrumb).getByText("Blocks")).toBeInTheDocument();

    // Viewport toggle switches data-viewport on block preview frames
    const tabletBtn = screen.getByRole("button", { name: "Tablet" });
    const mobileBtn = screen.getByRole("button", { name: "Mobile" });
    expect(
      screen.getByRole("button", { name: "Desktop" }),
    ).toHaveAttribute("aria-pressed", "true");

    await user.click(tabletBtn);
    expect(tabletBtn).toHaveAttribute("aria-pressed", "true");
    const frames = document.querySelectorAll('[data-slot="block-preview-frame"]');
    expect(frames.length).toBe(BLOCKS.length);
    for (const frame of frames) {
      expect(frame).toHaveAttribute("data-viewport", "tablet");
    }

    await user.click(mobileBtn);
    expect(mobileBtn).toHaveAttribute("aria-pressed", "true");
    for (const frame of frames) {
      expect(frame).toHaveAttribute("data-viewport", "mobile");
    }
  });

  it("renders block documentation page on /blocks/page-header", async () => {
    renderAppAt("/blocks/page-header");

    expect(
      await screen.findByRole("heading", { level: 1, name: /Page Header/i }),
    ).toBeInTheDocument();

    const header = document.querySelector("header");
    expect(header).not.toBeNull();
    const breadcrumb = within(header!).getByRole("navigation", {
      name: "Breadcrumb",
    });
    expect(within(breadcrumb).getByText("Docs")).toBeInTheDocument();
    expect(within(breadcrumb).getByText("Blocks")).toBeInTheDocument();
    expect(within(breadcrumb).getByText("Page Header")).toBeInTheDocument();
  });

  it("redirects legacy /components/page-header to /blocks/page-header", async () => {
    const scrollSpy = vi
      .spyOn(window, "scrollTo")
      .mockImplementation(() => {});

    renderAppAt("/components/page-header");

    await waitFor(() => {
      expect(window.location.pathname).toBe("/blocks/page-header");
    });

    expect(
      await screen.findByRole("heading", { level: 1, name: /Page Header/i }),
    ).toBeInTheDocument();

    scrollSpy.mockRestore();
  });

  it("keeps sticky header breadcrumbs single-line (flex-nowrap overflow-hidden)", () => {
    renderAppAt("/components/inline-copy-text");

    const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });
    const list = breadcrumb.querySelector('[data-slot="breadcrumb-list"]');
    expect(list).not.toBeNull();
    expect(list?.className).toContain("flex-nowrap");
    expect(list?.className).toContain("overflow-hidden");
  });
});

describe("[P2] DocsCommandPalette dynamic count & block navigation", () => {
  it("displays dynamic COMPONENTS.length in placeholder instead of hardcoded 58", async () => {
    render(
      <TestProviders>
        <DocsCommandPalette open onOpenChange={() => {}} />
      </TestProviders>,
    );

    const input = await screen.findByPlaceholderText(
      `Search ${COMPONENTS.length} components & blocks, guides, or actions…`,
    );
    expect(input).toBeInTheDocument();
    expect(input.getAttribute("placeholder")).not.toContain("58");
  });
});

describe("[P3] ClipboardText horizontal scroll without break-all", () => {
  it("renders single-line CLI command with overflow-x-auto whitespace-nowrap and without break-all", () => {
    const cmd =
      "pnpm dlx shadcn@latest registry add @kumi=https://wawans.github.io/kumi/r/{name}.json";
    const { container } = render(<ClipboardText text={cmd} />);

    const root = container.querySelector('[data-slot="clipboard-text"]');
    expect(root?.className).toContain("min-w-0");

    const pre = container.querySelector("pre");
    expect(pre).not.toBeNull();
    expect(pre?.className).not.toContain("break-all");
    expect(pre?.className).toContain("overflow-x-auto");
    expect(pre?.className).toContain("whitespace-nowrap");
    expect(pre?.className).toContain("min-w-0");
    expect(pre?.textContent).toBe(cmd);
  });

  it("renders multiline text with whitespace-pre and without break-all", () => {
    const snippet = "line-one\nline-two";
    const { container } = render(<ClipboardText text={snippet} />);

    const pre = container.querySelector("pre");
    expect(pre).not.toBeNull();
    expect(pre?.className).not.toContain("break-all");
    expect(pre?.className).toContain("whitespace-pre");
    expect(pre?.className).toContain("overflow-x-auto");
  });
});

describe("[P1] ComponentsIndexPage tablet overflow prevention & getItemPath links", () => {
  it("renders cards with min-w-0, overflow-hidden, tablet-safe grid, and block routes", () => {
    const { container } = render(
      <TestProviders>
        <ComponentsIndexPage />
      </TestProviders>,
    );

    const links = Array.from(container.querySelectorAll("a"));
    expect(links.length).toBe(COMPONENTS.length);

    for (const card of links) {
      expect(card.className).toContain("min-w-0");
      expect(card.className).toContain("overflow-hidden");
    }

    // Verify grid uses 1-col until lg: so 768px tablet with 240px sidebar never overflows
    const grid = links[0]?.parentElement;
    expect(grid?.className).toContain("grid-cols-1");
    expect(grid?.className).toContain("lg:grid-cols-2");
    expect(grid?.className).toContain("xl:grid-cols-3");
    expect(grid?.className).not.toContain("sm:grid-cols-2");

    // Verify block cards link to /blocks/<slug> and UI cards link to /components/<slug>
    const pageHeaderLink = links.find((a) =>
      a.getAttribute("href")?.endsWith("/blocks/page-header"),
    );
    expect(pageHeaderLink).toBeDefined();

    const buttonLink = links.find((a) =>
      a.getAttribute("href")?.endsWith("/components/button"),
    );
    expect(buttonLink).toBeDefined();
  });
});

describe("[v0.4.0 QA DEF-01 & DEF-03] Mobile block grid containment & embedded ConsoleShell container queries", () => {
  it("constrains ComponentPage sections with min-w-0 to prevent mobile ClipboardText overflow", async () => {
    window.history.replaceState(null, "", "/blocks/resource-inspector");

    const { container } = render(
      <TestProviders>
        <App />
      </TestProviders>,
    );

    await screen.findByRole("heading", { level: 1, name: /Resource Inspector/i });
    const installSection = await waitFor(() => {
      const el = container.querySelector("#installation");
      expect(el).not.toBeNull();
      return el!;
    });

    expect(installSection.className).toContain("min-w-0");
    const article = container.querySelector("article");
    expect(article?.className).toContain("grid-cols-[minmax(0,1fr)]");
  });

  it("uses @container queries and collapsed sidebar default in embedded ConsoleShell", async () => {
    const { default: consoleShellDoc } = await import(
      "@/pages/components/console-shell"
    );
    const { container } = render(<>{consoleShellDoc.hero.render()}</>);

    const inset = container.querySelector('[data-slot="sidebar-inset"]');
    expect(inset?.className).toContain("@container");

    const kpiSection = container.querySelector('section[aria-label="Key metrics"]');
    expect(kpiSection?.className).toContain("@md:grid-cols-2");
    expect(kpiSection?.className).toContain("@4xl:grid-cols-4");

    const sidebar = container.querySelector('[data-slot="sidebar"]');
    expect(sidebar).toHaveAttribute("data-state", "collapsed");
  });
});

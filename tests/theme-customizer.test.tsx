import * as React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import {
  BRAND_PRESETS,
  DEFAULT_PRESET,
  DEFAULT_RADIUS,
  RADIUS_OPTIONS,
  ThemeCustomizer,
} from "@/components/ThemeCustomizer";

const SITE_VARS = ["--primary", "--brand", "--brand-hover", "--radius"] as const;

afterEach(() => {
  for (const prop of SITE_VARS) {
    document.documentElement.style.removeProperty(prop);
  }
});

describe("ThemeCustomizer", () => {
  it("renders presets, sliders, radius options, scoped preview, and CSS snippet with default Kumi Blue", () => {
    const { container } = render(<ThemeCustomizer />);

    expect(
      container.querySelector('[data-slot="theme-customizer"]'),
    ).toBeInTheDocument();

    for (const preset of BRAND_PRESETS) {
      expect(
        screen.getByRole("button", { name: preset.name }),
      ).toBeInTheDocument();
    }

    for (const option of RADIUS_OPTIONS) {
      expect(
        screen.getByRole("button", { name: option.label }),
      ).toBeInTheDocument();
    }

    expect(
      screen.getByRole("button", { name: DEFAULT_PRESET.name }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("button", { name: DEFAULT_RADIUS }),
    ).toHaveAttribute("aria-pressed", "true");

    const preview = container.querySelector(
      '[data-slot="theme-customizer-preview"]',
    ) as HTMLElement;
    expect(preview).toBeInTheDocument();
    expect(preview.style.getPropertyValue("--primary")).toBe(
      DEFAULT_PRESET.oklch,
    );
    expect(preview.style.getPropertyValue("--radius")).toBe(DEFAULT_RADIUS);

    const codeBlock = container.querySelector(
      '[data-slot="code-highlighted"]',
    ) as HTMLElement;
    expect(codeBlock).toBeInTheDocument();
    expect(codeBlock.textContent).toContain(":root {");
    expect(codeBlock.textContent).toContain(".dark {");
    expect(codeBlock.textContent).toContain(`--primary: ${DEFAULT_PRESET.oklch};`);
    expect(codeBlock.textContent).toContain(`--radius: ${DEFAULT_RADIUS};`);
  });

  it("updates generated CSS snippet and preview --primary style when selecting a brand preset", async () => {
    const user = userEvent.setup();
    const { container } = render(<ThemeCustomizer />);

    const emerald = BRAND_PRESETS.find((p) => p.id === "emerald")!;
    await user.click(screen.getByRole("button", { name: emerald.name }));

    expect(
      screen.getByRole("button", { name: emerald.name }),
    ).toHaveAttribute("aria-pressed", "true");

    const preview = container.querySelector(
      '[data-slot="theme-customizer-preview"]',
    ) as HTMLElement;
    expect(preview.style.getPropertyValue("--primary")).toBe(emerald.oklch);
    expect(preview.style.getPropertyValue("--brand")).toBe(emerald.oklch);

    const codeBlock = container.querySelector(
      '[data-slot="code-highlighted"]',
    ) as HTMLElement;
    expect(codeBlock.textContent).toContain(`--primary: ${emerald.oklch};`);
    expect(codeBlock.textContent).toContain(
      `color-mix(in oklch, ${emerald.oklch}, black 10%)`,
    );

    // Quick copy tab also reflects the updated snippet
    await user.click(screen.getByRole("tab", { name: /quick copy/i }));
    const clipboardBlock = container.querySelector(
      '[data-slot="clipboard-text"]',
    ) as HTMLElement;
    expect(clipboardBlock).toBeInTheDocument();
    expect(clipboardBlock.textContent).toContain(`--primary: ${emerald.oklch};`);
  });

  it("updates --radius on preview and generated CSS when selecting border radius", async () => {
    const user = userEvent.setup();
    const { container } = render(<ThemeCustomizer />);

    await user.click(screen.getByRole("button", { name: "0.25rem" }));

    expect(screen.getByRole("button", { name: "0.25rem" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    const preview = container.querySelector(
      '[data-slot="theme-customizer-preview"]',
    ) as HTMLElement;
    expect(preview.style.getPropertyValue("--radius")).toBe("0.25rem");

    const codeBlock = container.querySelector(
      '[data-slot="code-highlighted"]',
    ) as HTMLElement;
    expect(codeBlock.textContent).toContain("--radius: 0.25rem;");

    await user.click(screen.getByRole("button", { name: "0rem" }));
    expect(preview.style.getPropertyValue("--radius")).toBe("0rem");
    expect(codeBlock.textContent).toContain("--radius: 0rem;");
  });

  it("restores Kumi Blue (260) and 0.5rem on Reset", async () => {
    const user = userEvent.setup();
    const { container } = render(<ThemeCustomizer />);

    const rose = BRAND_PRESETS.find((p) => p.id === "rose")!;
    await user.click(screen.getByRole("button", { name: rose.name }));
    await user.click(screen.getByRole("button", { name: "0.75rem" }));

    const preview = container.querySelector(
      '[data-slot="theme-customizer-preview"]',
    ) as HTMLElement;
    expect(preview.style.getPropertyValue("--primary")).toBe(rose.oklch);
    expect(preview.style.getPropertyValue("--radius")).toBe("0.75rem");

    const resetButton = screen.getByRole("button", {
      name: /reset to defaults/i,
    });
    expect(resetButton).toBeEnabled();
    await user.click(resetButton);

    expect(
      screen.getByRole("button", { name: "Kumi Blue" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "0.5rem" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(preview.style.getPropertyValue("--primary")).toBe(
      "oklch(0.5772 0.2324 260)",
    );
    expect(preview.style.getPropertyValue("--radius")).toBe("0.5rem");

    const codeBlock = container.querySelector(
      '[data-slot="code-highlighted"]',
    ) as HTMLElement;
    expect(codeBlock.textContent).toContain(
      "--primary: oklch(0.5772 0.2324 260);",
    );
    expect(codeBlock.textContent).toContain("--radius: 0.5rem;");
  });

  it('sets and cleans up document.documentElement.style when toggling "Apply to docs site" and on Reset', async () => {
    const user = userEvent.setup();
    render(<ThemeCustomizer />);

    const violet = BRAND_PRESETS.find((p) => p.id === "violet")!;
    await user.click(screen.getByRole("button", { name: violet.name }));
    await user.click(screen.getByRole("button", { name: "0.375rem" }));

    const rootStyle = document.documentElement.style;
    expect(rootStyle.getPropertyValue("--primary")).toBe("");
    expect(rootStyle.getPropertyValue("--radius")).toBe("");

    const applySwitch = screen.getByRole("switch", {
      name: /apply to docs site/i,
    });
    await user.click(applySwitch);

    expect(rootStyle.getPropertyValue("--primary")).toBe(violet.oklch);
    expect(rootStyle.getPropertyValue("--brand")).toBe(violet.oklch);
    expect(rootStyle.getPropertyValue("--brand-hover")).toBe(
      `color-mix(in oklch, ${violet.oklch}, black 12%)`,
    );
    expect(rootStyle.getPropertyValue("--radius")).toBe("0.375rem");

    // Toggle off cleans up all documentElement overrides
    await user.click(applySwitch);
    for (const prop of SITE_VARS) {
      expect(rootStyle.getPropertyValue(prop)).toBe("");
    }

    // Toggle on again, then click Reset -> also cleans up documentElement overrides
    await user.click(applySwitch);
    expect(rootStyle.getPropertyValue("--primary")).toBe(violet.oklch);

    await user.click(
      screen.getByRole("button", { name: /reset to defaults/i }),
    );
    for (const prop of SITE_VARS) {
      expect(rootStyle.getPropertyValue(prop)).toBe("");
    }
    expect(applySwitch).not.toBeChecked();
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <main>
        <ThemeCustomizer />
      </main>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});

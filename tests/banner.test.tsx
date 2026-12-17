import * as React from "react";
import { renderToString } from "react-dom/server";
import { SparkleIcon, XIcon } from "@phosphor-icons/react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import { Banner, BannerAction, type BannerVariant } from "@/components/ui/banner";
import { Link } from "@/components/ui/link";

describe("Banner", () => {
  it("renders cleanly on the server via renderToString", () => {
    const html = renderToString(
      <Banner
        variant="default"
        title="Update available"
        description="Version 2.4 is ready to install."
        action={
          <>
            <Banner.Action>Update</Banner.Action>
            <Banner.Action
              variant="secondary"
              href="https://example.com/changelog"
              external
            >
              Changelog
            </Banner.Action>
          </>
        }
      />,
    );

    expect(html).toContain('data-slot="banner"');
    expect(html).toContain('data-variant="default"');
    expect(html).toContain('role="status"');
    expect(html).toContain('data-slot="banner-action"');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain("Update available");
  });

  it("renders all variants with semantic ARIA roles (alert vs status) and passes axe", async () => {
    const cases: Array<{ variant: BannerVariant; expectedRole: "alert" | "status" }> = [
      { variant: "default", expectedRole: "status" },
      { variant: "alert", expectedRole: "alert" },
      { variant: "error", expectedRole: "alert" },
      { variant: "success", expectedRole: "status" },
      { variant: "secondary", expectedRole: "status" },
    ];

    const { container } = render(
      <div>
        {cases.map(({ variant }) => (
          <Banner
            key={variant}
            variant={variant}
            data-testid={`banner-${variant}`}
            title={`Title ${variant}`}
            description={`Description ${variant}`}
          />
        ))}
      </div>,
    );

    for (const { variant, expectedRole } of cases) {
      const el = screen.getByTestId(`banner-${variant}`);
      expect(el).toHaveAttribute("data-slot", "banner");
      expect(el).toHaveAttribute("data-variant", variant);
      expect(el).toHaveAttribute("data-size", "base");
      expect(el).toHaveAttribute("role", expectedRole);
      expect(el.querySelector('[data-slot="banner-icon"] svg')).toBeInTheDocument();
    }

    expect(await axe(container)).toHaveNoViolations();
  });

  it("supports custom icons, icon={null}, free-form children, and custom role", async () => {
    const { container } = render(
      <div>
        <Banner
          data-testid="custom-icon"
          icon={<SparkleIcon data-testid="sparkle" aria-hidden="true" />}
          title="Custom icon"
          description="Rendered with a custom Phosphor icon."
        />
        <Banner data-testid="no-icon" icon={null} role="region" aria-label="Notice">
          Free-form banner body content.
        </Banner>
      </div>,
    );

    expect(screen.getByTestId("sparkle")).toBeInTheDocument();

    const noIcon = screen.getByTestId("no-icon");
    expect(noIcon).toHaveAttribute("role", "region");
    expect(noIcon.querySelector('[data-slot="banner-icon"]')).toBeNull();
    expect(noIcon).toHaveTextContent("Free-form banner body content.");

    expect(await axe(container)).toHaveNoViolations();
  });

  it("maps Banner.Action default variant accent-aware to parent Banner variant", async () => {
    const variantMappings: Array<{
      bannerVariant: BannerVariant;
      expectedButtonVariant: string;
    }> = [
      { bannerVariant: "default", expectedButtonVariant: "info" },
      { bannerVariant: "alert", expectedButtonVariant: "warning" },
      { bannerVariant: "error", expectedButtonVariant: "destructive" },
      { bannerVariant: "success", expectedButtonVariant: "success" },
      { bannerVariant: "secondary", expectedButtonVariant: "secondary" },
    ];

    const { container } = render(
      <div>
        {variantMappings.map(({ bannerVariant }) => (
          <Banner
            key={bannerVariant}
            variant={bannerVariant}
            title={`Banner ${bannerVariant}`}
            action={
              <>
                <Banner.Action>{`Primary ${bannerVariant}`}</Banner.Action>
                <BannerAction variant="secondary">{`Secondary ${bannerVariant}`}</BannerAction>
                <Banner.Action
                  variant="ghost"
                  aria-label={`Dismiss ${bannerVariant}`}
                  icon={<XIcon aria-hidden="true" />}
                />
              </>
            }
          />
        ))}
      </div>,
    );

    for (const { bannerVariant, expectedButtonVariant } of variantMappings) {
      const primary = screen.getByRole("button", {
        name: `Primary ${bannerVariant}`,
      });
      expect(primary).toHaveAttribute("data-slot", "banner-action");
      expect(primary).toHaveAttribute("data-variant", expectedButtonVariant);
      expect(primary).toHaveAttribute("data-size", "sm");

      const secondary = screen.getByRole("button", {
        name: `Secondary ${bannerVariant}`,
      });
      expect(secondary).toHaveAttribute("data-variant", "secondary");

      const dismiss = screen.getByRole("button", {
        name: `Dismiss ${bannerVariant}`,
      });
      expect(dismiss).toHaveAttribute("data-variant", "ghost");
      expect(dismiss).toHaveAttribute("data-shape", "square");
    }

    expect(await axe(container)).toHaveNoViolations();
  });

  it('supports compact size="sm" with auto xs button sizing and inline Link action', async () => {
    const { container } = render(
      <div>
        <Banner
          size="sm"
          variant="default"
          data-testid="compact-link"
          description="DNS records are managed externally."
          action={
            <Link variant="current" href="/dns">
              Manage DNS
            </Link>
          }
        />
        <Banner
          size="sm"
          variant="alert"
          data-testid="compact-cta"
          description="Retries are paused."
          action={
            <>
              <Banner.Action>Resume</Banner.Action>
              <Banner.Action size="sm" variant="secondary">
                Override size
              </Banner.Action>
            </>
          }
        />
      </div>,
    );

    const compactLinkBanner = screen.getByTestId("compact-link");
    expect(compactLinkBanner).toHaveAttribute("data-size", "sm");
    const inlineActionWrapper = compactLinkBanner.querySelector(
      '[data-slot="banner-actions"]',
    );
    expect(inlineActionWrapper?.tagName).toBe("SPAN");
    expect(screen.getByRole("link", { name: "Manage DNS" })).toHaveAttribute(
      "href",
      "/dns",
    );

    const resumeBtn = screen.getByRole("button", { name: "Resume" });
    expect(resumeBtn).toHaveAttribute("data-size", "xs");
    expect(resumeBtn).toHaveAttribute("data-variant", "warning");

    const overrideBtn = screen.getByRole("button", { name: "Override size" });
    expect(overrideBtn).toHaveAttribute("data-size", "sm");

    expect(await axe(container)).toHaveNoViolations();
  });

  it("renders href links with external attributes and guards disabled links as disabled buttons", async () => {
    const user = userEvent.setup();
    const onDisabledClick = vi.fn();

    const { container } = render(
      <Banner
        variant="alert"
        title="Billing attention"
        description="Update your billing preferences."
        action={
          <>
            <Banner.Action href="/billing">Manage payments</Banner.Action>
            <Banner.Action
              variant="secondary"
              href="https://example.com/docs"
              external
            >
              View docs
            </Banner.Action>
            <Banner.Action
              href="/blocked"
              external
              disabled
              onClick={onDisabledClick}
            >
              Blocked link
            </Banner.Action>
          </>
        }
      />,
    );

    const internalLink = screen.getByRole("button", { name: "Manage payments" });
    expect(internalLink.tagName).toBe("A");
    expect(internalLink).toHaveAttribute("href", "/billing");
    expect(internalLink).not.toHaveAttribute("target");
    expect(internalLink).not.toHaveAttribute("rel");

    const externalLink = screen.getByRole("button", { name: "View docs" });
    expect(externalLink.tagName).toBe("A");
    expect(externalLink).toHaveAttribute("href", "https://example.com/docs");
    expect(externalLink).toHaveAttribute("target", "_blank");
    expect(externalLink).toHaveAttribute("rel", "noopener noreferrer");

    const blockedLink = screen.getByRole("button", { name: "Blocked link" });
    expect(blockedLink.tagName).toBe("BUTTON");
    expect(blockedLink).toBeDisabled();
    expect(blockedLink).not.toHaveAttribute("href");
    await user.click(blockedLink);
    expect(onDisabledClick).not.toHaveBeenCalled();

    expect(await axe(container)).toHaveNoViolations();
  });

  it("handles dismiss click handler cleanly", async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();

    function DismissibleExample() {
      const [open, setOpen] = React.useState(true);
      if (!open) return <p>Dismissed</p>;
      return (
        <Banner
          variant="error"
          title="Save failed"
          description="Please retry."
          action={
            <Banner.Action
              variant="ghost"
              aria-label="Dismiss"
              icon={<XIcon aria-hidden="true" />}
              onClick={() => {
                onDismiss();
                setOpen(false);
              }}
            />
          }
        />
      );
    }

    const { container } = render(<DismissibleExample />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();

    await user.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByText("Dismissed")).toBeInTheDocument();
  });
});

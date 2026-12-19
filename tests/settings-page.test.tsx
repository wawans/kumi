import * as React from "react";
import { renderToString } from "react-dom/server";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  SettingsPage,
  SettingsRow,
  SettingsSection,
  SettingsTabPanel,
  SettingsTabs,
} from "@/components/ui/settings-page";
import { Switch } from "@/components/ui/switch";

describe("SettingsPage", () => {
  it("renders cleanly on the server via renderToString", () => {
    const html = renderToString(
      <SettingsPage
        title="Workspace Settings"
        badge={<Badge variant="success">Active</Badge>}
        description="Manage workspace configuration."
      >
        <SettingsTabs
          defaultValue="general"
          tabs={[
            { id: "general", label: "General" },
            { id: "tokens", label: "API Tokens", badge: 2 },
            { id: "danger", label: "Danger Zone" },
          ]}
        >
          <SettingsTabPanel value="general">
            <SettingsSection title="Profile">
              <SettingsRow
                label="Display name"
                description="Shown across console menus."
                control={<Button size="sm">Edit</Button>}
              />
            </SettingsSection>
          </SettingsTabPanel>
        </SettingsTabs>
      </SettingsPage>,
    );

    expect(html).toContain('data-slot="settings-page"');
    expect(html).toContain('data-slot="settings-section"');
    expect(html).toContain('data-slot="settings-row"');
    expect(html).toContain("Workspace Settings");
    expect(html).toContain("API Tokens");
  });

  it("switches across SettingsTabs panels and fires onValueChange", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <SettingsPage title="Workspace Settings">
        <SettingsTabs
          defaultValue="general"
          onValueChange={onValueChange}
          tabs={[
            { id: "general", label: "General" },
            { id: "tokens", label: "API Tokens", badge: 3 },
            { id: "danger", label: "Danger Zone" },
          ]}
        >
          <SettingsTabPanel value="general">
            <SettingsSection title="General Profile">
              <p>General content</p>
            </SettingsSection>
          </SettingsTabPanel>
          <SettingsTabPanel value="tokens">
            <SettingsSection title="Active Tokens">
              <p>Tokens content</p>
            </SettingsSection>
          </SettingsTabPanel>
          <SettingsTabPanel value="danger">
            <SettingsSection title="Delete Workspace" tone="danger">
              <p>Danger content</p>
            </SettingsSection>
          </SettingsTabPanel>
        </SettingsTabs>
      </SettingsPage>,
    );

    expect(
      screen.getByRole("heading", { level: 2, name: "General Profile" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /API Tokens/i }));
    expect(onValueChange).toHaveBeenCalledWith("tokens");
    expect(
      screen.getByRole("heading", { level: 2, name: "Active Tokens" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Danger Zone/i }));
    expect(onValueChange).toHaveBeenCalledWith("danger");
    const dangerHeading = screen.getByRole("heading", {
      level: 2,
      name: "Delete Workspace",
    });
    expect(dangerHeading).toBeInTheDocument();
    expect(
      dangerHeading.closest('[data-slot="settings-section"]'),
    ).toHaveAttribute("data-tone", "danger");
  });

  it("wraps SettingsTabs list in a horizontally scrollable container to prevent mobile overflow", () => {
    const { container } = render(
      <SettingsPage title="Workspace Settings">
        <SettingsTabs
          defaultValue="general"
          tabs={[
            { id: "general", label: "General" },
            { id: "tokens", label: "API Tokens", badge: 2 },
            { id: "danger", label: "Danger Zone" },
          ]}
        >
          <SettingsTabPanel value="general">
            <SettingsSection title="Profile">
              <p>Body</p>
            </SettingsSection>
          </SettingsTabPanel>
        </SettingsTabs>
      </SettingsPage>,
    );

    const scrollWrapper = container.querySelector(
      '[data-slot="settings-tabs-scroll"]',
    );
    const tabsList = container.querySelector('[data-slot="tabs-list"]');
    expect(scrollWrapper?.className).toContain("overflow-x-auto");
    expect(scrollWrapper?.className).toContain("max-w-full");
    expect(tabsList?.className).toContain("min-w-full");
  });

  it("supports tabless composition with SettingsSection footer and SettingsRow controls", async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();

    const { container } = render(
      <SettingsPage
        title="Notifications"
        description="Configure operational email alerts."
      >
        <SettingsSection
          title="Email Preferences"
          meta="Instant"
          footer={
            <Button variant="primary" size="sm" onClick={onSave}>
              Save preferences
            </Button>
          }
        >
          <SettingsRow
            label="Weekly digest"
            description="Receive a summary every Monday."
            control={<Switch aria-label="Weekly digest" defaultChecked />}
          />
        </SettingsSection>
      </SettingsPage>,
    );

    expect(
      container.querySelector('[data-slot="settings-section-footer"]'),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Save preferences" }));
    expect(onSave).toHaveBeenCalledTimes(1);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("has zero axe accessibility violations across tabbed sections", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <SettingsPage
        title="Workspace Settings"
        description="Configure defaults and access."
      >
        <SettingsTabs
          defaultValue="general"
          tabs={[
            { id: "general", label: "General" },
            { id: "danger", label: "Danger Zone" },
          ]}
        >
          <SettingsTabPanel value="general">
            <SettingsSection title="Security">
              <SettingsRow
                label="Enforce SSO"
                description="Require identity provider sign-in."
                control={<Switch aria-label="Enforce SSO" />}
              />
            </SettingsSection>
          </SettingsTabPanel>
          <SettingsTabPanel value="danger">
            <SettingsSection
              title="Delete Workspace"
              tone="danger"
              meta={<Badge variant="danger">Irreversible</Badge>}
            >
              <SettingsRow
                label="Remove workspace"
                description="Destroys all resources."
                control={<Button variant="destructive" size="sm">Delete</Button>}
              />
            </SettingsSection>
          </SettingsTabPanel>
        </SettingsTabs>
      </SettingsPage>,
    );

    expect(await axe(container)).toHaveNoViolations();
    await user.click(screen.getByRole("tab", { name: "Danger Zone" }));
    expect(await axe(container)).toHaveNoViolations();
  });
});

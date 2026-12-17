import * as React from "react";
import { renderToString } from "react-dom/server";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import {
  DEFAULT_API_TOKENS,
  SettingsPage,
} from "@/components/ui/settings-page";

describe("SettingsPage", () => {
  it("renders cleanly on the server via renderToString", () => {
    const html = renderToString(
      <SettingsPage
        workspaceName="Acme Cloud"
        workspaceSlug="acme-cloud"
        initialTokens={DEFAULT_API_TOKENS}
      />,
    );

    expect(html).toContain('data-slot="settings-page"');
    expect(html).toContain("Workspace Settings");
    expect(html).toContain("General");
    expect(html).toContain("API Tokens");
    expect(html).toContain("Danger Zone");
  });

  it("switches across General, API Tokens, and Danger Zone tabs", async () => {
    const user = userEvent.setup();
    const onTabChange = vi.fn();

    render(<SettingsPage onTabChange={onTabChange} />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Workspace Profile" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /API Tokens/i }));
    expect(onTabChange).toHaveBeenCalledWith("tokens");
    expect(
      screen.getByRole("heading", { level: 2, name: "Create API Token" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Danger Zone/i }));
    expect(onTabChange).toHaveBeenCalledWith("danger");
    expect(
      screen.getByRole("heading", { level: 2, name: "Delete Workspace" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /General/i }));
    expect(onTabChange).toHaveBeenCalledWith("general");
    expect(
      screen.getByRole("heading", { level: 2, name: "Workspace Profile" }),
    ).toBeInTheDocument();
  });

  it("saves edited general settings and shows confirmation banner", async () => {
    const user = userEvent.setup();
    const onSaveGeneral = vi.fn();

    render(<SettingsPage onSaveGeneral={onSaveGeneral} />);

    const nameInput = screen.getByRole("textbox", { name: /Workspace name/i });
    const regionInput = screen.getByRole("textbox", {
      name: /Primary region/i,
    });

    await user.clear(nameInput);
    await user.type(nameInput, "Kumi Production");
    await user.clear(regionInput);
    await user.type(regionInput, "fra1 (EU Central)");

    await user.click(screen.getByRole("button", { name: "Save changes" }));

    expect(onSaveGeneral).toHaveBeenCalledTimes(1);
    expect(onSaveGeneral).toHaveBeenCalledWith(
      expect.objectContaining({
        workspaceName: "Kumi Production",
        region: "fra1 (EU Central)",
      }),
    );
    expect(screen.getByText("Settings saved")).toBeInTheDocument();
    expect(
      screen.getByText(
        /Saved settings for "Kumi Production" in fra1 \(EU Central\)\./i,
      ),
    ).toBeInTheDocument();
  });

  it("creates and revokes API tokens interactively", async () => {
    const user = userEvent.setup();
    const onCreateToken = vi.fn();
    const onRevokeToken = vi.fn();

    render(
      <SettingsPage
        defaultTab="tokens"
        onCreateToken={onCreateToken}
        onRevokeToken={onRevokeToken}
      />,
    );

    const tokenNameInput = screen.getByRole("textbox", { name: /Token name/i });
    const createBtn = screen.getByRole("button", { name: "Create token" });
    expect(createBtn).toBeDisabled();

    await user.type(tokenNameInput, "Staging Release Bot");
    expect(createBtn).toBeEnabled();
    await user.click(createBtn);

    expect(onCreateToken).toHaveBeenCalledTimes(1);
    expect(onCreateToken).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Staging Release Bot",
        status: "Active",
      }),
    );
    expect(
      screen.getByText('API token "Staging Release Bot" created'),
    ).toBeInTheDocument();

    // Find the created token row and reveal/revoke it
    const tokenRows = document.querySelectorAll(
      '[data-slot="settings-token-row"]',
    );
    const createdRow = tokenRows[0] as HTMLElement;
    expect(within(createdRow).getByText("Staging Release Bot")).toBeInTheDocument();

    const revealBtn = within(createdRow).getByRole("button", {
      name: "Reveal value",
    });
    await user.click(revealBtn);
    expect(
      within(createdRow).getByRole("button", { name: "Hide value" }),
    ).toBeInTheDocument();

    const revokeBtn = within(createdRow).getByRole("button", {
      name: "Revoke",
    });
    await user.click(revokeBtn);

    expect(onRevokeToken).toHaveBeenCalledTimes(1);
    expect(createdRow).toHaveAttribute("data-status", "revoked");
    expect(
      within(createdRow).getByRole("button", { name: "Revoked" }),
    ).toBeDisabled();
  });

  it("opens DeleteResourceDialog and requires typed workspaceSlug confirmation", async () => {
    const user = userEvent.setup();
    const onDeleteWorkspace = vi.fn();

    render(
      <SettingsPage
        workspaceSlug="acme-cloud"
        defaultTab="danger"
        onDeleteWorkspace={onDeleteWorkspace}
      />,
    );

    const triggerBtn = screen.getByRole("button", { name: "Delete workspace" });
    await user.click(triggerBtn);

    const dialog = await screen.findByRole("alertdialog");
    const confirmBtn = within(dialog).getByRole("button", {
      name: "Delete workspace",
    });
    expect(confirmBtn).toBeDisabled();

    const confirmInput = within(dialog).getByPlaceholderText("acme-cloud");
    await user.type(confirmInput, "acme-cloud");
    expect(confirmBtn).toBeEnabled();

    await user.click(confirmBtn);

    expect(onDeleteWorkspace).toHaveBeenCalledTimes(1);
    expect(
      await screen.findByText(
        'Workspace "acme-cloud" scheduled for deletion',
      ),
    ).toBeInTheDocument();
  });

  it("has zero axe accessibility violations across all tabs", async () => {
    const user = userEvent.setup();
    const { container } = render(<SettingsPage />);

    // General tab
    expect(await axe(container)).toHaveNoViolations();

    // API Tokens tab
    await user.click(screen.getByRole("tab", { name: /API Tokens/i }));
    expect(await axe(container)).toHaveNoViolations();

    // Danger Zone tab
    await user.click(screen.getByRole("tab", { name: /Danger Zone/i }));
    expect(await axe(container)).toHaveNoViolations();
  });
});

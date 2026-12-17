import * as React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ClipboardText } from "@/components/ui/clipboard-text";
import { DeleteResourceDialog } from "@/components/ui/delete-resource";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { LayerDialog } from "@/components/ui/layer-dialog";
import { SensitiveInput } from "@/components/ui/sensitive-input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TagInput } from "@/components/ui/tag-input";

describe("Button", () => {
  it("renders variants, disables interaction while loading, and passes axe", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    const { container, rerender } = render(
      <div>
        <Button variant="primary" onClick={onClick}>
          Primary
        </Button>
        <Button variant="destructive">Delete</Button>
        <Button variant="outline">Outline</Button>
      </div>,
    );

    const primary = screen.getByRole("button", { name: "Primary" });
    expect(primary).toHaveAttribute("data-variant", "primary");
    await user.click(primary);
    expect(onClick).toHaveBeenCalledTimes(1);

    expect(await axe(container)).toHaveNoViolations();

    rerender(
      <Button variant="primary" loading onClick={onClick}>
        Saving
      </Button>,
    );

    const saving = screen.getByRole("button", { name: "Saving" });
    expect(saving).toBeDisabled();
    expect(saving).toHaveAttribute("data-loading", "true");
    await user.click(saving);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("supports render={<a href='/x' />} polymorphism and passes axe", async () => {
    const { container } = render(
      <Button variant="primary" render={<a href="/x" />}>
        Go to settings
      </Button>,
    );

    const link = screen.getByRole("button", { name: "Go to settings" });
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "/x");
    expect(link).toHaveAttribute("data-slot", "button");
    expect(link).not.toHaveAttribute("type");
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("Field + Input", () => {
  it("associates label, renders (optional) when required={false}, marks invalid on error, and passes axe", async () => {
    const { container, rerender } = render(
      <Field
        label="Webhook URL"
        description="Receives POST payloads."
        required={false}
      >
        <Input name="webhook" placeholder="https://example.com/hook" />
      </Field>,
    );

    const input = screen.getByLabelText(/Webhook URL/i);
    expect(input).toBeInTheDocument();
    expect(screen.getByText("(optional)")).toBeInTheDocument();
    expect(screen.getByText("Receives POST payloads.")).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();

    rerender(
      <Field
        label="Webhook URL"
        description="Receives POST payloads."
        error="Must start with https://"
      >
        <Input name="webhook" defaultValue="http://bad.example" />
      </Field>,
    );

    const invalidInput = screen.getByLabelText(/Webhook URL/i);
    expect(invalidInput).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("Must start with https://")).toBeInTheDocument();
    expect(
      screen.queryByText("Receives POST payloads."),
    ).not.toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("Checkbox & Switch", () => {
  it("toggles Checkbox via click and Space key with aria-checked and passes axe", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Field label="Accept terms" controlFirst>
        <Checkbox />
      </Field>,
    );

    const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });
    expect(checkbox).toHaveAttribute("aria-checked", "false");

    await user.click(checkbox);
    expect(checkbox).toHaveAttribute("aria-checked", "true");

    checkbox.focus();
    await user.keyboard(" ");
    expect(checkbox).toHaveAttribute("aria-checked", "false");

    expect(await axe(container)).toHaveNoViolations();
  });

  it("toggles Switch via click and Space key with aria-checked and passes axe", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Field label="Enable notifications" controlFirst>
        <Switch />
      </Field>,
    );

    const toggle = screen.getByRole("switch", {
      name: "Enable notifications",
    });
    expect(toggle).toHaveAttribute("aria-checked", "false");

    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-checked", "true");

    toggle.focus();
    await user.keyboard(" ");
    expect(toggle).toHaveAttribute("aria-checked", "false");

    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("Tabs", () => {
  it("switches visible panel on tab selection and passes axe", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="logs">Logs</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">Overview panel content</TabsContent>
        <TabsContent value="logs">Logs panel content</TabsContent>
      </Tabs>,
    );

    expect(screen.getByText("Overview panel content")).toBeVisible();
    expect(screen.queryByText("Logs panel content")).not.toBeInTheDocument();

    const logsTab = screen.getByRole("tab", { name: "Logs" });
    await user.click(logsTab);

    expect(logsTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Logs panel content")).toBeVisible();
    await waitFor(() => {
      expect(
        screen.queryByText("Overview panel content"),
      ).not.toBeInTheDocument();
    });

    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("Accordion", () => {
  it("expands and collapses panels on trigger click and passes axe", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Accordion>
        <AccordionItem value="billing">
          <AccordionTrigger>Billing details</AccordionTrigger>
          <AccordionContent>Invoices are sent monthly.</AccordionContent>
        </AccordionItem>
      </Accordion>,
    );

    const trigger = screen.getByRole("button", { name: "Billing details" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.queryByText("Invoices are sent monthly."),
    ).not.toBeInTheDocument();

    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Invoices are sent monthly.")).toBeVisible();
    expect(await axe(container)).toHaveNoViolations();

    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await waitFor(() => {
      expect(
        screen.queryByText("Invoices are sent monthly."),
      ).not.toBeInTheDocument();
    });
  });
});

describe("SensitiveInput", () => {
  it("toggles between password and text, respects disabled, and passes axe", async () => {
    const user = userEvent.setup();
    const { container, rerender } = render(
      <Field label="API Secret">
        <SensitiveInput defaultValue="sk_live_abc123" />
      </Field>,
    );

    const input = screen.getByLabelText("API Secret");
    const toggle = screen.getByRole("button", {
      name: "Toggle password visibility",
    });

    expect(input).toHaveAttribute("type", "password");
    expect(toggle).toHaveAttribute("aria-pressed", "false");

    await user.click(toggle);
    expect(input).toHaveAttribute("type", "text");
    expect(toggle).toHaveAttribute("aria-pressed", "true");

    await user.click(toggle);
    expect(input).toHaveAttribute("type", "password");
    expect(toggle).toHaveAttribute("aria-pressed", "false");
    expect(await axe(container)).toHaveNoViolations();

    rerender(
      <Field label="API Secret">
        <SensitiveInput defaultValue="sk_live_abc123" disabled />
      </Field>,
    );

    const disabledInput = screen.getByLabelText("API Secret");
    const disabledToggle = screen.getByRole("button", {
      name: "Toggle password visibility",
    });
    expect(disabledInput).toBeDisabled();
    expect(disabledToggle).toBeDisabled();
    await user.click(disabledToggle);
    expect(disabledInput).toHaveAttribute("type", "password");
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("TagInput", () => {
  it("adds tags on Enter, removes tags, emits hidden inputs for FormData, and passes axe", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <form data-testid="tag-form">
        <TagInput name="labels" defaultValue={["prod"]} />
      </form>,
    );

    const input = screen.getByRole("textbox", { name: "Add tag" });
    await user.type(input, "critical{Enter}");

    expect(screen.getByText("prod")).toBeInTheDocument();
    expect(screen.getByText("critical")).toBeInTheDocument();

    const form = screen.getByTestId("tag-form") as HTMLFormElement;
    expect(new FormData(form).getAll("labels")).toEqual(["prod", "critical"]);

    await user.click(screen.getByRole("button", { name: "Remove prod" }));
    expect(screen.queryByText("prod")).not.toBeInTheDocument();
    expect(new FormData(form).getAll("labels")).toEqual(["critical"]);

    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("LayerDialog", () => {
  it("opens on trigger click, closes via button and Escape, and passes axe", async () => {
    const user = userEvent.setup();

    render(
      <LayerDialog.Root>
        <LayerDialog.Trigger render={<Button>Open dialog</Button>} />
        <LayerDialog.Content>
          <LayerDialog.Title>Rotate token</LayerDialog.Title>
          <LayerDialog.Description>
            Creates a new signing key immediately.
          </LayerDialog.Description>
          <LayerDialog.Body>
            <p>Existing sessions stay valid for 24 hours.</p>
          </LayerDialog.Body>
          <LayerDialog.Actions>
            <LayerDialog.Action>Confirm rotation</LayerDialog.Action>
          </LayerDialog.Actions>
        </LayerDialog.Content>
      </LayerDialog.Root>,
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Open dialog" }));
    const dialog = await screen.findByRole("dialog");
    expect(dialog).toBeVisible();
    expect(screen.getByText("Rotate token")).toBeVisible();

    expect(await axe(document.body)).toHaveNoViolations();

    // Close via Close action button
    await user.click(screen.getByRole("button", { name: "Close" }));
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    // Reopen and close via Escape key
    await user.click(screen.getByRole("button", { name: "Open dialog" }));
    await screen.findByRole("dialog");
    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});

describe("DeleteResourceDialog", () => {
  it("keeps confirm disabled until exact resourceName is typed, then triggers onConfirm and passes axe", async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();

    render(
      <DeleteResourceDialog
        resourceName="prod-analytics"
        resourceType="database"
        trigger={<Button variant="destructive">Delete database</Button>}
        onConfirm={onConfirm}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Delete database" }));
    const dialog = await screen.findByRole("alertdialog");
    expect(dialog).toBeVisible();

    const confirmBtn = screen.getByRole("button", { name: "Delete database" });
    const input = screen.getByPlaceholderText("prod-analytics");

    expect(confirmBtn).toBeDisabled();

    // Wrong case should stay disabled (case-sensitive by default)
    await user.type(input, "PROD-ANALYTICS");
    expect(confirmBtn).toBeDisabled();

    // Clear and type exact resource name
    await user.clear(input);
    await user.type(input, "prod-analytics");
    expect(confirmBtn).toBeEnabled();

    expect(await axe(document.body)).toHaveNoViolations();

    await user.click(confirmBtn);
    expect(onConfirm).toHaveBeenCalledTimes(1);

    await waitFor(() => {
      expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    });
  });
});

describe("ClipboardText", () => {
  it("renders masked state, toggles reveal/hide, and passes axe", async () => {
    const user = userEvent.setup();
    const secret = "kumi_secret_9f8e7d6c";

    const { container } = render(
      <ClipboardText text={secret} masked title="Webhook Secret" />,
    );

    // Masked by default: secret is not shown, bullets are rendered
    expect(screen.queryByText(secret)).not.toBeInTheDocument();
    expect(screen.getByText("•".repeat(secret.length))).toBeInTheDocument();

    const revealBtn = screen.getByRole("button", { name: "Reveal value" });
    expect(revealBtn).toHaveAttribute("aria-pressed", "false");

    expect(await axe(container)).toHaveNoViolations();

    await user.click(revealBtn);
    expect(screen.getByText(secret)).toBeInTheDocument();
    const hideBtn = screen.getByRole("button", { name: "Hide value" });
    expect(hideBtn).toHaveAttribute("aria-pressed", "true");

    await user.click(hideBtn);
    expect(screen.queryByText(secret)).not.toBeInTheDocument();
    expect(screen.getByText("•".repeat(secret.length))).toBeInTheDocument();
  });
});

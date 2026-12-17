import * as React from "react";
import { renderToString } from "react-dom/server";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import {
  FormPatterns,
  validateServiceConfig,
} from "@/components/ui/form-patterns";

describe("FormPatterns", () => {
  it("renders cleanly on the server via renderToString", () => {
    const html = renderToString(<FormPatterns />);

    expect(html).toContain('data-slot="form-patterns"');
    expect(html).toContain("Service Identity &amp; Routing");
    expect(html).toContain("Tags &amp; Credentials");
    expect(html).toContain("Rollout &amp; Security Policies");
    expect(html).toContain("Save configuration");
  });

  it("displays Banner error summary and inline Field errors on invalid submit and focuses first invalid field", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    const { container } = render(<FormPatterns onSubmit={onSubmit} />);

    await user.click(
      screen.getByRole("button", { name: "Save configuration" }),
    );

    expect(onSubmit).not.toHaveBeenCalled();

    const errorBanner = screen.getByRole("alert");
    expect(errorBanner).toBeVisible();
    expect(errorBanner).toHaveTextContent(/Fix 3 validation errors/i);

    expect(
      container.querySelectorAll('[data-slot="field-error"]').length,
    ).toBeGreaterThanOrEqual(3);
    expect(
      screen.getAllByText(/Service name is required\./i).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText(/Endpoint URL is required\./i).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText(/Signing secret is required\./i).length,
    ).toBeGreaterThan(0);

    // Focus should move to the first invalid control
    const serviceNameInput = screen.getByLabelText(/Service name/i);
    expect(serviceNameInput).toHaveFocus();

    expect(await axe(container)).toHaveNoViolations();
  });

  it("clears errors when valid values are entered, calls async onSubmit, and shows success Banner", async () => {
    const user = userEvent.setup();
    let resolveSubmit!: () => void;
    const onSubmit = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveSubmit = resolve;
        }),
    );

    const { container } = render(<FormPatterns onSubmit={onSubmit} />);

    // First submit invalid to surface errors
    await user.click(
      screen.getByRole("button", { name: "Save configuration" }),
    );
    expect(screen.getByRole("alert")).toBeInTheDocument();

    // Fill valid values
    await user.type(screen.getByLabelText(/Service name/i), "billing-api");
    await user.type(
      screen.getByLabelText(/Endpoint URL/i),
      "https://api.acme.dev/hooks",
    );
    await user.type(
      screen.getByLabelText(/^Signing secret/i),
      "whsec_live_9876543210",
    );

    // Error banner clears once all invalid fields are fixed
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    // Submit valid form
    const submitButton = screen.getByRole("button", {
      name: "Save configuration",
    });
    await user.click(submitButton);

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        serviceName: "billing-api",
        environment: "production",
        region: "us-east-1",
        endpointUrl: "https://api.acme.dev/hooks",
        signingSecret: "whsec_live_9876543210",
        tags: ["edge", "api"],
        canaryRollouts: true,
        strictMtls: false,
      }),
    );

    // Async loading state while promise is pending
    expect(submitButton).toBeDisabled();
    expect(submitButton).toHaveAttribute("data-loading", "true");

    resolveSubmit();

    const successBanner = await screen.findByRole("status");
    expect(successBanner).toHaveTextContent("billing-api updated");
    expect(submitButton).not.toBeDisabled();

    expect(await axe(container)).toHaveNoViolations();
  });

  it("resets dirty edits and clears errors back to initial values", async () => {
    const user = userEvent.setup();
    const onReset = vi.fn();

    render(
      <FormPatterns
        defaultValues={{
          serviceName: "initial-service",
          endpointUrl: "https://initial.acme.dev",
          signingSecret: "whsec_initial_secret_01",
        }}
        onReset={onReset}
      />,
    );

    const resetButton = screen.getByRole("button", { name: "Reset" });
    expect(resetButton).toBeDisabled();
    expect(screen.getByText("No unsaved changes")).toBeInTheDocument();

    const serviceInput = screen.getByLabelText(/Service name/i);
    await user.clear(serviceInput);
    await user.type(serviceInput, "edited-service");

    expect(screen.getByText("Unsaved changes")).toBeInTheDocument();
    expect(resetButton).toBeEnabled();

    await user.click(resetButton);

    await waitFor(() => {
      expect(serviceInput).toHaveValue("initial-service");
    });
    expect(screen.getByText("No unsaved changes")).toBeInTheDocument();
    expect(resetButton).toBeDisabled();
    expect(onReset).toHaveBeenCalledTimes(1);
  });

  it("validates ServiceConfigValues via validateServiceConfig helper", () => {
    const invalid = validateServiceConfig({
      serviceName: "Bad Name!",
      environment: "",
      region: "",
      endpointUrl: "http://insecure.example.com",
      description: "x".repeat(241),
      tags: [],
      signingSecret: "short",
      canaryRollouts: false,
      strictMtls: false,
    });

    expect(invalid.serviceName).toBeDefined();
    expect(invalid.environment).toBeDefined();
    expect(invalid.region).toBeDefined();
    expect(invalid.endpointUrl).toBeDefined();
    expect(invalid.description).toBeDefined();
    expect(invalid.tags).toBeDefined();
    expect(invalid.signingSecret).toBeDefined();

    const valid = validateServiceConfig({
      serviceName: "edge-router",
      environment: "production",
      region: "global-edge",
      endpointUrl: "https://edge.acme.dev",
      description: "Primary edge router.",
      tags: ["edge"],
      signingSecret: "whsec_valid_secret_1234",
      canaryRollouts: true,
      strictMtls: true,
    });

    expect(valid).toEqual({});
  });

  it("passes axe accessibility check in initial state", async () => {
    const { container } = render(<FormPatterns />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

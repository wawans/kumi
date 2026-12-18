import * as React from "react";
import { renderToString } from "react-dom/server";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import sheetDoc from "@/pages/components/sheet";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  sheetContentVariants,
} from "@/components/ui/sheet";

describe("Sheet", () => {
  it("renders cleanly on the server via renderToString", () => {
    const html = renderToString(
      <Sheet>
        <SheetTrigger render={<Button>Open inspector</Button>} />
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Cluster inspector</SheetTitle>
            <SheetDescription>Inspect runtime metrics.</SheetDescription>
          </SheetHeader>
          <SheetBody>
            <p>Node details</p>
          </SheetBody>
          <SheetFooter>
            <SheetClose render={<Button variant="secondary">Close</Button>} />
          </SheetFooter>
        </SheetContent>
      </Sheet>,
    );

    expect(html).toContain("Open inspector");
    expect(html).toContain('data-slot="sheet-trigger"');
  });

  it("opens on trigger click, closes via Close button and Escape, and passes axe", async () => {
    const user = userEvent.setup();

    render(
      <Sheet>
        <SheetTrigger render={<Button>Open settings</Button>} />
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Webhook settings</SheetTitle>
            <SheetDescription>
              Configure delivery target and retries.
            </SheetDescription>
          </SheetHeader>
          <SheetBody>
            <p>Deliveries are signed with HMAC-SHA256.</p>
          </SheetBody>
          <SheetFooter>
            <SheetClose render={<Button variant="secondary">Done</Button>} />
          </SheetFooter>
        </SheetContent>
      </Sheet>,
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    // Open via trigger click
    await user.click(screen.getByRole("button", { name: "Open settings" }));
    const dialog = await screen.findByRole("dialog");
    expect(dialog).toBeVisible();
    expect(dialog).toHaveAttribute("data-slot", "sheet-content");
    expect(dialog).toHaveAttribute("data-side", "right");
    expect(dialog).toHaveAttribute("data-size", "base");
    expect(screen.getByText("Webhook settings")).toBeVisible();
    expect(
      screen.getByText("Deliveries are signed with HMAC-SHA256."),
    ).toBeVisible();

    expect(await axe(document.body)).toHaveNoViolations();

    // Close via built-in top-right Close button
    await user.click(screen.getByRole("button", { name: "Close" }));
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    // Reopen and close via Escape key
    await user.click(screen.getByRole("button", { name: "Open settings" }));
    await screen.findByRole("dialog");
    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    // Reopen and close via SheetClose footer button
    await user.click(screen.getByRole("button", { name: "Open settings" }));
    await screen.findByRole("dialog");
    await user.click(screen.getByRole("button", { name: "Done" }));
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  it('renders side="left" and side="bottom" with matching edge and size classes', async () => {
    const user = userEvent.setup();

    const { unmount } = render(
      <Sheet>
        <SheetTrigger render={<Button>Open left</Button>} />
        <SheetContent side="left" size="lg">
          <SheetHeader>
            <SheetTitle>Navigation drawer</SheetTitle>
            <SheetDescription>Switch active workspace.</SheetDescription>
          </SheetHeader>
          <SheetBody>
            <p>Workspace links</p>
          </SheetBody>
        </SheetContent>
      </Sheet>,
    );

    await user.click(screen.getByRole("button", { name: "Open left" }));
    const leftDialog = await screen.findByRole("dialog");
    expect(leftDialog).toHaveAttribute("data-side", "left");
    expect(leftDialog).toHaveAttribute("data-size", "lg");
    expect(leftDialog.className).toContain("left-0");
    expect(leftDialog.className).toContain("max-w-lg");
    expect(await axe(document.body)).toHaveNoViolations();

    unmount();

    render(
      <Sheet>
        <SheetTrigger render={<Button>Open bottom</Button>} />
        <SheetContent side="bottom" size="sm" showCloseButton={false}>
          <SheetHeader>
            <SheetTitle>Filter tray</SheetTitle>
            <SheetDescription>Narrow deployment history.</SheetDescription>
          </SheetHeader>
          <SheetBody>
            <p>Filter controls</p>
          </SheetBody>
          <SheetFooter>
            <SheetClose render={<Button variant="secondary">Apply</Button>} />
          </SheetFooter>
        </SheetContent>
      </Sheet>,
    );

    await user.click(screen.getByRole("button", { name: "Open bottom" }));
    const bottomDialog = await screen.findByRole("dialog");
    expect(bottomDialog).toHaveAttribute("data-side", "bottom");
    expect(bottomDialog).toHaveAttribute("data-size", "sm");
    expect(bottomDialog.className).toContain("bottom-0");
    expect(bottomDialog.className).toContain("max-h-[35vh]");
    expect(
      screen.queryByRole("button", { name: "Close" }),
    ).not.toBeInTheDocument();
    expect(await axe(document.body)).toHaveNoViolations();
  });

  it("exports sheetContentVariants with expected side and size presets", () => {
    expect(sheetContentVariants({ side: "right", size: "sm" })).toContain(
      "max-w-sm",
    );
    expect(sheetContentVariants({ side: "right", size: "xl" })).toContain(
      "max-w-2xl",
    );
    expect(sheetContentVariants({ side: "left", size: "full" })).toContain(
      "w-screen",
    );
    expect(sheetContentVariants({ side: "top", size: "base" })).toContain(
      "top-0",
    );
    expect(sheetContentVariants({ side: "bottom", size: "full" })).toContain(
      "h-screen",
    );
  });

  it("renders the LayerDialog & LayerCard style sheet example cleanly with zero axe violations", async () => {
    const user = userEvent.setup();
    const layeredExample = sheetDoc.examples.find(
      (example) => example.id === "layered-style",
    );
    expect(layeredExample).toBeDefined();

    render(<>{layeredExample!.render()}</>);

    expect(screen.getByText(/production · canary enabled/i)).toBeVisible();

    await user.click(
      screen.getByRole("button", { name: /open layered sheet/i }),
    );
    const dialog = await screen.findByRole("dialog");
    expect(dialog).toBeVisible();
    expect(dialog.className).toContain("bg-popover");
    expect(dialog.className).toContain("p-1.5");
    expect(dialog.querySelectorAll('[data-slot="layer-card"][data-layered="true"]')).toHaveLength(2);
    expect(screen.getByText("Deploy worker-api")).toBeVisible();
    expect(screen.getByText("Release Snapshot")).toBeVisible();
    expect(screen.getByText("Rollout Controls")).toBeVisible();

    expect(await axe(document.body)).toHaveNoViolations();

    // Update release channel and submit the layered sheet form
    const channelInput = screen.getByLabelText(/release channel/i);
    await user.clear(channelInput);
    await user.type(channelInput, "staging");
    await user.click(screen.getByRole("button", { name: /deploy release/i }));

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
    expect(screen.getByText(/staging · canary enabled/i)).toBeVisible();
  });
});

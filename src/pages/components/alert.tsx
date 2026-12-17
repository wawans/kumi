import * as React from "react";
import { SparkleIcon } from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

const doc: ComponentDoc = {
  slug: "alert",
  usage: `import { Alert } from "@/components/ui/alert";

export function Example() {
  return (
    <Alert variant="info" title="Heads up">
      A new update is ready to install.
    </Alert>
  );
}`,
  hero: {
    description:
      "Inline status banner with semantic tint fills, automatic icons per severity, and accessible live-region roles.",
    layout: "padded",
    code: `<div className="grid gap-2.5">
  <Alert title="General notice">
    Scheduled backups run automatically every day at midnight UTC.
  </Alert>
  <Alert variant="info" title="Update available">
    Version 2.4 includes faster builds and improved keyboard shortcuts.
  </Alert>
  <Alert variant="success" title="Deployment complete">
    All health checks passed and traffic is now routing to the new release.
  </Alert>
  <Alert variant="warning" title="Approaching monthly quota">
    You have used 88% of your included storage allowance.
  </Alert>
  <Alert variant="destructive" title="Could not save changes">
    Your session expired. Sign in again and retry your last action.
  </Alert>
</div>`,
    render: () => (
      <div className="grid gap-2.5">
        <Alert title="General notice">
          Scheduled backups run automatically every day at midnight UTC.
        </Alert>
        <Alert variant="info" title="Update available">
          Version 2.4 includes faster builds and improved keyboard shortcuts.
        </Alert>
        <Alert variant="success" title="Deployment complete">
          All health checks passed and traffic is now routing to the new
          release.
        </Alert>
        <Alert variant="warning" title="Approaching monthly quota">
          You have used 88% of your included storage allowance.
        </Alert>
        <Alert variant="destructive" title="Could not save changes">
          Your session expired. Sign in again and retry your last action.
        </Alert>
      </div>
    ),
  },
  examples: [
    {
      id: "icon-options",
      title: "Custom & Hidden Icons",
      description:
        "Override the default variant icon by passing any Phosphor icon to icon, or pass icon={null} for a text-only notice.",
      layout: "padded",
      code: `<div className="grid gap-2.5">
  <Alert
    variant="info"
    icon={<SparkleIcon weight="fill" aria-hidden />}
    title="New feature preview"
  >
    Try the updated search bar from the top navigation menu.
  </Alert>
  <Alert variant="success" icon={null}>
    Changes saved without errors.
  </Alert>
</div>`,
      render: () => (
        <div className="grid gap-2.5">
          <Alert
            variant="info"
            icon={<SparkleIcon weight="fill" aria-hidden />}
            title="New feature preview"
          >
            Try the updated search bar from the top navigation menu.
          </Alert>
          <Alert variant="success" icon={null}>
            Changes saved without errors.
          </Alert>
        </div>
      ),
    },
    {
      id: "with-action",
      title: "With Inline Action",
      description:
        "Compose interactive controls inside children when users should act immediately on a notice.",
      layout: "padded",
      code: `<Alert variant="warning" title="Payment method expires soon">
  <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
    <span>Your Visa ending in 4242 expires next month. Update billing to avoid interruptions.</span>
    <Button size="xs" variant="secondary">
      Update card
    </Button>
  </div>
</Alert>`,
      render: () => (
        <Alert variant="warning" title="Payment method expires soon">
          <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
            <span>
              Your Visa ending in 4242 expires next month. Update billing to
              avoid interruptions.
            </span>
            <Button size="xs" variant="secondary">
              Update card
            </Button>
          </div>
        </Alert>
      ),
    },
  ],
  exports: ["Alert", "alertVariants"],
  api: [
    {
      name: "Alert",
      description: "Inline status notice styled with semantic tint surface and text tokens.",
      props: [
        {
          name: "variant",
          type: '"default" | "info" | "success" | "warning" | "destructive"',
          default: '"default"',
          description: "Controls background tint, foreground color, default icon, and default ARIA role.",
        },
        {
          name: "title",
          type: "React.ReactNode",
          description: "Optional heading rendered above the description.",
        },
        {
          name: "icon",
          type: "React.ReactNode",
          description: "Custom leading icon. Omit for the automatic variant icon, or pass null to hide it.",
        },
        {
          name: "role",
          type: "React.AriaRole",
          default: '"alert" (warning/destructive) | "status" (other variants)',
          description: "Overrides the automatic live-region ARIA role.",
        },
        {
          name: "children",
          type: "React.ReactNode",
          description: "Body content rendered inside the alert description area.",
        },
      ],
    },
  ],
  notes: [
    "Alert assigns `role=\"alert\"` automatically for `warning` and `destructive` variants and `role=\"status\"` for `default`, `info`, and `success` variants.",
    "When passing a custom Phosphor icon to `icon`, add `aria-hidden` so screen readers do not announce decorative graphics.",
    "Passing `title` omits the default browser tooltip attribute on the wrapper `div` so structured JSX headings can be rendered cleanly.",
    "Use Alert for persistent inline messages inside forms or pages; use Toast for brief, dismissible confirmation feedback.",
  ],
};

export default doc;

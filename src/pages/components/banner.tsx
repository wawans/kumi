import * as React from "react";
import {
  ArrowSquareOutIcon,
  SparkleIcon,
  XIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";

function TrailingActionDemo() {
  const [dismissed, setDismissed] = React.useState<Record<string, boolean>>({});

  const dismiss = (key: string) =>
    setDismissed((prev) => ({ ...prev, [key]: true }));
  const hasDismissed = Object.values(dismissed).some(Boolean);

  return (
    <div className="grid gap-2.5">
      {!dismissed.default && (
        <Banner
          variant="default"
          title="Update available"
          description="Version 2.4 includes faster builds and improved keyboard navigation."
          action={
            <>
              <Banner.Action>Update</Banner.Action>
              <Banner.Action
                variant="ghost"
                aria-label="Dismiss update notice"
                icon={<XIcon aria-hidden="true" />}
                onClick={() => dismiss("default")}
              />
            </>
          }
        />
      )}
      {!dismissed.alert && (
        <Banner
          variant="alert"
          title="Session expiring"
          description="Your session will expire in 5 minutes due to inactivity."
          action={
            <>
              <Banner.Action>Extend session</Banner.Action>
              <Banner.Action
                variant="ghost"
                aria-label="Dismiss session notice"
                icon={<XIcon aria-hidden="true" />}
                onClick={() => dismiss("alert")}
              />
            </>
          }
        />
      )}
      {!dismissed.error && (
        <Banner
          variant="error"
          title="Save failed"
          description="Could not persist changes to the remote configuration store."
          action={
            <>
              <Banner.Action>Retry</Banner.Action>
              <Banner.Action
                variant="ghost"
                aria-label="Dismiss error notice"
                icon={<XIcon aria-hidden="true" />}
                onClick={() => dismiss("error")}
              />
            </>
          }
        />
      )}
      {!dismissed.success && (
        <Banner
          variant="success"
          title="Deployment verified"
          description="Canary traffic passed all latency and error-rate checks."
          action={
            <>
              <Banner.Action>Promote</Banner.Action>
              <Banner.Action
                variant="ghost"
                aria-label="Dismiss deployment notice"
                icon={<XIcon aria-hidden="true" />}
                onClick={() => dismiss("success")}
              />
            </>
          }
        />
      )}
      {!dismissed.secondary && (
        <Banner
          variant="secondary"
          title="Maintenance scheduled"
          description="Read-only database maintenance is planned for Sunday 02:00 UTC."
          action={
            <>
              <Banner.Action>Details</Banner.Action>
              <Banner.Action
                variant="ghost"
                aria-label="Dismiss maintenance notice"
                icon={<XIcon aria-hidden="true" />}
                onClick={() => dismiss("secondary")}
              />
            </>
          }
        />
      )}
      {hasDismissed && (
        <div className="flex justify-end">
          <Button
            size="xs"
            variant="secondary"
            onClick={() => setDismissed({})}
          >
            Restore dismissed banners
          </Button>
        </div>
      )}
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "banner",
  usage: `import { Banner } from "@/components/ui/banner";

export function Example() {
  return (
    <Banner
      variant="default"
      title="Update available"
      description="A new release is ready to install."
      action={<Banner.Action>Update</Banner.Action>}
    />
  );
}`,
  hero: {
    description:
      "Full-width contextual inline message bar with semantic tint variants, automatic Phosphor icons, accessible live-region roles, and accent-aware Banner.Action controls.",
    layout: "padded",
    code: `<div className="grid gap-2.5">
  <Banner
    variant="default"
    title="Update available"
    description="Version 2.4 includes faster builds and improved keyboard shortcuts."
  />
  <Banner
    variant="alert"
    title="Session expiring"
    description="Your authentication token expires in 5 minutes. Save any pending work."
  />
  <Banner
    variant="error"
    title="Save failed"
    description="We could not sync your workspace settings. Check your network and retry."
  />
  <Banner
    variant="success"
    title="Deployment complete"
    description="All health checks passed and production traffic is routed to v2.4.1."
  />
  <Banner
    variant="secondary"
    title="Maintenance scheduled"
    description="Planned read-only maintenance begins Sunday at 02:00 UTC."
  />
</div>`,
    render: () => (
      <div className="grid gap-2.5">
        <Banner
          variant="default"
          title="Update available"
          description="Version 2.4 includes faster builds and improved keyboard shortcuts."
        />
        <Banner
          variant="alert"
          title="Session expiring"
          description="Your authentication token expires in 5 minutes. Save any pending work."
        />
        <Banner
          variant="error"
          title="Save failed"
          description="We could not sync your workspace settings. Check your network and retry."
        />
        <Banner
          variant="success"
          title="Deployment complete"
          description="All health checks passed and production traffic is routed to v2.4.1."
        />
        <Banner
          variant="secondary"
          title="Maintenance scheduled"
          description="Planned read-only maintenance begins Sunday at 02:00 UTC."
        />
      </div>
    ),
  },
  examples: [
    {
      id: "with-action",
      title: "Trailing CTA & Dismiss Button",
      description:
        "Banner.Action reads its parent Banner's variant from context so default actions automatically match the banner's semantic accent. Pair with a ghost icon-only action for dismissal.",
      layout: "padded",
      code: `<Banner
  variant="error"
  title="Save failed"
  description="Could not persist changes to the remote configuration store."
  action={
    <>
      <Banner.Action>Retry</Banner.Action>
      <Banner.Action
        variant="ghost"
        aria-label="Dismiss error notice"
        icon={<XIcon aria-hidden="true" />}
        onClick={handleDismiss}
      />
    </>
  }
/>`,
      render: () => <TrailingActionDemo />,
    },
    {
      id: "multiple-and-link-actions",
      title: "Multiple & Link Actions",
      description:
        "Group multiple Banner.Action triggers inside a fragment, or pass href and external to render anchor links via Base UI Button's render prop. Disabled link actions fall back to a disabled button to block navigation.",
      layout: "padded",
      code: `<div className="grid gap-2.5">
  <Banner
    variant="error"
    title="Account past due"
    description="Invoice #1042 is 14 days overdue. Settle your balance to prevent service suspension."
    action={
      <>
        <Banner.Action>Pay now</Banner.Action>
        <Banner.Action variant="secondary">Go to billing</Banner.Action>
      </>
    }
  />
  <Banner
    variant="alert"
    title="Payment method expiring soon"
    description="Update your default card before the next billing cycle."
    action={
      <>
        <Banner.Action
          variant="secondary"
          href="https://example.com/docs/billing"
          external
          icon={<ArrowSquareOutIcon aria-hidden="true" />}
        >
          View docs
        </Banner.Action>
        <Banner.Action href="#billing" onClick={(e) => e.preventDefault()}>
          Manage payments
        </Banner.Action>
      </>
    }
  />
</div>`,
      render: () => (
        <div className="grid gap-2.5">
          <Banner
            variant="error"
            title="Account past due"
            description="Invoice #1042 is 14 days overdue. Settle your balance to prevent service suspension."
            action={
              <>
                <Banner.Action>Pay now</Banner.Action>
                <Banner.Action variant="secondary">Go to billing</Banner.Action>
              </>
            }
          />
          <Banner
            variant="alert"
            title="Payment method expiring soon"
            description="Update your default card before the next billing cycle."
            action={
              <>
                <Banner.Action
                  variant="secondary"
                  href="https://example.com/docs/billing"
                  external
                  icon={<ArrowSquareOutIcon aria-hidden="true" />}
                >
                  View docs
                </Banner.Action>
                <Banner.Action
                  href="#billing"
                  onClick={(e) => e.preventDefault()}
                >
                  Manage payments
                </Banner.Action>
              </>
            }
          />
        </div>
      ),
    },
    {
      id: "compact-size",
      title: "Compact Size (sm)",
      description:
        'Use size="sm" inside dialogs or dense panels. Passing a Link as action renders it inline with the description; Banner.Action buttons automatically scale down to xs.',
      layout: "padded",
      code: `<div className="grid gap-2.5">
  <Banner
    size="sm"
    variant="default"
    description="DNS records for this domain are managed in an external zone."
    action={
      <Link variant="current" href="#dns" onClick={(e) => e.preventDefault()}>
        Manage DNS settings
      </Link>
    }
  />
  <Banner
    size="sm"
    variant="alert"
    description="Webhook retries are paused while the endpoint returns 503."
    action={
      <>
        <Banner.Action>Resume</Banner.Action>
        <Banner.Action
          variant="ghost"
          aria-label="Dismiss"
          icon={<XIcon aria-hidden="true" />}
        />
      </>
    }
  />
  <Banner
    size="sm"
    variant="secondary"
    description="Preview mode is active. Changes are not saved to production."
  />
</div>`,
      render: () => (
        <div className="grid gap-2.5">
          <Banner
            size="sm"
            variant="default"
            description="DNS records for this domain are managed in an external zone."
            action={
              <Link
                variant="current"
                href="#dns"
                onClick={(e) => e.preventDefault()}
              >
                Manage DNS settings
              </Link>
            }
          />
          <Banner
            size="sm"
            variant="alert"
            description="Webhook retries are paused while the endpoint returns 503."
            action={
              <>
                <Banner.Action>Resume</Banner.Action>
                <Banner.Action
                  variant="ghost"
                  aria-label="Dismiss"
                  icon={<XIcon aria-hidden="true" />}
                />
              </>
            }
          />
          <Banner
            size="sm"
            variant="secondary"
            description="Preview mode is active. Changes are not saved to production."
          />
        </div>
      ),
    },
    {
      id: "custom-icon-and-content",
      title: "Custom Icons & Free-Form Content",
      description:
        "Override the default semantic icon with any Phosphor icon, suppress it with icon={null}, or pass free-form children directly.",
      layout: "padded",
      code: `<div className="grid gap-2.5">
  <Banner
    variant="default"
    icon={<SparkleIcon weight="fill" aria-hidden="true" />}
    title="Beta workflow enabled"
    description={
      <span>
        Automated preview deployments are active for{" "}
        <strong className="font-semibold">main</strong> and pull requests.
      </span>
    }
  />
  <Banner variant="success" icon={null}>
    All workspace environment variables synced cleanly.
  </Banner>
</div>`,
      render: () => (
        <div className="grid gap-2.5">
          <Banner
            variant="default"
            icon={<SparkleIcon weight="fill" aria-hidden="true" />}
            title="Beta workflow enabled"
            description={
              <span>
                Automated preview deployments are active for{" "}
                <strong className="font-semibold">main</strong> and pull
                requests.
              </span>
            }
          />
          <Banner variant="success" icon={null}>
            All workspace environment variables synced cleanly.
          </Banner>
        </div>
      ),
    },
  ],
  exports: ["Banner", "BannerAction", "bannerVariants"],
  api: [
    {
      name: "Banner",
      description:
        "Full-width contextual inline message bar providing variant and size context to nested Banner.Action items.",
      props: [
        {
          name: "variant",
          type: '"default" | "alert" | "error" | "success" | "secondary"',
          default: '"default"',
          description:
            "Controls semantic tint background, foreground, hairline ring, default Phosphor icon, ARIA role, and Banner.Action accent mapping.",
        },
        {
          name: "size",
          type: '"base" | "sm"',
          default: '"base"',
          description:
            'Standard full-width sizing or compact "sm" layout for dialogs and tight panels (auto-sizes Banner.Action to xs and renders Link actions inline).',
        },
        {
          name: "icon",
          type: "React.ReactNode",
          description:
            "Custom leading icon element. Omit for the automatic variant icon, or pass null to hide.",
        },
        {
          name: "title",
          type: "React.ReactNode",
          description: "Optional heading rendered above the banner description.",
        },
        {
          name: "description",
          type: "React.ReactNode",
          description:
            "Secondary message body (accepts plain strings or rich JSX).",
        },
        {
          name: "text",
          type: "React.ReactNode",
          description: "Shorthand text body when no description is provided.",
        },
        {
          name: "action",
          type: "React.ReactNode",
          description:
            'Trailing CTA slot (one or more Banner.Action items in a fragment) or an inline Link in size="sm".',
        },
        {
          name: "role",
          type: "React.AriaRole",
          default: '"alert" (alert/error) | "status" (other variants)',
          description: "Overrides the automatic live-region ARIA role.",
        },
        {
          name: "children",
          type: "React.ReactNode",
          description:
            "Free-form body content when used without structured description/text props.",
        },
      ],
    },
    {
      name: "Banner.Action (BannerAction)",
      description:
        "Accent-aware action button or link built on Kumi Button that adapts to its parent Banner's variant and size.",
      props: [
        {
          name: "variant",
          type: '"default" | "secondary" | "ghost"',
          default: '"default"',
          description:
            '"default" maps to info/warning/destructive/success/secondary Button styling based on the parent Banner; "ghost" suits icon-only dismiss controls.',
        },
        {
          name: "size",
          type: '"xs" | "sm" | "base" | "lg"',
          default: '"sm" (in base Banner) | "xs" (in sm Banner)',
          description: "Overrides the automatic size inherited from Banner.",
        },
        {
          name: "href",
          type: "string",
          description:
            "Renders an anchor element via Base UI Button's render prop unless disabled or loading.",
        },
        {
          name: "external",
          type: "boolean",
          default: "false",
          description:
            'When true with href, applies target="_blank" and rel="noopener noreferrer".',
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description:
            "Disables the control; when href is also set, renders a disabled <button> instead of <a> so navigation is blocked.",
        },
        {
          name: "icon",
          type: "React.ReactNode",
          description:
            "Leading icon forwarded to Button. When passed without children, defaults shape to square.",
        },
      ],
    },
  ],
  notes: [
    'Banner assigns `role="alert"` automatically on `alert` and `error` variants and `role="status"` on `default`, `success`, and `secondary` variants.',
    "Icon-only dismiss controls (`Banner.Action` with `variant=\"ghost\"` and an `icon`) must include an accessible `aria-label` (for example, `aria-label=\"Dismiss\"`) and `aria-hidden` on the icon.",
    'When `Banner.Action` receives `href`, it composes an `<a>` via Base UI Button\'s `render` prop (never `asChild`). Setting `disabled` falls back to a native disabled `<button>` so navigation cannot occur.',
    'In compact `size="sm"` banners inside dialogs, prefer passing a Kumi `<Link variant="current">` as `action` so the notice supports surrounding content without competing with the dialog\'s primary button.',
  ],
};

export default doc;

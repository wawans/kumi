import * as React from "react";
import { GearSixIcon, TrashIcon } from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { LayerDialog } from "@/components/ui/layer-dialog";
import { Switch } from "@/components/ui/switch";

function StandardFormLayerDialogDemo() {
  const [open, setOpen] = React.useState(false);

  return (
    <LayerDialog.Root open={open} onOpenChange={setOpen}>
      <LayerDialog.Trigger
        render={
          <Button variant="primary" icon={<GearSixIcon aria-hidden />}>
            Configure custom domain
          </Button>
        }
      />
      <LayerDialog.Content>
        <LayerDialog.Title>Configure custom domain</LayerDialog.Title>
        <LayerDialog.Description>
          Connect a domain to your service. Scroll down to review TLS and
          caching options — the header stays pinned while the body scrolls.
        </LayerDialog.Description>
        <LayerDialog.Body>
          <div className="grid gap-4">
            <Field label="Hostname" required>
              <Input name="hostname" defaultValue="api.example.com" />
            </Field>
            <Field label="Display label" required={false}>
              <Input name="displayName" defaultValue="Production API" />
            </Field>
            <LayerDialog.Separator />
            <Field
              label="Automatic HTTPS redirects"
              description="Redirect plain HTTP requests to HTTPS with a 301 status."
              controlFirst
            >
              <Switch defaultChecked />
            </Field>
            <Field
              label="Strict transport security"
              description="Instruct browsers to only connect over HTTPS for one year."
              controlFirst
            >
              <Switch defaultChecked />
            </Field>
            <LayerDialog.Separator />
            <div className="grid gap-2 text-xs text-muted-foreground">
              <p className="font-medium text-foreground">DNS verification</p>
              <p>
                Add a CNAME record pointing{" "}
                <code className="font-mono text-foreground">api.example.com</code>{" "}
                to your project target. Provisioning typically completes within
                two minutes after DNS propagation.
              </p>
              <p>
                Existing certificates renew automatically thirty days before
                expiration without downtime.
              </p>
            </div>
          </div>
        </LayerDialog.Body>
        <LayerDialog.Actions dismissLabel="Cancel">
          <LayerDialog.Action onClick={() => setOpen(false)}>
            Save domain
          </LayerDialog.Action>
        </LayerDialog.Actions>
      </LayerDialog.Content>
    </LayerDialog.Root>
  );
}

function DismissDisabledDemo() {
  const [open, setOpen] = React.useState(false);
  const [saving, setSaving] = React.useState(false);

  const handleDeploy = () => {
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setOpen(false);
    }, 1500);
  };

  return (
    <LayerDialog.Root
      open={open}
      onOpenChange={setOpen}
      dismissDisabled={saving}
    >
      <LayerDialog.Trigger
        render={<Button variant="secondary">Publish release…</Button>}
      />
      <LayerDialog.Content size="sm">
        <LayerDialog.Title>Publish release v2.4.0</LayerDialog.Title>
        <LayerDialog.Description>
          While publishing is in progress, Escape, backdrop clicks, and Cancel
          are locked so the request is not interrupted.
        </LayerDialog.Description>
        <LayerDialog.Body>
          <p className="text-sm text-muted-foreground">
            {saving
              ? "Uploading build artifacts and verifying health checks…"
              : "This will roll out v2.4.0 to all production regions."}
          </p>
        </LayerDialog.Body>
        <LayerDialog.Actions dismissLabel="Cancel">
          <LayerDialog.Action loading={saving} onClick={handleDeploy}>
            {saving ? "Publishing…" : "Publish now"}
          </LayerDialog.Action>
        </LayerDialog.Actions>
      </LayerDialog.Content>
    </LayerDialog.Root>
  );
}

const doc: ComponentDoc = {
  slug: "layer-dialog",
  usage: `import { LayerDialog } from "@/components/ui/layer-dialog";
import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <LayerDialog.Root>
      <LayerDialog.Trigger render={<Button>Open dialog</Button>} />
      <LayerDialog.Content>
        <LayerDialog.Title>Invite member</LayerDialog.Title>
        <LayerDialog.Description>Send an email invite to join this workspace.</LayerDialog.Description>
        <LayerDialog.Body>…form fields…</LayerDialog.Body>
        <LayerDialog.Actions dismissLabel="Cancel">
          <LayerDialog.Action>Send invite</LayerDialog.Action>
        </LayerDialog.Actions>
      </LayerDialog.Content>
    </LayerDialog.Root>
  );
}`,
  hero: {
    description:
      "Structured two-layer dialog with a crisp card surface inside an elevated shell, a ScrollArea body, and footer actions placed below the surface.",
    code: `<LayerDialog.Root>
  <LayerDialog.Trigger
    render={
      <Button variant="primary" icon={<GearSixIcon aria-hidden />}>
        Configure custom domain
      </Button>
    }
  />
  <LayerDialog.Content>
    <LayerDialog.Title>Configure custom domain</LayerDialog.Title>
    <LayerDialog.Description>
      Connect a domain to your service. Scroll down to review TLS and caching options.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <div className="grid gap-4">
        <Field label="Hostname" required>
          <Input name="hostname" defaultValue="api.example.com" />
        </Field>
        <LayerDialog.Separator />
        <Field label="Automatic HTTPS redirects" controlFirst>
          <Switch defaultChecked />
        </Field>
      </div>
    </LayerDialog.Body>
    <LayerDialog.Actions dismissLabel="Cancel">
      <LayerDialog.Action>Save domain</LayerDialog.Action>
    </LayerDialog.Actions>
  </LayerDialog.Content>
</LayerDialog.Root>`,
    render: () => <StandardFormLayerDialogDemo />,
  },
  examples: [
    {
      id: "alert-mode",
      title: "Critical Confirmation (LayerDialog.Alert)",
      description:
        "Use LayerDialog.Alert for destructive actions. It renders Base UI AlertDialog (role=alertdialog), blocks backdrop dismissal, and defaults the dismiss label to Cancel.",
      code: `<LayerDialog.Alert>
  <LayerDialog.Trigger
    render={
      <Button variant="secondary-destructive" icon={<TrashIcon aria-hidden />}>
        Delete service…
      </Button>
    }
  />
  <LayerDialog.Content size="sm">
    <LayerDialog.Title>Delete service</LayerDialog.Title>
    <LayerDialog.Description>
      This permanently removes the service and cannot be undone.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <p className="text-sm text-muted-foreground">
        Active deployments and routing rules will be deleted immediately.
        Database backups and audit logs stay in your account.
      </p>
    </LayerDialog.Body>
    <LayerDialog.Actions>
      <LayerDialog.Action variant="destructive">
        Delete service
      </LayerDialog.Action>
    </LayerDialog.Actions>
  </LayerDialog.Content>
</LayerDialog.Alert>`,
      render: () => (
        <LayerDialog.Alert>
          <LayerDialog.Trigger
            render={
              <Button
                variant="secondary-destructive"
                icon={<TrashIcon aria-hidden />}
              >
                Delete service…
              </Button>
            }
          />
          <LayerDialog.Content size="sm">
            <LayerDialog.Title>Delete service</LayerDialog.Title>
            <LayerDialog.Description>
              This permanently removes the service and cannot be undone.
            </LayerDialog.Description>
            <LayerDialog.Body>
              <p className="text-sm text-muted-foreground">
                Active deployments and routing rules will be deleted
                immediately. Database backups and audit logs stay in your
                account.
              </p>
            </LayerDialog.Body>
            <LayerDialog.Actions>
              <LayerDialog.Action variant="destructive">
                Delete service
              </LayerDialog.Action>
            </LayerDialog.Actions>
          </LayerDialog.Content>
        </LayerDialog.Alert>
      ),
    },
    {
      id: "informational-scroll",
      title: "Informational Scrollable Dialog",
      description:
        "Omitting LayerDialog.Actions displays the top-right close button automatically. Scrolling the body folds away the description and adds a header divider.",
      code: `<LayerDialog.Root>
  <LayerDialog.Trigger render={<Button>Keyboard shortcuts</Button>} />
  <LayerDialog.Content size="sm">
    <LayerDialog.Title>Keyboard shortcuts</LayerDialog.Title>
    <LayerDialog.Description>
      Scroll the list below to see the description collapse smoothly.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <div className="flex flex-col gap-3">
        {Array.from({ length: 18 }, (_, i) => (
          <p key={i} className="text-sm text-muted-foreground">
            Shortcut group {i + 1} — Press ⌘K to search or ⌘/ for help.
          </p>
        ))}
      </div>
    </LayerDialog.Body>
  </LayerDialog.Content>
</LayerDialog.Root>`,
      render: () => (
        <LayerDialog.Root>
          <LayerDialog.Trigger render={<Button>Keyboard shortcuts</Button>} />
          <LayerDialog.Content size="sm">
            <LayerDialog.Title>Keyboard shortcuts</LayerDialog.Title>
            <LayerDialog.Description>
              Scroll the list below to see the description collapse smoothly and
              the header gain a hairline divider.
            </LayerDialog.Description>
            <LayerDialog.Body>
              <div className="flex flex-col gap-3">
                {Array.from({ length: 18 }, (_, i) => (
                  <p key={i} className="text-sm text-muted-foreground">
                    Shortcut group {i + 1} — Press ⌘K to search or ⌘/ for help.
                  </p>
                ))}
              </div>
            </LayerDialog.Body>
          </LayerDialog.Content>
        </LayerDialog.Root>
      ),
    },
    {
      id: "dismiss-disabled",
      title: "Lock Dismissal During Async Work",
      description:
        "Set dismissDisabled on LayerDialog.Root or LayerDialog.Alert while an async request is running to prevent Escape, backdrop, or Cancel dismissal.",
      code: `function DismissDisabledDemo() {
  const [open, setOpen] = React.useState(false);
  const [saving, setSaving] = React.useState(false);

  const handleDeploy = () => {
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setOpen(false);
    }, 1500);
  };

  return (
    <LayerDialog.Root open={open} onOpenChange={setOpen} dismissDisabled={saving}>
      <LayerDialog.Trigger render={<Button>Publish release…</Button>} />
      <LayerDialog.Content size="sm">
        <LayerDialog.Title>Publish release v2.4.0</LayerDialog.Title>
        <LayerDialog.Description>
          Dismissal is locked while publishing is running.
        </LayerDialog.Description>
        <LayerDialog.Body>
          <p className="text-sm text-muted-foreground">
            {saving ? "Uploading build artifacts…" : "Ready to roll out v2.4.0."}
          </p>
        </LayerDialog.Body>
        <LayerDialog.Actions dismissLabel="Cancel">
          <LayerDialog.Action loading={saving} onClick={handleDeploy}>
            {saving ? "Publishing…" : "Publish now"}
          </LayerDialog.Action>
        </LayerDialog.Actions>
      </LayerDialog.Content>
    </LayerDialog.Root>
  );
}`,
      render: () => <DismissDisabledDemo />,
    },
    {
      id: "sizes-and-alignment",
      title: "Sizes & Vertical Alignment",
      description:
        "Choose sm (448px), base (576px), lg (672px), or xl (768px) widths, and use verticalAlign=\"top\" when dialog content grows dynamically.",
      code: `<div className="flex flex-wrap gap-2">
  {(["sm", "base", "lg", "xl"] as const).map((size) => (
    <LayerDialog.Root key={size}>
      <LayerDialog.Trigger render={<Button size="sm">Size {size}</Button>} />
      <LayerDialog.Content size={size}>
        <LayerDialog.Title>Dialog size: {size}</LayerDialog.Title>
        <LayerDialog.Description>
          Responsive width capped neatly to the viewport on small screens.
        </LayerDialog.Description>
        <LayerDialog.Body>
          <p className="text-sm text-muted-foreground">
            Use larger sizes for multi-column forms or detailed comparisons.
          </p>
        </LayerDialog.Body>
      </LayerDialog.Content>
    </LayerDialog.Root>
  ))}

  <LayerDialog.Root>
    <LayerDialog.Trigger render={<Button size="sm" variant="outline">Top aligned</Button>} />
    <LayerDialog.Content verticalAlign="top" size="base">
      <LayerDialog.Title>Top-aligned dialog</LayerDialog.Title>
      <LayerDialog.Description>
        Anchored 10vh from the top so expanding sections do not shift the header upward.
      </LayerDialog.Description>
      <LayerDialog.Body>
        <p className="text-sm text-muted-foreground">
          Ideal for dialogs with searchable lists or conditional form fields.
        </p>
      </LayerDialog.Body>
    </LayerDialog.Content>
  </LayerDialog.Root>
</div>`,
      render: () => (
        <div className="flex flex-wrap gap-2">
          {(["sm", "base", "lg", "xl"] as const).map((size) => (
            <LayerDialog.Root key={size}>
              <LayerDialog.Trigger
                render={<Button size="sm">Size {size}</Button>}
              />
              <LayerDialog.Content size={size}>
                <LayerDialog.Title>Dialog size: {size}</LayerDialog.Title>
                <LayerDialog.Description>
                  Responsive width capped neatly to the viewport on small
                  screens.
                </LayerDialog.Description>
                <LayerDialog.Body>
                  <p className="text-sm text-muted-foreground">
                    Use larger sizes for multi-column forms or detailed
                    comparisons.
                  </p>
                </LayerDialog.Body>
              </LayerDialog.Content>
            </LayerDialog.Root>
          ))}
          <LayerDialog.Root>
            <LayerDialog.Trigger
              render={
                <Button size="sm" variant="outline">
                  Top aligned
                </Button>
              }
            />
            <LayerDialog.Content verticalAlign="top" size="base">
              <LayerDialog.Title>Top-aligned dialog</LayerDialog.Title>
              <LayerDialog.Description>
                Anchored 10vh from the top so expanding sections do not shift
                the header upward.
              </LayerDialog.Description>
              <LayerDialog.Body>
                <p className="text-sm text-muted-foreground">
                  Ideal for dialogs with searchable lists or conditional form
                  fields.
                </p>
              </LayerDialog.Body>
            </LayerDialog.Content>
          </LayerDialog.Root>
        </div>
      ),
    },
  ],
  exports: [
    "LayerDialog",
    "LayerDialogRoot",
    "LayerDialogAlert",
    "LayerDialogTrigger",
    "LayerDialogContent",
    "LayerDialogTitle",
    "LayerDialogDescription",
    "LayerDialogBody",
    "LayerDialogSeparator",
    "LayerDialogActions",
    "LayerDialogAction",
    "layerDialogContentVariants",
  ],
  api: [
    {
      name: "LayerDialog.Root / LayerDialog.Alert",
      description:
        "Dialog root (Base UI Dialog) and critical alert root (Base UI AlertDialog).",
      props: [
        {
          name: "open",
          type: "boolean",
          description: "Controlled open state.",
        },
        {
          name: "defaultOpen",
          type: "boolean",
          default: "false",
          description: "Initial open state when uncontrolled.",
        },
        {
          name: "onOpenChange",
          type: "(open: boolean, eventDetails: ChangeEventDetails) => void",
          description: "Callback fired when the open state changes (blocked when closing while dismissDisabled is true).",
        },
        {
          name: "dismissDisabled",
          type: "boolean",
          default: "false",
          description: "Prevents dismissing via Escape, backdrop click, or dismiss buttons.",
        },
      ],
    },
    {
      name: "LayerDialog.Content",
      description:
        "Two-layer shell that automatically sorts Title/Description into the pinned header, Body into the card surface, and Actions into the shell footer.",
      props: [
        {
          name: "size",
          type: '"sm" | "base" | "lg" | "xl"',
          default: '"base"',
          description: "Maximum dialog width on desktop viewports (448px to 768px).",
        },
        {
          name: "verticalAlign",
          type: '"center" | "top"',
          default: '"center"',
          description: "Vertical placement in the viewport; top anchors at 10vh.",
        },
        {
          name: "showCloseButton",
          type: "boolean",
          default: "true",
          description: "Controls the automatic header X button when no Actions footer is present and not in Alert mode.",
        },
        {
          name: "closeLabel",
          type: "string",
          default: '"Close"',
          description: "Accessible label and tooltip title for the header X button.",
        },
      ],
    },
    {
      name: "LayerDialog.Actions",
      description:
        "Footer bar rendered below the card surface with an automatic dismiss button followed by your primary action.",
      props: [
        {
          name: "dismissLabel",
          type: "string",
          default: '"Close" (or "Cancel" in Alert mode)',
          description: "Label for the automatic dismiss button.",
        },
      ],
    },
    {
      name: "LayerDialog.Action",
      description: "The primary confirmation button inside LayerDialog.Actions.",
      props: [
        {
          name: "variant",
          type: '"primary" | "destructive"',
          default: '"primary"',
          description: "Visual emphasis for the footer confirmation button.",
        },
        {
          name: "loading",
          type: "boolean",
          default: "false",
          description: "Shows a spinner and disables clicks during async submission.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables the action button.",
        },
      ],
    },
  ],
  notes: [
    "LayerDialog.Content inspects direct children by component type: Title and Description move into the pinned header, Body scrolls inside a ScrollArea, and Actions sit below the white card surface.",
    "When LayerDialog.Actions is present, the top-right X button is hidden automatically and replaced by the footer dismiss button to avoid duplicate close controls.",
    "LayerDialog.Body uses ScrollArea internally and tracks scroll position so LayerDialog.Description folds smoothly when scrolled and the header shows a hairline bottom divider.",
    "Use LayerDialog.Separator inside LayerDialog.Body for full-bleed horizontal dividers that span edge-to-edge through body padding.",
  ],
};

export default doc;

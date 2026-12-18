import * as React from "react";
import {
  HardDrivesIcon,
  ShieldCheckIcon,
  SidebarSimpleIcon,
  SlidersHorizontalIcon,
  StackIcon,
  XIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { LayerCard } from "@/components/ui/layer-card";
import { Separator } from "@/components/ui/separator";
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
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

function QuickSettingsSheetDemo() {
  const [open, setOpen] = React.useState(false);
  const [endpoint, setEndpoint] = React.useState("https://api.kumi.dev/v1");
  const [savedEndpoint, setSavedEndpoint] = React.useState(
    "https://api.kumi.dev/v1",
  );
  const [autoRetry, setAutoRetry] = React.useState(true);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSavedEndpoint(endpoint.trim() || savedEndpoint);
    setOpen(false);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button
              variant="primary"
              icon={<SlidersHorizontalIcon aria-hidden />}
            >
              Configure webhook
            </Button>
          }
        />
        <SheetContent>
          <form
            onSubmit={handleSubmit}
            className="flex min-h-0 flex-1 flex-col"
          >
            <SheetHeader>
              <SheetTitle>Webhook settings</SheetTitle>
              <SheetDescription>
                Manage delivery target and retry policy for workspace events.
              </SheetDescription>
            </SheetHeader>
            <SheetBody className="flex flex-col gap-4">
              <Field label="Target URL" required>
                <Input
                  name="endpoint"
                  value={endpoint}
                  onChange={(e) => setEndpoint(e.target.value)}
                  placeholder="https://example.com/webhooks"
                  required
                />
              </Field>
              <Field
                label="Automatic retries"
                description="Retry failed 5xx deliveries with exponential backoff."
                controlFirst
              >
                <Switch
                  checked={autoRetry}
                  onCheckedChange={setAutoRetry}
                />
              </Field>
            </SheetBody>
            <SheetFooter>
              <SheetClose
                render={<Button variant="secondary">Cancel</Button>}
              />
              <Button type="submit" variant="primary">
                Save settings
              </Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
      <span className="text-xs text-muted-foreground">
        Active target:{" "}
        <strong className="font-medium text-foreground">{savedEndpoint}</strong>
      </span>
    </div>
  );
}

const SIDES = ["right", "left", "top", "bottom"] as const;

function SheetSidesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {SIDES.map((side) => (
        <Sheet key={side}>
          <SheetTrigger
            render={
              <Button
                variant="secondary"
                icon={<SidebarSimpleIcon aria-hidden />}
              >
                Open {side}
              </Button>
            }
          />
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle className="capitalize">{side} sheet</SheetTitle>
              <SheetDescription>
                Anchored to the {side} edge of the viewport with smooth slide
                transitions.
              </SheetDescription>
            </SheetHeader>
            <SheetBody>
              <p className="text-sm text-muted-foreground">
                Use left or right sheets for navigation drawers and resource
                inspectors, and top or bottom sheets for contextual filters or
                command trays.
              </p>
            </SheetBody>
            <SheetFooter>
              <SheetClose render={<Button variant="secondary">Close</Button>} />
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  );
}

const SIZES = [
  { id: "sm", label: "Small (sm)", detail: "max-w-sm" },
  { id: "base", label: "Base (base)", detail: "max-w-md" },
  { id: "lg", label: "Large (lg)", detail: "max-w-lg" },
  { id: "xl", label: "Extra Large (xl)", detail: "max-w-2xl" },
  { id: "full", label: "Full (full)", detail: "w-screen" },
] as const;

function SheetSizesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {SIZES.map((preset) => (
        <Sheet key={preset.id}>
          <SheetTrigger
            render={<Button variant="secondary">{preset.label}</Button>}
          />
          <SheetContent side="right" size={preset.id}>
            <SheetHeader>
              <SheetTitle>{preset.label} sheet</SheetTitle>
              <SheetDescription>
                Width preset mapped to <code className="font-mono text-xs">{preset.detail}</code> on
                left and right drawers.
              </SheetDescription>
            </SheetHeader>
            <SheetBody>
              <p className="text-sm text-muted-foreground">
                Pick <code className="font-mono text-xs">sm</code> for compact
                filter panels, <code className="font-mono text-xs">base</code>{" "}
                or <code className="font-mono text-xs">lg</code> for detail
                inspectors, and <code className="font-mono text-xs">xl</code>{" "}
                or <code className="font-mono text-xs">full</code> for complex
                editors and diffs.
              </p>
            </SheetBody>
            <SheetFooter>
              <SheetClose render={<Button variant="secondary">Done</Button>} />
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  );
}

function ResourceInspectorSheetDemo() {
  const [open, setOpen] = React.useState(false);
  const [replicas, setReplicas] = React.useState("4");
  const [readReplicas, setReadReplicas] = React.useState(true);
  const [maintenanceWindow, setMaintenanceWindow] = React.useState(
    "Sunday 02:00 UTC",
  );
  const [notes, setNotes] = React.useState(
    "Primary ledger cluster for EU billing ingestion.",
  );

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="secondary" icon={<HardDrivesIcon aria-hidden />}>
            Inspect prod-ledger-db
          </Button>
        }
      />
      <SheetContent side="right" size="lg">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setOpen(false);
          }}
          className="flex min-h-0 flex-1 flex-col"
        >
          <SheetHeader>
            <div className="flex items-center gap-2">
              <SheetTitle>prod-ledger-db</SheetTitle>
              <Badge variant="success" appearance="dot">
                Healthy
              </Badge>
            </div>
            <SheetDescription>
              PostgreSQL 16 · eu-central-1 · Last deployed 14m ago
            </SheetDescription>
          </SheetHeader>
          <SheetBody className="flex flex-col gap-5">
            <section className="grid grid-cols-2 gap-3 rounded-md bg-muted/60 p-3 ring-1 ring-border">
              <div>
                <div className="text-xs text-muted-foreground">Compute</div>
                <div className="mt-0.5 text-sm font-medium text-foreground">
                  4 vCPU · 16 GiB
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Storage</div>
                <div className="mt-0.5 text-sm font-medium text-foreground">
                  312 / 500 GiB
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">P95 latency</div>
                <div className="mt-0.5 text-sm font-medium text-foreground">
                  3.8 ms
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Connections</div>
                <div className="mt-0.5 text-sm font-medium text-foreground">
                  84 / 200
                </div>
              </div>
            </section>

            <Separator />

            <section className="flex flex-col gap-4">
              <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Scaling & Operations
              </h3>
              <Field
                label="Pool replicas"
                description="Warm connection poolers distributed across availability zones."
              >
                <Input
                  name="replicas"
                  type="number"
                  min={1}
                  max={16}
                  value={replicas}
                  onChange={(e) => setReplicas(e.target.value)}
                />
              </Field>
              <Field
                label="Route read queries to replicas"
                description="Automatically offload SELECT statements to regional read nodes."
                controlFirst
              >
                <Switch
                  checked={readReplicas}
                  onCheckedChange={setReadReplicas}
                />
              </Field>
              <Field label="Maintenance window">
                <Input
                  name="maintenanceWindow"
                  value={maintenanceWindow}
                  onChange={(e) => setMaintenanceWindow(e.target.value)}
                />
              </Field>
              <Field label="Operator notes" required={false}>
                <Textarea
                  name="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </Field>
            </section>
          </SheetBody>
          <SheetFooter>
            <SheetClose render={<Button variant="secondary">Cancel</Button>} />
            <Button type="submit" variant="primary">
              Apply configuration
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}

function LayeredStyleSheetDemo() {
  const [open, setOpen] = React.useState(false);
  const [channel, setChannel] = React.useState("production");
  const [canaryRollout, setCanaryRollout] = React.useState(true);
  const [drainConnections, setDrainConnections] = React.useState(true);
  const [lastRollout, setLastRollout] = React.useState(
    "production · canary enabled",
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const resolvedChannel = channel.trim() || "production";
    setLastRollout(
      `${resolvedChannel} · ${canaryRollout ? "canary enabled" : "direct rollout"}`,
    );
    setOpen(false);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button variant="secondary" icon={<StackIcon aria-hidden />}>
              Open layered sheet
            </Button>
          }
        />
        <SheetContent
          side="right"
          size="lg"
          showCloseButton={false}
          className="bg-popover p-1.5 sm:inset-y-2 sm:right-2 sm:w-[calc(100%-1rem)] sm:rounded-xl sm:border-l-0"
        >
          <form
            onSubmit={handleSubmit}
            className="flex min-h-0 flex-1 flex-col"
          >
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg bg-card ring-1 ring-border">
              <SheetHeader className="flex-row items-start justify-between gap-3 px-4 py-4 pr-4 sm:px-[18px]">
                <div className="grid gap-1">
                  <div className="flex items-center gap-2">
                    <SheetTitle>Deploy worker-api</SheetTitle>
                    <Badge variant="success" appearance="dot">
                      Ready
                    </Badge>
                  </div>
                  <SheetDescription>
                    Review snapshot metadata and rollout controls before
                    promoting build{" "}
                    <code className="font-mono text-xs text-foreground">
                      v2.8.1
                    </code>
                    .
                  </SheetDescription>
                </div>
                <SheetClose
                  aria-label="Close"
                  render={
                    <Button
                      variant="ghost"
                      size="sm"
                      shape="square"
                      className="-mt-0.5 -mr-1 text-muted-foreground"
                      icon={<XIcon aria-hidden />}
                    />
                  }
                />
              </SheetHeader>

              <SheetBody className="flex flex-col gap-3.5 px-4 py-4 sm:px-[18px]">
                <LayerCard>
                  <LayerCard.Secondary className="justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                      <StackIcon
                        className="size-3.5 text-muted-foreground"
                        aria-hidden
                      />
                      Release Snapshot
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      commit 9f4c21a
                    </span>
                  </LayerCard.Secondary>
                  <LayerCard.Primary className="gap-0 p-0">
                    <div className="flex items-center justify-between border-b border-border px-4 py-2.5 text-xs">
                      <span className="text-muted-foreground">Region</span>
                      <span className="font-medium text-foreground">
                        eu-central-1
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-b border-border px-4 py-2.5 text-xs">
                      <span className="text-muted-foreground">Instances</span>
                      <span className="font-medium text-foreground">
                        4 warm · 2 standby
                      </span>
                    </div>
                    <div className="flex items-center justify-between px-4 py-2.5 text-xs">
                      <span className="text-muted-foreground">
                        Health check
                      </span>
                      <span className="font-mono text-foreground">
                        /healthz (200 OK)
                      </span>
                    </div>
                  </LayerCard.Primary>
                </LayerCard>

                <LayerCard>
                  <LayerCard.Secondary className="justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                      <ShieldCheckIcon
                        className="size-3.5 text-muted-foreground"
                        aria-hidden
                      />
                      Rollout Controls
                    </span>
                    <Badge variant="neutral">
                      {canaryRollout ? "Canary" : "Direct"}
                    </Badge>
                  </LayerCard.Secondary>
                  <LayerCard.Primary className="gap-4">
                    <Field label="Release channel" required>
                      <Input
                        name="channel"
                        value={channel}
                        onChange={(e) => setChannel(e.target.value)}
                        required
                      />
                    </Field>
                    <Field
                      label="Progressive traffic shift"
                      description="Route 10% of traffic first and auto-rollback on 5xx spikes."
                      controlFirst
                    >
                      <Switch
                        checked={canaryRollout}
                        onCheckedChange={setCanaryRollout}
                      />
                    </Field>
                    <Field
                      label="Drain existing connections"
                      description="Wait up to 30 seconds for in-flight requests to finish."
                      controlFirst
                    >
                      <Switch
                        checked={drainConnections}
                        onCheckedChange={setDrainConnections}
                      />
                    </Field>
                  </LayerCard.Primary>
                </LayerCard>
              </SheetBody>
            </div>

            <SheetFooter className="border-t-0 bg-transparent px-0.5 pt-2.5 pb-0.5">
              <SheetClose
                render={
                  <Button
                    variant="ghost"
                    className="max-sm:bg-secondary max-sm:ring-1 max-sm:ring-input"
                  >
                    Cancel
                  </Button>
                }
              />
              <Button type="submit" variant="primary">
                Deploy release
              </Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
      <span className="text-xs text-muted-foreground">
        Last rollout:{" "}
        <strong className="font-medium text-foreground">{lastRollout}</strong>
      </span>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "sheet",
  usage: `import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetBody,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <Sheet>
      <SheetTrigger render={<Button>Open sheet</Button>} />
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Inspector</SheetTitle>
          <SheetDescription>Review and edit resource metadata.</SheetDescription>
        </SheetHeader>
        <SheetBody>
          <p className="text-sm text-muted-foreground">Drawer body content.</p>
        </SheetBody>
        <SheetFooter>
          <SheetClose render={<Button variant="secondary">Close</Button>} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}`,
  hero: {
    description:
      "Slide-over drawer built on Base UI Dialog with four-edge placement, size presets, sticky header/footer frames, and a scrollable body.",
    code: `function QuickSettingsSheetDemo() {
  const [open, setOpen] = React.useState(false);
  const [endpoint, setEndpoint] = React.useState("https://api.kumi.dev/v1");
  const [autoRetry, setAutoRetry] = React.useState(true);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="primary" icon={<SlidersHorizontalIcon aria-hidden />}>
            Configure webhook
          </Button>
        }
      />
      <SheetContent>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setOpen(false);
          }}
          className="flex min-h-0 flex-1 flex-col"
        >
          <SheetHeader>
            <SheetTitle>Webhook settings</SheetTitle>
            <SheetDescription>
              Manage delivery target and retry policy for workspace events.
            </SheetDescription>
          </SheetHeader>
          <SheetBody className="flex flex-col gap-4">
            <Field label="Target URL" required>
              <Input
                value={endpoint}
                onChange={(e) => setEndpoint(e.target.value)}
                required
              />
            </Field>
            <Field
              label="Automatic retries"
              description="Retry failed 5xx deliveries with exponential backoff."
              controlFirst
            >
              <Switch checked={autoRetry} onCheckedChange={setAutoRetry} />
            </Field>
          </SheetBody>
          <SheetFooter>
            <SheetClose render={<Button variant="secondary">Cancel</Button>} />
            <Button type="submit" variant="primary">
              Save settings
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}`,
    render: () => <QuickSettingsSheetDemo />,
  },
  examples: [
    {
      id: "sides",
      title: "Edge Placement (Sides)",
      description:
        "Anchor the sheet to any edge of the viewport using the side prop: right (default), left, top, or bottom.",
      code: `const SIDES = ["right", "left", "top", "bottom"] as const;

<div className="flex flex-wrap items-center gap-2">
  {SIDES.map((side) => (
    <Sheet key={side}>
      <SheetTrigger render={<Button variant="secondary">Open {side}</Button>} />
      <SheetContent side={side}>
        <SheetHeader>
          <SheetTitle className="capitalize">{side} sheet</SheetTitle>
          <SheetDescription>
            Anchored to the {side} edge of the viewport.
          </SheetDescription>
        </SheetHeader>
        <SheetBody>
          <p className="text-sm text-muted-foreground">Drawer body content.</p>
        </SheetBody>
        <SheetFooter>
          <SheetClose render={<Button variant="secondary">Close</Button>} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ))}
</div>`,
      render: () => <SheetSidesDemo />,
    },
    {
      id: "sizes",
      title: "Size Presets",
      description:
        "Control sheet width (for left/right) or height (for top/bottom) with sm, base, lg, xl, or full.",
      code: `const SIZES = ["sm", "base", "lg", "xl", "full"] as const;

<div className="flex flex-wrap items-center gap-2">
  {SIZES.map((size) => (
    <Sheet key={size}>
      <SheetTrigger render={<Button variant="secondary">Size {size}</Button>} />
      <SheetContent side="right" size={size}>
        <SheetHeader>
          <SheetTitle>Size {size}</SheetTitle>
          <SheetDescription>Preset dimensions for dense drawers.</SheetDescription>
        </SheetHeader>
        <SheetBody>
          <p className="text-sm text-muted-foreground">Content scales cleanly within the drawer.</p>
        </SheetBody>
        <SheetFooter>
          <SheetClose render={<Button variant="secondary">Done</Button>} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ))}
</div>`,
      render: () => <SheetSizesDemo />,
    },
    {
      id: "resource-inspector",
      title: "Resource Inspector Drawer",
      description:
        "Compose SheetHeader, scrollable SheetBody, and sticky SheetFooter for dense console inspectors and configuration editors.",
      code: `<Sheet>
  <SheetTrigger
    render={
      <Button variant="secondary" icon={<HardDrivesIcon aria-hidden />}>
        Inspect prod-ledger-db
      </Button>
    }
  />
  <SheetContent side="right" size="lg">
    <form className="flex min-h-0 flex-1 flex-col">
      <SheetHeader>
        <div className="flex items-center gap-2">
          <SheetTitle>prod-ledger-db</SheetTitle>
          <Badge variant="success" appearance="dot">Healthy</Badge>
        </div>
        <SheetDescription>
          PostgreSQL 16 · eu-central-1 · Last deployed 14m ago
        </SheetDescription>
      </SheetHeader>
      <SheetBody className="flex flex-col gap-5">
        <section className="grid grid-cols-2 gap-3 rounded-md bg-muted/60 p-3 ring-1 ring-border">
          <div>
            <div className="text-xs text-muted-foreground">Compute</div>
            <div className="mt-0.5 text-sm font-medium text-foreground">4 vCPU · 16 GiB</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Storage</div>
            <div className="mt-0.5 text-sm font-medium text-foreground">312 / 500 GiB</div>
          </div>
        </section>
        <Separator />
        <Field label="Pool replicas">
          <Input type="number" defaultValue="4" />
        </Field>
        <Field label="Route read queries to replicas" controlFirst>
          <Switch defaultChecked />
        </Field>
      </SheetBody>
      <SheetFooter>
        <SheetClose render={<Button variant="secondary">Cancel</Button>} />
        <Button type="submit" variant="primary">Apply configuration</Button>
      </SheetFooter>
    </form>
  </SheetContent>
</Sheet>`,
      render: () => <ResourceInspectorSheetDemo />,
    },
    {
      id: "layered-style",
      title: "Layered Style (LayerDialog & LayerCard)",
      description:
        "Match Kumi's LayerDialog two-layer shell (elevated bg-popover outer tray, inset bg-card surface, and footer actions on the outer shell) and group drawer sections with LayerCard.",
      code: `<Sheet>
  <SheetTrigger
    render={
      <Button variant="secondary" icon={<StackIcon aria-hidden />}>
        Open layered sheet
      </Button>
    }
  />
  <SheetContent
    side="right"
    size="lg"
    showCloseButton={false}
    className="bg-popover p-1.5 sm:inset-y-2 sm:right-2 sm:w-[calc(100%-1rem)] sm:rounded-xl sm:border-l-0"
  >
    <form className="flex min-h-0 flex-1 flex-col">
      {/* Inner card surface inset 6px inside the elevated bg-popover shell */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg bg-card ring-1 ring-border">
        <SheetHeader className="flex-row items-start justify-between gap-3 px-4 py-4 pr-4 sm:px-[18px]">
          <div className="grid gap-1">
            <div className="flex items-center gap-2">
              <SheetTitle>Deploy worker-api</SheetTitle>
              <Badge variant="success" appearance="dot">Ready</Badge>
            </div>
            <SheetDescription>
              Review snapshot metadata and rollout controls before promoting build v2.8.1.
            </SheetDescription>
          </div>
          <SheetClose
            aria-label="Close"
            render={
              <Button
                variant="ghost"
                size="sm"
                shape="square"
                className="-mt-0.5 -mr-1 text-muted-foreground"
                icon={<XIcon aria-hidden />}
              />
            }
          />
        </SheetHeader>

        <SheetBody className="flex flex-col gap-3.5 px-4 py-4 sm:px-[18px]">
          <LayerCard>
            <LayerCard.Secondary className="justify-between">
              <span className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                <StackIcon className="size-3.5 text-muted-foreground" aria-hidden />
                Release Snapshot
              </span>
              <span className="font-mono text-xs text-muted-foreground">commit 9f4c21a</span>
            </LayerCard.Secondary>
            <LayerCard.Primary className="gap-0 p-0">
              <div className="flex items-center justify-between border-b border-border px-4 py-2.5 text-xs">
                <span className="text-muted-foreground">Region</span>
                <span className="font-medium text-foreground">eu-central-1</span>
              </div>
              <div className="flex items-center justify-between px-4 py-2.5 text-xs">
                <span className="text-muted-foreground">Health check</span>
                <span className="font-mono text-foreground">/healthz (200 OK)</span>
              </div>
            </LayerCard.Primary>
          </LayerCard>

          <LayerCard>
            <LayerCard.Secondary className="justify-between">
              <span className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                <ShieldCheckIcon className="size-3.5 text-muted-foreground" aria-hidden />
                Rollout Controls
              </span>
              <Badge variant="neutral">Canary</Badge>
            </LayerCard.Secondary>
            <LayerCard.Primary className="gap-4">
              <Field label="Release channel" required>
                <Input name="channel" defaultValue="production" required />
              </Field>
              <Field
                label="Progressive traffic shift"
                description="Route 10% of traffic first and auto-rollback on 5xx spikes."
                controlFirst
              >
                <Switch defaultChecked />
              </Field>
            </LayerCard.Primary>
          </LayerCard>
        </SheetBody>
      </div>

      {/* Footer actions sit below the card surface on the outer bg-popover shell */}
      <SheetFooter className="border-t-0 bg-transparent px-0.5 pt-2.5 pb-0.5">
        <SheetClose
          render={
            <Button
              variant="ghost"
              className="max-sm:bg-secondary max-sm:ring-1 max-sm:ring-input"
            >
              Cancel
            </Button>
          }
        />
        <Button type="submit" variant="primary">Deploy release</Button>
      </SheetFooter>
    </form>
  </SheetContent>
</Sheet>`,
      render: () => <LayeredStyleSheetDemo />,
    },
  ],
  exports: [
    "Sheet",
    "SheetBody",
    "SheetClose",
    "SheetContent",
    "SheetDescription",
    "SheetFooter",
    "SheetHeader",
    "SheetOverlay",
    "SheetPortal",
    "SheetTitle",
    "SheetTrigger",
    "sheetContentVariants",
  ],
  api: [
    {
      name: "Sheet",
      description: "Root state provider wrapping @base-ui/react/dialog Root.",
      props: [
        {
          name: "open",
          type: "boolean",
          description: "Controlled open state of the sheet.",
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
          description: "Called when the sheet opens or closes.",
        },
        {
          name: "modal",
          type: 'boolean | "trap-focus"',
          default: "true",
          description: "Controls whether interaction outside the sheet is blocked.",
        },
        {
          name: "disablePointerDismissal",
          type: "boolean",
          default: "false",
          description: "Prevents closing the sheet when clicking the backdrop.",
        },
      ],
    },
    {
      name: "SheetTrigger / SheetClose",
      description:
        "Interactive controls that open or dismiss the sheet. Compose with Kumi Button via Base UI's render prop.",
      props: [
        {
          name: "render",
          type: "React.ReactElement | ((props, state) => React.ReactElement)",
          description:
            "Replaces the underlying button element cleanly without nesting interactive tags.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables triggering or closing the sheet.",
        },
      ],
    },
    {
      name: "SheetContent",
      description:
        "Renders SheetPortal, SheetOverlay, Base UI Dialog.Popup, and an optional top-right dismiss button.",
      props: [
        {
          name: "side",
          type: '"right" | "left" | "top" | "bottom"',
          default: '"right"',
          description: "Viewport edge the drawer slides in from.",
        },
        {
          name: "size",
          type: '"sm" | "base" | "lg" | "xl" | "full"',
          default: '"base"',
          description:
            "Width preset for left/right drawers (max-w-sm to w-screen) or max-height preset for top/bottom drawers.",
        },
        {
          name: "showCloseButton",
          type: "boolean",
          default: "true",
          description:
            "Renders the top-right X dismiss button with aria-label.",
        },
        {
          name: "closeLabel",
          type: "string",
          default: '"Close"',
          description: "Accessible label applied to the built-in close button.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the popup surface.",
        },
      ],
    },
    {
      name: "SheetHeader / SheetTitle / SheetDescription / SheetBody / SheetFooter",
      description:
        "Structural layout parts: sticky header and footer frames around a scrollable SheetBody.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Optional class overrides for spacing or alignment.",
        },
      ],
    },
  ],
  notes: [
    "Always compose SheetTrigger and SheetClose with Base UI's `render` prop (for example `render={<Button>Open</Button>}`) instead of nesting interactive buttons.",
    "Include SheetTitle inside SheetContent so assistive technologies announce the drawer via `aria-labelledby`, and pair it with SheetDescription when additional context is helpful.",
    "When wrapping SheetHeader, SheetBody, and SheetFooter in a `<form>`, add `className=\"flex min-h-0 flex-1 flex-col\"` to the form so SheetBody stays independently scrollable between sticky header and footer bars.",
    "Pressing Escape or clicking the backdrop dismisses the sheet automatically and returns focus to the trigger.",
    "Prefer Sheet for side-by-side resource inspection, filters, and multi-field settings; prefer Dialog or LayerDialog for focused interruptions and destructive confirmations.",
    "To match LayerDialog's two-layer framing on a drawer, apply `bg-popover p-1.5` (and optional `sm:inset-y-2 sm:right-2 sm:rounded-xl`) to SheetContent, wrap SheetHeader and SheetBody in a `rounded-lg bg-card ring-1 ring-border` container, keep SheetFooter transparent on the outer shell, and group dense sections with LayerCard.",
  ],
};

export default doc;

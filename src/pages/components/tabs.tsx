import * as React from "react";
import {
  BellIcon,
  CodeIcon,
  GearSixIcon,
  KeyIcon,
  ShieldCheckIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function ControlledTabsDemo() {
  const [tab, setTab] = React.useState("overview");

  return (
    <div className="grid w-full max-w-md gap-3">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Active value:</span>
        <Badge variant="neutral" className="font-mono">
          {tab}
        </Badge>
      </div>
      <Tabs value={tab} onValueChange={(v) => setTab(String(v))}>
        <TabsList variant="underline" className="w-full">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="keys">API Keys</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
          <TabsTrigger value="archived" disabled>
            Archived
          </TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <div className="rounded-lg bg-elevated p-3 text-xs text-muted-foreground ring-1 ring-border">
            Service health and throughput summaries for the active environment.
          </div>
        </TabsContent>
        <TabsContent value="keys">
          <div className="rounded-lg bg-elevated p-3 text-xs text-muted-foreground ring-1 ring-border">
            Manage scoped read/write tokens and rotate signing credentials.
          </div>
        </TabsContent>
        <TabsContent value="alerts">
          <div className="rounded-lg bg-elevated p-3 text-xs text-muted-foreground ring-1 ring-border">
            Configure latency thresholds and webhook notification channels.
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "tabs",
  usage: `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export function Example() {
  return (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Account settings</TabsContent>
      <TabsContent value="security">Security preferences</TabsContent>
    </Tabs>
  );
}`,
  hero: {
    description:
      "Animated tab switcher built on Base UI Tabs with a sliding active indicator and default, outline, and underline visual styles.",
    layout: "default",
    code: `<Tabs defaultValue="general" className="w-full max-w-md">
  <TabsList>
    <TabsTrigger value="general">
      <GearSixIcon aria-hidden />
      General
    </TabsTrigger>
    <TabsTrigger value="security">
      <ShieldCheckIcon aria-hidden />
      Security
    </TabsTrigger>
    <TabsTrigger value="notifications">
      <BellIcon aria-hidden />
      Notifications
    </TabsTrigger>
  </TabsList>
  <TabsContent value="general">
    <div className="rounded-lg bg-card p-4 text-xs leading-relaxed text-muted-foreground ring-1 ring-border">
      Update your workspace display name, default timezone, and primary contact address.
    </div>
  </TabsContent>
  <TabsContent value="security">
    <div className="rounded-lg bg-card p-4 text-xs leading-relaxed text-muted-foreground ring-1 ring-border">
      Enforce two-factor authentication and review active browser sessions.
    </div>
  </TabsContent>
  <TabsContent value="notifications">
    <div className="rounded-lg bg-card p-4 text-xs leading-relaxed text-muted-foreground ring-1 ring-border">
      Choose which deployment events send email or Slack summaries.
    </div>
  </TabsContent>
</Tabs>`,
    render: () => (
      <Tabs defaultValue="general" className="w-full max-w-md">
        <TabsList>
          <TabsTrigger value="general">
            <GearSixIcon aria-hidden />
            General
          </TabsTrigger>
          <TabsTrigger value="security">
            <ShieldCheckIcon aria-hidden />
            Security
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <BellIcon aria-hidden />
            Notifications
          </TabsTrigger>
        </TabsList>
        <TabsContent value="general">
          <div className="rounded-lg bg-card p-4 text-xs leading-relaxed text-muted-foreground ring-1 ring-border">
            Update your workspace display name, default timezone, and primary contact address.
          </div>
        </TabsContent>
        <TabsContent value="security">
          <div className="rounded-lg bg-card p-4 text-xs leading-relaxed text-muted-foreground ring-1 ring-border">
            Enforce two-factor authentication and review active browser sessions.
          </div>
        </TabsContent>
        <TabsContent value="notifications">
          <div className="rounded-lg bg-card p-4 text-xs leading-relaxed text-muted-foreground ring-1 ring-border">
            Choose which deployment events send email or Slack summaries.
          </div>
        </TabsContent>
      </Tabs>
    ),
  },
  examples: [
    {
      id: "variants",
      title: "List Variants",
      description:
        "Switch between default (filled segmented track), outline (transparent track with ring), and underline (bottom accent bar).",
      layout: "padded",
      code: `<div className="grid gap-5">
  <Tabs defaultValue="a">
    <TabsList variant="default">
      <TabsTrigger value="a">Default</TabsTrigger>
      <TabsTrigger value="b">Analytics</TabsTrigger>
      <TabsTrigger value="c">Logs</TabsTrigger>
    </TabsList>
  </Tabs>

  <Tabs defaultValue="a">
    <TabsList variant="outline">
      <TabsTrigger value="a">Outline</TabsTrigger>
      <TabsTrigger value="b">Analytics</TabsTrigger>
      <TabsTrigger value="c">Logs</TabsTrigger>
    </TabsList>
  </Tabs>

  <Tabs defaultValue="a">
    <TabsList variant="underline">
      <TabsTrigger value="a">Underline</TabsTrigger>
      <TabsTrigger value="b">Analytics</TabsTrigger>
      <TabsTrigger value="c">Logs</TabsTrigger>
    </TabsList>
  </Tabs>
</div>`,
      render: () => (
        <div className="grid gap-5">
          <Tabs defaultValue="a">
            <TabsList variant="default">
              <TabsTrigger value="a">Default</TabsTrigger>
              <TabsTrigger value="b">Analytics</TabsTrigger>
              <TabsTrigger value="c">Logs</TabsTrigger>
            </TabsList>
          </Tabs>

          <Tabs defaultValue="a">
            <TabsList variant="outline">
              <TabsTrigger value="a">Outline</TabsTrigger>
              <TabsTrigger value="b">Analytics</TabsTrigger>
              <TabsTrigger value="c">Logs</TabsTrigger>
            </TabsList>
          </Tabs>

          <Tabs defaultValue="a">
            <TabsList variant="underline">
              <TabsTrigger value="a">Underline</TabsTrigger>
              <TabsTrigger value="b">Analytics</TabsTrigger>
              <TabsTrigger value="c">Logs</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      ),
    },
    {
      id: "sizes",
      title: "Compact Size",
      description:
        "Set size=\"sm\" on TabsList to tighten padding and font size for toolbars, card headers, and preview frames.",
      layout: "default",
      code: `<div className="flex flex-wrap items-center gap-4">
  <Tabs defaultValue="code">
    <TabsList size="sm">
      <TabsTrigger value="code">
        <CodeIcon aria-hidden />
        Code
      </TabsTrigger>
      <TabsTrigger value="keys">
        <KeyIcon aria-hidden />
        Secrets
      </TabsTrigger>
    </TabsList>
  </Tabs>

  <Tabs defaultValue="code">
    <TabsList variant="underline" size="sm">
      <TabsTrigger value="code">Code</TabsTrigger>
      <TabsTrigger value="keys">Secrets</TabsTrigger>
    </TabsList>
  </Tabs>
</div>`,
      render: () => (
        <div className="flex flex-wrap items-center gap-4">
          <Tabs defaultValue="code">
            <TabsList size="sm">
              <TabsTrigger value="code">
                <CodeIcon aria-hidden />
                Code
              </TabsTrigger>
              <TabsTrigger value="keys">
                <KeyIcon aria-hidden />
                Secrets
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <Tabs defaultValue="code">
            <TabsList variant="underline" size="sm">
              <TabsTrigger value="code">Code</TabsTrigger>
              <TabsTrigger value="keys">Secrets</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      ),
    },
    {
      id: "controlled-disabled",
      title: "Controlled & Disabled Tab",
      description:
        "Control the active panel with value and onValueChange, and disable unavailable tabs individually.",
      layout: "default",
      code: `const [tab, setTab] = React.useState("overview");

<Tabs value={tab} onValueChange={(v) => setTab(String(v))}>
  <TabsList variant="underline" className="w-full">
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="keys">API Keys</TabsTrigger>
    <TabsTrigger value="alerts">Alerts</TabsTrigger>
    <TabsTrigger value="archived" disabled>
      Archived
    </TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="keys">…</TabsContent>
  <TabsContent value="alerts">…</TabsContent>
</Tabs>`,
      render: () => <ControlledTabsDemo />,
    },
  ],
  exports: ["Tabs", "TabsList", "TabsTrigger", "TabsContent", "tabsListVariants"],
  api: [
    {
      name: "Tabs",
      description: "Root container wrapping @base-ui/react/tabs Root.",
      props: [
        {
          name: "defaultValue",
          type: "any",
          description: "Initial active tab value when uncontrolled.",
        },
        {
          name: "value",
          type: "any",
          description: "Controlled active tab value.",
        },
        {
          name: "onValueChange",
          type: "(value: any, eventDetails: ChangeEventDetails) => void",
          description: "Called whenever the active tab changes.",
        },
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          description: "Keyboard arrow navigation axis for tab triggers.",
        },
      ],
    },
    {
      name: "TabsList",
      description:
        "Renders Base UI Tabs.List plus an animated Tabs.Indicator and provides variant/size via context to child triggers.",
      props: [
        {
          name: "variant",
          type: '"default" | "outline" | "underline"',
          default: '"default"',
          description: "Visual style of the tab strip and active indicator.",
        },
        {
          name: "size",
          type: '"base" | "sm"',
          default: '"base"',
          description: "Padding and typography density propagated to TabsTrigger children.",
        },
        {
          name: "activateOnFocus",
          type: "boolean",
          default: "false",
          description: "When true, arrowing to a tab immediately activates its panel.",
        },
      ],
    },
    {
      name: "TabsTrigger",
      description: "Individual tab button wrapping Base UI Tabs.Tab.",
      props: [
        {
          name: "value",
          type: "any",
          description: "Value associating this trigger with its matching TabsContent.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Prevents selection and skips this trigger during keyboard navigation.",
        },
        {
          name: "render",
          type: "React.ReactElement | ((props, state) => React.ReactElement)",
          description: "Base UI render prop to customize the underlying element.",
        },
      ],
    },
    {
      name: "TabsContent",
      description: "Tab panel wrapping Base UI Tabs.Panel.",
      props: [
        {
          name: "value",
          type: "any",
          description: "Value matching the controlling TabsTrigger.",
        },
        {
          name: "keepMounted",
          type: "boolean",
          default: "false",
          description: "Keeps inactive tab panels mounted in the DOM.",
        },
      ],
    },
  ],
  notes: [
    "TabsList automatically renders Base UI's `Tabs.Indicator`, transitioning `--active-tab-width` and `--active-tab-left` smoothly without manual measurements.",
    "Base UI applies `data-active` on the selected tab, manages `aria-selected` / `aria-controls` / `aria-labelledby`, and supports Left/Right Arrow, Home, and End keyboard navigation.",
    "Variant and size props are set once on TabsList and inherited by every TabsTrigger through internal React context.",
    "Use Base UI's `render` prop on TabsTrigger when routing tabs to anchor links instead of buttons.",
  ],
};

export default doc;

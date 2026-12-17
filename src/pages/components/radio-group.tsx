import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

function PlanSelectorDemo() {
  const [plan, setPlan] = React.useState("standard");

  return (
    <div className="grid w-full max-w-sm gap-3">
      <RadioGroup
        value={plan}
        onValueChange={(value) => setPlan(String(value))}
        aria-label="Deployment cadence"
      >
        <div className="flex items-start gap-2.5">
          <RadioGroupItem id="cadence-instant" value="instant" className="mt-0.5" />
          <div className="grid gap-0.5">
            <Label htmlFor="cadence-instant">Instant release</Label>
            <span className="text-xs text-muted-foreground">
              Publish every merged change immediately.
            </span>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <RadioGroupItem id="cadence-standard" value="standard" className="mt-0.5" />
          <div className="grid gap-0.5">
            <Label htmlFor="cadence-standard">Scheduled daily</Label>
            <span className="text-xs text-muted-foreground">
              Batch updates once a day during off-peak hours.
            </span>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <RadioGroupItem id="cadence-manual" value="manual" className="mt-0.5" />
          <div className="grid gap-0.5">
            <Label htmlFor="cadence-manual">Manual approval</Label>
            <span className="text-xs text-muted-foreground">
              Require a reviewer before promoting to production.
            </span>
          </div>
        </div>
      </RadioGroup>
      <p className="text-xs text-muted-foreground">
        Selected cadence:{" "}
        <strong className="font-medium text-foreground">{plan}</strong>
      </p>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "radio-group",
  usage: `import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function Example() {
  return (
    <RadioGroup defaultValue="monthly" aria-label="Billing interval">
      <div className="flex items-center gap-2">
        <RadioGroupItem id="r-monthly" value="monthly" />
        <Label htmlFor="r-monthly">Monthly</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem id="r-yearly" value="yearly" />
        <Label htmlFor="r-yearly">Yearly</Label>
      </div>
    </RadioGroup>
  );
}`,
  hero: {
    description:
      "Mutually exclusive choice group built on Base UI RadioGroup and Radio.",
    code: `function PlanSelectorDemo() {
  const [plan, setPlan] = React.useState("standard");

  return (
    <RadioGroup
      value={plan}
      onValueChange={(value) => setPlan(String(value))}
      aria-label="Deployment cadence"
    >
      <div className="flex items-start gap-2.5">
        <RadioGroupItem id="cadence-instant" value="instant" className="mt-0.5" />
        <div className="grid gap-0.5">
          <Label htmlFor="cadence-instant">Instant release</Label>
          <span className="text-xs text-muted-foreground">
            Publish every merged change immediately.
          </span>
        </div>
      </div>
      <div className="flex items-start gap-2.5">
        <RadioGroupItem id="cadence-standard" value="standard" className="mt-0.5" />
        <div className="grid gap-0.5">
          <Label htmlFor="cadence-standard">Scheduled daily</Label>
          <span className="text-xs text-muted-foreground">
            Batch updates once a day during off-peak hours.
          </span>
        </div>
      </div>
    </RadioGroup>
  );
}`,
    render: () => <PlanSelectorDemo />,
  },
  examples: [
    {
      id: "horizontal",
      title: "Horizontal Orientation",
      description:
        "Arrange short mutually exclusive options on a single row with orientation=\"horizontal\".",
      code: `<RadioGroup orientation="horizontal" defaultValue="light" aria-label="Theme">
  <div className="flex items-center gap-2">
    <RadioGroupItem id="theme-light" value="light" />
    <Label htmlFor="theme-light">Light</Label>
  </div>
  <div className="flex items-center gap-2">
    <RadioGroupItem id="theme-dark" value="dark" />
    <Label htmlFor="theme-dark">Dark</Label>
  </div>
  <div className="flex items-center gap-2">
    <RadioGroupItem id="theme-system" value="system" />
    <Label htmlFor="theme-system">System</Label>
  </div>
</RadioGroup>`,
      render: () => (
        <RadioGroup
          orientation="horizontal"
          defaultValue="light"
          aria-label="Theme"
        >
          <div className="flex items-center gap-2">
            <RadioGroupItem id="rg-theme-light" value="light" />
            <Label htmlFor="rg-theme-light">Light</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem id="rg-theme-dark" value="dark" />
            <Label htmlFor="rg-theme-dark">Dark</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem id="rg-theme-system" value="system" />
            <Label htmlFor="rg-theme-system">System</Label>
          </div>
        </RadioGroup>
      ),
    },
    {
      id: "sizes",
      title: "Sizes",
      description:
        "Pass sm, base, or lg to RadioGroupItem to scale both the outer ring and inner dot.",
      code: `<RadioGroup orientation="horizontal" defaultValue="base" aria-label="Radio sizes">
  <div className="flex items-center gap-2">
    <RadioGroupItem id="rg-sm" value="sm" size="sm" />
    <Label htmlFor="rg-sm" className="text-xs">Small</Label>
  </div>
  <div className="flex items-center gap-2">
    <RadioGroupItem id="rg-base" value="base" size="base" />
    <Label htmlFor="rg-base">Base</Label>
  </div>
  <div className="flex items-center gap-2">
    <RadioGroupItem id="rg-lg" value="lg" size="lg" />
    <Label htmlFor="rg-lg" className="text-base">Large</Label>
  </div>
</RadioGroup>`,
      render: () => (
        <RadioGroup
          orientation="horizontal"
          defaultValue="base"
          aria-label="Radio sizes"
        >
          <div className="flex items-center gap-2">
            <RadioGroupItem id="rg-size-sm" value="sm" size="sm" />
            <Label htmlFor="rg-size-sm" className="text-xs">
              Small
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem id="rg-size-base" value="base" size="base" />
            <Label htmlFor="rg-size-base">Base</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem id="rg-size-lg" value="lg" size="lg" />
            <Label htmlFor="rg-size-lg" className="text-base">
              Large
            </Label>
          </div>
        </RadioGroup>
      ),
    },
    {
      id: "disabled",
      title: "Disabled Options",
      description:
        "Disable individual items or the entire RadioGroup while keeping selection state visible.",
      code: `<RadioGroup defaultValue="starter" aria-label="Region tier">
  <div className="flex items-center gap-2">
    <RadioGroupItem id="tier-starter" value="starter" />
    <Label htmlFor="tier-starter">Starter</Label>
  </div>
  <div className="flex items-center gap-2">
    <RadioGroupItem id="tier-dedicated" value="dedicated" disabled />
    <Label htmlFor="tier-dedicated" className="opacity-50">
      Dedicated (enterprise only)
    </Label>
  </div>
</RadioGroup>`,
      render: () => (
        <RadioGroup defaultValue="starter" aria-label="Region tier">
          <div className="flex items-center gap-2">
            <RadioGroupItem id="rg-tier-starter" value="starter" />
            <Label htmlFor="rg-tier-starter">Starter</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem id="rg-tier-dedicated" value="dedicated" disabled />
            <Label htmlFor="rg-tier-dedicated" className="opacity-50">
              Dedicated (enterprise only)
            </Label>
          </div>
        </RadioGroup>
      ),
    },
  ],
  exports: [
    "RadioGroup",
    "RadioGroupItem",
    "radioGroupVariants",
    "radioVariants",
  ],
  api: [
    {
      name: "RadioGroup",
      description: "Wraps @base-ui/react/radio-group managing roving focus and single selection.",
      props: [
        {
          name: "orientation",
          type: '"vertical" | "horizontal"',
          default: '"vertical"',
          description: "Controls flex layout direction between items.",
        },
        {
          name: "value",
          type: "unknown",
          description: "Controlled selected option value.",
        },
        {
          name: "defaultValue",
          type: "unknown",
          description: "Initial selected value when uncontrolled.",
        },
        {
          name: "onValueChange",
          type: "(value: unknown, eventDetails: RadioGroup.ChangeEventDetails) => void",
          description: "Callback invoked when a new radio option is selected.",
        },
        {
          name: "name",
          type: "string",
          description: "Form input name for native form submission.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables all radio items in the group.",
        },
      ],
    },
    {
      name: "RadioGroupItem",
      description: "Wraps @base-ui/react/radio Root and Indicator.",
      props: [
        {
          name: "value",
          type: "unknown",
          description: "Unique option value matched against RadioGroup value.",
        },
        {
          name: "size",
          type: '"sm" | "base" | "lg"',
          default: '"base"',
          description: "Scales both the outer circle and inner selection dot.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Prevents selecting this individual item.",
        },
        {
          name: "aria-invalid",
          type: 'boolean | "true" | "false"',
          description: "Applies a destructive border ring to the item.",
        },
      ],
    },
  ],
  notes: [
    "Use Arrow keys to move focus and selection between items inside a RadioGroup, and Tab to enter or leave the group as a single tab stop.",
    "Always provide aria-label or aria-labelledby on RadioGroup so assistive technologies announce the question or group name.",
    "Pair each RadioGroupItem with a Label using matching id and htmlFor attributes to expand the clickable hit target.",
  ],
};

export default doc;

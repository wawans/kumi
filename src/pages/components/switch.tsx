import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Field } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

function ControlledSwitchDemo() {
  const [enabled, setEnabled] = React.useState(true);

  return (
    <div className="w-full max-w-sm">
      <Field
        controlFirst
        label="Maintenance mode"
        description={
          enabled
            ? "Visitors see a scheduled maintenance page."
            : "Site is live and accepting all traffic."
        }
      >
        <Switch checked={enabled} onCheckedChange={setEnabled} />
      </Field>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "switch",
  usage: `import { Field } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

export function Example() {
  return (
    <Field controlFirst label="Enable notifications">
      <Switch defaultChecked />
    </Field>
  );
}`,
  hero: {
    description:
      "Squircle toggle switch built on Base UI Switch for immediate on/off settings.",
    code: `function ControlledSwitchDemo() {
  const [enabled, setEnabled] = React.useState(true);

  return (
    <Field
      controlFirst
      label="Maintenance mode"
      description={
        enabled
          ? "Visitors see a scheduled maintenance page."
          : "Site is live and accepting all traffic."
      }
    >
      <Switch checked={enabled} onCheckedChange={setEnabled} />
    </Field>
  );
}`,
    render: () => <ControlledSwitchDemo />,
  },
  examples: [
    {
      id: "variants",
      title: "Variants",
      description:
        "Use default for brand-accented toggles or neutral for monochrome settings panels.",
      code: `<div className="flex flex-wrap items-center gap-6">
  <div className="flex items-center gap-2.5">
    <Switch id="sw-default" variant="default" defaultChecked />
    <Label htmlFor="sw-default">Default</Label>
  </div>
  <div className="flex items-center gap-2.5">
    <Switch id="sw-neutral" variant="neutral" defaultChecked />
    <Label htmlFor="sw-neutral">Neutral</Label>
  </div>
</div>`,
      render: () => (
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2.5">
            <Switch id="sw-default" variant="default" defaultChecked />
            <Label htmlFor="sw-default">Default</Label>
          </div>
          <div className="flex items-center gap-2.5">
            <Switch id="sw-neutral" variant="neutral" defaultChecked />
            <Label htmlFor="sw-neutral">Neutral</Label>
          </div>
        </div>
      ),
    },
    {
      id: "sizes",
      title: "Sizes",
      description:
        "Three proportional track and thumb sizes (sm, base, lg).",
      code: `<div className="flex flex-wrap items-center gap-6">
  <div className="flex items-center gap-2">
    <Switch id="sw-sm" size="sm" defaultChecked />
    <Label htmlFor="sw-sm" className="text-xs">Small</Label>
  </div>
  <div className="flex items-center gap-2">
    <Switch id="sw-base" size="base" defaultChecked />
    <Label htmlFor="sw-base">Base</Label>
  </div>
  <div className="flex items-center gap-2">
    <Switch id="sw-lg" size="lg" defaultChecked />
    <Label htmlFor="sw-lg" className="text-base">Large</Label>
  </div>
</div>`,
      render: () => (
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <Switch id="sw-sm" size="sm" defaultChecked />
            <Label htmlFor="sw-sm" className="text-xs">
              Small
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="sw-base" size="base" defaultChecked />
            <Label htmlFor="sw-base">Base</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="sw-lg" size="lg" defaultChecked />
            <Label htmlFor="sw-lg" className="text-base">
              Large
            </Label>
          </div>
        </div>
      ),
    },
    {
      id: "disabled",
      title: "Disabled States",
      description:
        "Disabled switches remain readable in both off and on states while blocking clicks.",
      code: `<div className="flex flex-wrap items-center gap-6">
  <div className="flex items-center gap-2.5">
    <Switch id="sw-dis-off" disabled />
    <Label htmlFor="sw-dis-off">Locked off</Label>
  </div>
  <div className="flex items-center gap-2.5">
    <Switch id="sw-dis-on" disabled defaultChecked />
    <Label htmlFor="sw-dis-on">Enforced on</Label>
  </div>
</div>`,
      render: () => (
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2.5">
            <Switch id="sw-dis-off" disabled />
            <Label htmlFor="sw-dis-off">Locked off</Label>
          </div>
          <div className="flex items-center gap-2.5">
            <Switch id="sw-dis-on" disabled defaultChecked />
            <Label htmlFor="sw-dis-on">Enforced on</Label>
          </div>
        </div>
      ),
    },
  ],
  exports: ["Switch", "switchVariants", "thumbVariants"],
  api: [
    {
      name: "Switch",
      description: "Wraps @base-ui/react/switch Root and Thumb with Kumi's squircle geometry.",
      props: [
        {
          name: "variant",
          type: '"default" | "neutral"',
          default: '"default"',
          description: "Track fill when checked: brand primary or monochrome foreground.",
        },
        {
          name: "size",
          type: '"sm" | "base" | "lg"',
          default: '"base"',
          description: "Scales the track width, height, and thumb slide distance.",
        },
        {
          name: "checked",
          type: "boolean",
          description: "Controlled checked state.",
        },
        {
          name: "defaultChecked",
          type: "boolean",
          default: "false",
          description: "Initial checked state when uncontrolled.",
        },
        {
          name: "onCheckedChange",
          type: "(checked: boolean, eventDetails: Switch.Root.ChangeEventDetails) => void",
          description: "Callback invoked when the switch toggles.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Prevents toggling and applies disabled cursor and opacity.",
        },
        {
          name: "name",
          type: "string",
          description: "Form field name submitted when checked.",
        },
      ],
    },
  ],
  notes: [
    "Switch renders role=\"switch\" with aria-checked managed by Base UI and toggles on Space or Enter.",
    "Use Switch for settings that take effect immediately; prefer Checkbox when the user must click a Save or Submit button to apply choices.",
    "Pairs naturally with Field's controlFirst prop so the toggle aligns cleanly beside a title and helper description.",
  ],
};

export default doc;

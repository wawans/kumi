import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const doc: ComponentDoc = {
  slug: "label",
  usage: `import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function Example() {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor="display-name">Display name</Label>
      <Input id="display-name" placeholder="Ada Lovelace" />
    </div>
  );
}`,
  hero: {
    description:
      "Lightweight native label for standalone form controls outside a Field wrapper.",
    code: `<div className="grid w-full max-w-xs gap-1.5">
  <Label htmlFor="hero-email">Email address</Label>
  <Input id="hero-email" type="email" placeholder="ada@example.com" />
</div>`,
    render: () => (
      <div className="grid w-full max-w-xs gap-1.5">
        <Label htmlFor="hero-email">Email address</Label>
        <Input id="hero-email" type="email" placeholder="ada@example.com" />
      </div>
    ),
  },
  examples: [
    {
      id: "with-checkbox-and-switch",
      title: "With Checkbox & Switch",
      description:
        "Pair Label horizontally with binary controls using htmlFor so clicking the text toggles the control.",
      layout: "padded",
      code: `<div className="grid gap-3">
  <div className="flex items-center gap-2">
    <Checkbox id="weekly-digest" defaultChecked />
    <Label htmlFor="weekly-digest">Receive weekly product digest</Label>
  </div>
  <div className="flex items-center gap-2.5">
    <Switch id="auto-save" defaultChecked />
    <Label htmlFor="auto-save">Enable automatic backups</Label>
  </div>
</div>`,
      render: () => (
        <div className="grid gap-3">
          <div className="flex items-center gap-2">
            <Checkbox id="label-weekly-digest" defaultChecked />
            <Label htmlFor="label-weekly-digest">
              Receive weekly product digest
            </Label>
          </div>
          <div className="flex items-center gap-2.5">
            <Switch id="label-auto-save" defaultChecked />
            <Label htmlFor="label-auto-save">Enable automatic backups</Label>
          </div>
        </div>
      ),
    },
    {
      id: "disabled-peer",
      title: "Disabled Peer Styling",
      description:
        "When placed after a disabled peer control such as Checkbox or Switch, Label dims automatically.",
      code: `<div className="flex items-center gap-2">
  <Checkbox id="locked-setting" disabled />
  <Label htmlFor="locked-setting">Managed by organization policy</Label>
</div>`,
      render: () => (
        <div className="flex items-center gap-2">
          <Checkbox id="label-locked-setting" disabled />
          <Label htmlFor="label-locked-setting">
            Managed by organization policy
          </Label>
        </div>
      ),
    },
  ],
  exports: ["Label"],
  api: [
    {
      name: "Label",
      description: "Styled native HTML <label> element forwarding ref and all standard label attributes.",
      props: [
        {
          name: "htmlFor",
          type: "string",
          description: "Matches the id of the associated form control.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional CSS classes merged with the default typography styles.",
        },
        {
          name: "children",
          type: "React.ReactNode",
          description: "Visible label text or inline elements.",
        },
      ],
    },
  ],
  notes: [
    "Use Field instead of Label whenever a form input also needs helper text, an info tooltip, optional/required markers, or validation errors.",
    "Always connect Label to its control with matching htmlFor and id attributes, or wrap the control inside Label, so clicking the label focuses or toggles the control.",
    "Label includes peer-disabled:opacity-50 so it visually dims when positioned immediately after a disabled Checkbox or Switch.",
  ],
};

export default doc;

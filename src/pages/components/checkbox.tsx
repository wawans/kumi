import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Label } from "@/components/ui/label";

const PERMISSIONS = [
  { id: "read", label: "Read workspace data" },
  { id: "write", label: "Edit settings and records" },
  { id: "billing", label: "Manage billing details" },
] as const;

function IndeterminateDemo() {
  const [selected, setSelected] = React.useState<string[]>(["read", "write"]);

  const allChecked = selected.length === PERMISSIONS.length;
  const isIndeterminate = selected.length > 0 && !allChecked;

  const toggleAll = (checked: boolean) => {
    setSelected(checked ? PERMISSIONS.map((p) => p.id) : []);
  };

  const toggleOne = (id: string, checked: boolean) => {
    setSelected((prev) =>
      checked ? [...prev, id] : prev.filter((item) => item !== id),
    );
  };

  return (
    <div className="grid w-full max-w-xs gap-2.5">
      <div className="flex items-center gap-2 border-b border-border pb-2">
        <Checkbox
          id="perm-all"
          checked={allChecked}
          indeterminate={isIndeterminate}
          onCheckedChange={(checked) => toggleAll(Boolean(checked))}
        />
        <Label htmlFor="perm-all">All permissions</Label>
      </div>
      <div className="grid gap-2 pl-5">
        {PERMISSIONS.map((perm) => (
          <div key={perm.id} className="flex items-center gap-2">
            <Checkbox
              id={`perm-${perm.id}`}
              checked={selected.includes(perm.id)}
              onCheckedChange={(checked) =>
                toggleOne(perm.id, Boolean(checked))
              }
            />
            <Label htmlFor={`perm-${perm.id}`} className="font-normal">
              {perm.label}
            </Label>
          </div>
        ))}
      </div>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "checkbox",
  usage: `import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";

export function Example() {
  return (
    <Field controlFirst label="Email notifications">
      <Checkbox defaultChecked />
    </Field>
  );
}`,
  hero: {
    description:
      "Binary and indeterminate selection control built on Base UI Checkbox.",
    code: `function IndeterminateDemo() {
  const [selected, setSelected] = React.useState<string[]>(["read", "write"]);
  const allChecked = selected.length === PERMISSIONS.length;
  const isIndeterminate = selected.length > 0 && !allChecked;

  return (
    <div className="grid max-w-xs gap-2.5">
      <div className="flex items-center gap-2 border-b border-border pb-2">
        <Checkbox
          id="perm-all"
          checked={allChecked}
          indeterminate={isIndeterminate}
          onCheckedChange={(checked) =>
            setSelected(checked ? PERMISSIONS.map((p) => p.id) : [])
          }
        />
        <Label htmlFor="perm-all">All permissions</Label>
      </div>
      {/* Individual permission checkboxes */}
    </div>
  );
}`,
    render: () => <IndeterminateDemo />,
  },
  examples: [
    {
      id: "sizes",
      title: "Sizes",
      description: "Choose sm, base, or lg to align with surrounding text density.",
      code: `<div className="flex flex-wrap items-center gap-5">
  <div className="flex items-center gap-2">
    <Checkbox id="cb-sm" size="sm" defaultChecked />
    <Label htmlFor="cb-sm" className="text-xs">Small</Label>
  </div>
  <div className="flex items-center gap-2">
    <Checkbox id="cb-base" size="base" defaultChecked />
    <Label htmlFor="cb-base">Base</Label>
  </div>
  <div className="flex items-center gap-2">
    <Checkbox id="cb-lg" size="lg" defaultChecked />
    <Label htmlFor="cb-lg" className="text-base">Large</Label>
  </div>
</div>`,
      render: () => (
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-2">
            <Checkbox id="cb-sm" size="sm" defaultChecked />
            <Label htmlFor="cb-sm" className="text-xs">
              Small
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="cb-base" size="base" defaultChecked />
            <Label htmlFor="cb-base">Base</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="cb-lg" size="lg" defaultChecked />
            <Label htmlFor="cb-lg" className="text-base">
              Large
            </Label>
          </div>
        </div>
      ),
    },
    {
      id: "with-field",
      title: "With Field & Descriptions",
      description:
        "Use Field with controlFirst to align checkboxes cleanly alongside multi-line helper descriptions.",
      layout: "padded",
      code: `<div className="grid max-w-md gap-4">
  <Field
    controlFirst
    label="Security alerts"
    description="Notify admins when sign-ins come from a new device."
  >
    <Checkbox defaultChecked />
  </Field>
  <Field
    controlFirst
    label="Confirm destructive action"
    error="You must confirm before continuing."
  >
    <Checkbox />
  </Field>
</div>`,
      render: () => (
        <div className="grid w-full max-w-md gap-4">
          <Field
            controlFirst
            label="Security alerts"
            description="Notify admins when sign-ins come from a new device."
          >
            <Checkbox defaultChecked />
          </Field>
          <Field
            controlFirst
            label="Confirm destructive action"
            error="You must confirm before continuing."
          >
            <Checkbox />
          </Field>
        </div>
      ),
    },
    {
      id: "disabled",
      title: "Disabled States",
      description: "Disabled checkboxes preserve checked and indeterminate visuals at reduced opacity.",
      code: `<div className="flex flex-wrap items-center gap-5">
  <div className="flex items-center gap-2">
    <Checkbox id="cb-dis-off" disabled />
    <Label htmlFor="cb-dis-off">Unchecked</Label>
  </div>
  <div className="flex items-center gap-2">
    <Checkbox id="cb-dis-on" disabled defaultChecked />
    <Label htmlFor="cb-dis-on">Checked</Label>
  </div>
  <div className="flex items-center gap-2">
    <Checkbox id="cb-dis-ind" disabled indeterminate />
    <Label htmlFor="cb-dis-ind">Indeterminate</Label>
  </div>
</div>`,
      render: () => (
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-2">
            <Checkbox id="cb-dis-off" disabled />
            <Label htmlFor="cb-dis-off">Unchecked</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="cb-dis-on" disabled defaultChecked />
            <Label htmlFor="cb-dis-on">Checked</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="cb-dis-ind" disabled indeterminate />
            <Label htmlFor="cb-dis-ind">Indeterminate</Label>
          </div>
        </div>
      ),
    },
  ],
  exports: ["Checkbox", "checkboxVariants"],
  api: [
    {
      name: "Checkbox",
      description: "Wraps @base-ui/react/checkbox Root and Indicator with check and minus Phosphor icons.",
      props: [
        {
          name: "size",
          type: '"sm" | "base" | "lg"',
          default: '"base"',
          description: "Controls checkbox box dimensions and indicator icon size.",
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
          name: "indeterminate",
          type: "boolean",
          default: "false",
          description: "Displays a minus icon to represent a partially selected parent group.",
        },
        {
          name: "onCheckedChange",
          type: "(checked: boolean, eventDetails: Checkbox.Root.ChangeEventDetails) => void",
          description: "Callback fired whenever the checked state toggles.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables user interaction and dims the indicator.",
        },
        {
          name: "name",
          type: "string",
          description: "Form field name submitted when checked.",
        },
        {
          name: "value",
          type: "string",
          description: "Submitted form value when checked.",
        },
      ],
    },
  ],
  notes: [
    "Press Space to toggle a focused Checkbox. Clicking an associated FieldLabel or Label also toggles the control.",
    "When indeterminate is true, Base UI sets data-indeterminate on the root and Kumi automatically swaps the check icon for a minus icon.",
    "Checkbox includes the Tailwind peer class so a sibling Label immediately after it dims automatically when disabled.",
  ],
};

export default doc;

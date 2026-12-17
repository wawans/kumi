import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Field } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ROLES: Record<string, string> = {
  viewer: "Viewer",
  editor: "Editor",
  admin: "Administrator",
  owner: "Workspace Owner",
};

function ControlledSelectDemo() {
  const [role, setRole] = React.useState<string>("editor");

  return (
    <div className="grid w-full max-w-xs gap-2">
      <Select
        value={role}
        onValueChange={(value) => {
          if (value) setRole(String(value));
        }}
        items={ROLES}
      >
        <SelectTrigger aria-label="Member role">
          <SelectValue placeholder="Choose a role…" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="viewer">Viewer</SelectItem>
          <SelectItem value="editor">Editor</SelectItem>
          <SelectItem value="admin">Administrator</SelectItem>
          <SelectItem value="owner">Workspace Owner</SelectItem>
        </SelectContent>
      </Select>
      <p className="text-xs text-muted-foreground">
        Selected role:{" "}
        <strong className="font-medium text-foreground">{ROLES[role]}</strong>
      </p>
    </div>
  );
}

const REGIONS: Record<string, string> = {
  "us-east": "US East (Virginia)",
  "us-west": "US West (Oregon)",
  "eu-west": "Europe West (London)",
  "eu-central": "Europe Central (Frankfurt)",
  "ap-east": "Asia Pacific (Tokyo)",
};

function GroupedSelectDemo() {
  const [region, setRegion] = React.useState<string | null>(null);

  return (
    <div className="w-full max-w-xs">
      <Select
        value={region}
        onValueChange={(value) => setRegion(value ? String(value) : null)}
        items={REGIONS}
      >
        <SelectTrigger aria-label="Primary region">
          <SelectValue placeholder="Select a region…" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectGroupLabel>North America</SelectGroupLabel>
            <SelectItem value="us-east">US East (Virginia)</SelectItem>
            <SelectItem value="us-west">US West (Oregon)</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectGroupLabel>Europe</SelectGroupLabel>
            <SelectItem value="eu-west">Europe West (London)</SelectItem>
            <SelectItem value="eu-central">Europe Central (Frankfurt)</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectGroupLabel>Asia-Pacific</SelectGroupLabel>
            <SelectItem value="ap-east">Asia Pacific (Tokyo)</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "select",
  usage: `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function Example() {
  return (
    <Select defaultValue="daily">
      <SelectTrigger aria-label="Digest frequency">
        <SelectValue placeholder="Choose frequency…" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="daily">Daily</SelectItem>
        <SelectItem value="weekly">Weekly</SelectItem>
        <SelectItem value="monthly">Monthly</SelectItem>
      </SelectContent>
    </Select>
  );
}`,
  hero: {
    description:
      "Accessible single-option dropdown built on Base UI Select and styled to match Kumi Input.",
    code: `function ControlledSelectDemo() {
  const [role, setRole] = React.useState("editor");

  return (
    <Select value={role} onValueChange={(v) => v && setRole(String(v))} items={ROLES}>
      <SelectTrigger aria-label="Member role">
        <SelectValue placeholder="Choose a role…" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="viewer">Viewer</SelectItem>
        <SelectItem value="editor">Editor</SelectItem>
        <SelectItem value="admin">Administrator</SelectItem>
        <SelectItem value="owner">Workspace Owner</SelectItem>
      </SelectContent>
    </Select>
  );
}`,
    render: () => <ControlledSelectDemo />,
  },
  examples: [
    {
      id: "grouped",
      title: "Grouped Options & Separators",
      description:
        "Organize longer option lists with SelectGroup, SelectGroupLabel, and SelectSeparator.",
      code: `<Select items={REGIONS}>
  <SelectTrigger aria-label="Primary region">
    <SelectValue placeholder="Select a region…" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectGroupLabel>North America</SelectGroupLabel>
      <SelectItem value="us-east">US East (Virginia)</SelectItem>
      <SelectItem value="us-west">US West (Oregon)</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectGroup>
      <SelectGroupLabel>Europe</SelectGroupLabel>
      <SelectItem value="eu-west">Europe West (London)</SelectItem>
      <SelectItem value="eu-central">Europe Central (Frankfurt)</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>`,
      render: () => <GroupedSelectDemo />,
    },
    {
      id: "with-field",
      title: "With Field, Invalid & Disabled States",
      description:
        "Drop Select directly into Field for labels, descriptions, error rings, and disabled options.",
      layout: "padded",
      code: `<div className="grid max-w-sm gap-4">
  <Field label="Default timezone" description="Used for scheduled reports.">
    <Select defaultValue="utc">
      <SelectTrigger>
        <SelectValue placeholder="Choose timezone…" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="utc">UTC (Coordinated Universal Time)</SelectItem>
        <SelectItem value="est">Eastern Time (US & Canada)</SelectItem>
        <SelectItem value="pst">Pacific Time (US & Canada)</SelectItem>
        <SelectItem value="legacy" disabled>Legacy offset (deprecated)</SelectItem>
      </SelectContent>
    </Select>
  </Field>

  <Field label="Billing country" error="Select a country to continue.">
    <Select>
      <SelectTrigger>
        <SelectValue placeholder="Choose country…" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="us">United States</SelectItem>
        <SelectItem value="gb">United Kingdom</SelectItem>
        <SelectItem value="jp">Japan</SelectItem>
      </SelectContent>
    </Select>
  </Field>
</div>`,
      render: () => (
        <div className="grid w-full max-w-sm gap-4">
          <Field
            label="Default timezone"
            description="Used for scheduled reports."
          >
            <Select defaultValue="utc">
              <SelectTrigger>
                <SelectValue placeholder="Choose timezone…" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="utc">
                  UTC (Coordinated Universal Time)
                </SelectItem>
                <SelectItem value="est">Eastern Time (US & Canada)</SelectItem>
                <SelectItem value="pst">Pacific Time (US & Canada)</SelectItem>
                <SelectItem value="legacy" disabled>
                  Legacy offset (deprecated)
                </SelectItem>
              </SelectContent>
            </Select>
          </Field>

          <Field label="Billing country" error="Select a country to continue.">
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Choose country…" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="us">United States</SelectItem>
                <SelectItem value="gb">United Kingdom</SelectItem>
                <SelectItem value="jp">Japan</SelectItem>
              </SelectContent>
            </Select>
          </Field>
        </div>
      ),
    },
  ],
  exports: [
    "Select",
    "SelectTrigger",
    "SelectValue",
    "SelectContent",
    "SelectItem",
    "SelectGroup",
    "SelectGroupLabel",
    "SelectLabel",
    "SelectSeparator",
  ],
  api: [
    {
      name: "Select",
      description: "Re-export of @base-ui/react/select Root.",
      props: [
        {
          name: "value",
          type: "Value | null",
          description: "Controlled selected value.",
        },
        {
          name: "defaultValue",
          type: "Value | null",
          description: "Initial selected value when uncontrolled.",
        },
        {
          name: "onValueChange",
          type: "(value: Value | null, eventDetails: Select.Root.ChangeEventDetails) => void",
          description: "Callback fired whenever the selection changes.",
        },
        {
          name: "items",
          type: "Record<string, React.ReactNode> | Array<{ value: Value; label: React.ReactNode }>",
          description: "Optional map of values to human-readable labels so SelectValue renders cleanly before opening the popup.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables opening the dropdown and changing the selection.",
        },
        {
          name: "name",
          type: "string",
          description: "Form input name for native form submission.",
        },
      ],
    },
    {
      name: "SelectTrigger & SelectContent",
      description: "Trigger button styled like Input and portaled popup container.",
      props: [
        {
          name: "side",
          type: '"top" | "bottom" | "left" | "right"',
          default: '"bottom"',
          description: "Preferred side of the trigger where SelectContent opens.",
        },
        {
          name: "align",
          type: '"start" | "center" | "end"',
          default: '"center"',
          description: "Horizontal alignment of SelectContent relative to the trigger.",
        },
        {
          name: "sideOffset",
          type: "number",
          default: "4",
          description: "Distance in pixels between SelectTrigger and SelectContent.",
        },
      ],
    },
    {
      name: "SelectItem",
      description: "Selectable menu option with an automatic check indicator.",
      props: [
        {
          name: "value",
          type: "Value",
          description: "Value represented by this option.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Prevents highlighting or selecting this option.",
        },
      ],
    },
  ],
  notes: [
    "Pass an items map on Select when using controlled values so SelectValue displays the friendly label immediately before the popup is opened.",
    "Use Arrow keys, typeahead characters, Home/End, Enter, and Escape to navigate and select options via keyboard.",
    "SelectGroupLabel must be used inside SelectGroup; use SelectLabel if you need a standalone section heading inside SelectContent.",
    "For searchable lists of more than ~12 options, use Combobox instead of Select.",
  ],
};

export default doc;

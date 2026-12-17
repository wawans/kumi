import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

function ControlledInputDemo() {
  const [name, setName] = React.useState("production-api");

  return (
    <div className="grid w-full max-w-sm gap-2">
      <Input
        value={name}
        onValueChange={setName}
        placeholder="Enter service name…"
        aria-label="Service name"
      />
      <p className="text-xs text-muted-foreground">
        Current value:{" "}
        <span className="font-mono text-foreground">{name || "(empty)"}</span>
      </p>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "input",
  usage: `import { Input } from "@/components/ui/input";

export function Example() {
  return <Input placeholder="you@example.com" type="email" />;
}`,
  hero: {
    description:
      "Flat single-line text input built on Base UI with crisp focus and validation rings.",
    code: `function ControlledInputDemo() {
  const [name, setName] = React.useState("production-api");

  return (
    <div className="grid w-full max-w-sm gap-2">
      <Input
        value={name}
        onValueChange={setName}
        placeholder="Enter service name…"
        aria-label="Service name"
      />
      <p className="text-xs text-muted-foreground">
        Current value: <span className="font-mono">{name || "(empty)"}</span>
      </p>
    </div>
  );
}`,
    render: () => <ControlledInputDemo />,
  },
  examples: [
    {
      id: "sizes",
      title: "Sizes",
      description:
        "Four height presets (xs, sm, base, lg) aligned with Kumi Button and Select heights.",
      layout: "padded",
      code: `<div className="grid max-w-sm gap-3">
  <Input size="xs" placeholder="Extra small (xs)" />
  <Input size="sm" placeholder="Small (sm)" />
  <Input size="base" placeholder="Base (default)" />
  <Input size="lg" placeholder="Large (lg)" />
</div>`,
      render: () => (
        <div className="grid w-full max-w-sm gap-3">
          <Input size="xs" placeholder="Extra small (xs)" aria-label="Extra small input" />
          <Input size="sm" placeholder="Small (sm)" aria-label="Small input" />
          <Input size="base" placeholder="Base (default)" aria-label="Base input" />
          <Input size="lg" placeholder="Large (lg)" aria-label="Large input" />
        </div>
      ),
    },
    {
      id: "states",
      title: "Disabled & Invalid States",
      description:
        "Invalid inputs switch their border ring to the destructive token automatically via aria-invalid.",
      layout: "padded",
      code: `<div className="grid max-w-sm gap-3">
  <Input defaultValue="Read-only value" readOnly />
  <Input defaultValue="Disabled input" disabled />
  <Input defaultValue="not-an-email" aria-invalid="true" />
</div>`,
      render: () => (
        <div className="grid w-full max-w-sm gap-3">
          <Input defaultValue="Read-only value" readOnly aria-label="Read-only input" />
          <Input defaultValue="Disabled input" disabled aria-label="Disabled input" />
          <Input defaultValue="not-an-email" aria-invalid="true" aria-label="Invalid input" />
        </div>
      ),
    },
    {
      id: "with-field",
      title: "Inside Field",
      description:
        "Wrap Input in Field to connect labels, descriptions, and validation errors automatically.",
      layout: "padded",
      code: `<div className="grid max-w-sm gap-4">
  <Field
    label="Workspace domain"
    description="Used to build your team's sign-in link."
    required
  >
    <Input name="domain" placeholder="acme-team" required />
  </Field>
  <Field
    label="Support email"
    error="Enter a valid work email address."
  >
    <Input name="email" type="email" defaultValue="team@" />
  </Field>
</div>`,
      render: () => (
        <div className="grid w-full max-w-sm gap-4">
          <Field
            label="Workspace domain"
            description="Used to build your team's sign-in link."
            required
          >
            <Input name="domain" placeholder="acme-team" required />
          </Field>
          <Field
            label="Support email"
            error="Enter a valid work email address."
          >
            <Input name="email" type="email" defaultValue="team@" />
          </Field>
        </div>
      ),
    },
  ],
  exports: ["Input", "inputVariants"],
  api: [
    {
      name: "Input",
      description: "Wraps @base-ui/react/input with Kumi sizing and flat ring styling.",
      props: [
        {
          name: "size",
          type: '"xs" | "sm" | "base" | "lg"',
          default: '"base"',
          description: "Controls input height, horizontal padding, and font size.",
        },
        {
          name: "type",
          type: "React.HTMLInputTypeAttribute",
          default: '"text"',
          description: "Standard HTML input type such as text, email, url, search, or number.",
        },
        {
          name: "value",
          type: "string | number | readonly string[]",
          description: "Controlled input value.",
        },
        {
          name: "defaultValue",
          type: "string | number | readonly string[]",
          description: "Initial value when uncontrolled.",
        },
        {
          name: "onValueChange",
          type: "(value: string, eventDetails: Input.ChangeEventDetails) => void",
          description: "Base UI convenience callback fired with the updated string value.",
        },
        {
          name: "placeholder",
          type: "string",
          description: "Hint text shown when the input is empty.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables editing and reduces opacity.",
        },
        {
          name: "aria-invalid",
          type: 'boolean | "true" | "false"',
          description: "Switches the border and focus ring to the destructive token.",
        },
        {
          name: "render",
          type: "React.ReactElement | ((props, state) => React.ReactElement)",
          description: "Base UI render prop to customize the underlying input element.",
        },
      ],
    },
  ],
  notes: [
    "Built on Base UI Input, so placing it inside Field wires id, aria-describedby, and aria-invalid automatically without manual IDs.",
    "Because Input omits the native numeric HTML size attribute in favor of the visual size scale, use width utilities like w-40 or max-w-sm to control horizontal width.",
    "Prefer InputGroup when adding leading icons, trailing units, or inline keyboard shortcuts inside the same border ring.",
  ],
};

export default doc;

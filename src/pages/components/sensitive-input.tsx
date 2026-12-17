import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Field } from "@/components/ui/field";
import { SensitiveInput } from "@/components/ui/sensitive-input";

function TokenInputDemo() {
  const [secret, setSecret] = React.useState("sk_live_9f4e2a1c8b7d6e5f");

  return (
    <div className="w-full max-w-sm">
      <Field
        label="API signing secret"
        description="Click the eye button to inspect or hide the token."
      >
        <SensitiveInput
          value={secret}
          onValueChange={setSecret}
          toggleLabel="Toggle signing secret visibility"
        />
      </Field>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "sensitive-input",
  usage: `import { SensitiveInput } from "@/components/ui/sensitive-input";

export function Example() {
  return <SensitiveInput placeholder="Enter password…" />;
}`,
  hero: {
    description:
      "Password and secret token input with an accessible show/hide visibility toggle.",
    code: `function TokenInputDemo() {
  const [secret, setSecret] = React.useState("sk_live_9f4e2a1c8b7d6e5f");

  return (
    <Field
      label="API signing secret"
      description="Click the eye button to inspect or hide the token."
    >
      <SensitiveInput
        value={secret}
        onValueChange={setSecret}
        toggleLabel="Toggle signing secret visibility"
      />
    </Field>
  );
}`,
    render: () => <TokenInputDemo />,
  },
  examples: [
    {
      id: "sizes",
      title: "Sizes",
      description:
        "Supports the full Input size scale (xs, sm, base, lg) and adjusts the inline toggle button size automatically.",
      layout: "padded",
      code: `<div className="grid max-w-sm gap-3">
  <SensitiveInput size="xs" defaultValue="secret-xs" />
  <SensitiveInput size="sm" defaultValue="secret-sm" />
  <SensitiveInput size="base" defaultValue="secret-base" />
  <SensitiveInput size="lg" defaultValue="secret-lg" />
</div>`,
      render: () => (
        <div className="grid w-full max-w-sm gap-3">
          <SensitiveInput size="xs" defaultValue="secret-xs" aria-label="Extra small secret" />
          <SensitiveInput size="sm" defaultValue="secret-sm" aria-label="Small secret" />
          <SensitiveInput size="base" defaultValue="secret-base" aria-label="Base secret" />
          <SensitiveInput size="lg" defaultValue="secret-lg" aria-label="Large secret" />
        </div>
      ),
    },
    {
      id: "states",
      title: "Invalid & Disabled",
      description:
        "Integrates with Field error messages and disables both the input and toggle button when disabled.",
      layout: "padded",
      code: `<div className="grid max-w-sm gap-4">
  <Field label="New password" error="Password must be at least 12 characters.">
    <SensitiveInput defaultValue="short" />
  </Field>
  <Field label="Rotated key">
    <SensitiveInput defaultValue="sk_old_1234567890" disabled />
  </Field>
</div>`,
      render: () => (
        <div className="grid w-full max-w-sm gap-4">
          <Field
            label="New password"
            error="Password must be at least 12 characters."
          >
            <SensitiveInput defaultValue="short" />
          </Field>
          <Field label="Rotated key">
            <SensitiveInput defaultValue="sk_old_1234567890" disabled />
          </Field>
        </div>
      ),
    },
  ],
  exports: ["SensitiveInput"],
  api: [
    {
      name: "SensitiveInput",
      description:
        "Composes Kumi Input and an icon Button. Accepts all Input props except type (managed internally).",
      props: [
        {
          name: "size",
          type: '"xs" | "sm" | "base" | "lg"',
          default: '"base"',
          description: "Matches Input heights and scales the embedded toggle button.",
        },
        {
          name: "toggleLabel",
          type: "string",
          default: '"Toggle password visibility"',
          description: "Accessible aria-label and tooltip title for the show/hide button.",
        },
        {
          name: "value",
          type: "string | number | readonly string[]",
          description: "Controlled secret value.",
        },
        {
          name: "defaultValue",
          type: "string | number | readonly string[]",
          description: "Initial value when uncontrolled.",
        },
        {
          name: "onValueChange",
          type: "(value: string, eventDetails: Input.ChangeEventDetails) => void",
          description: "Callback fired with the updated string value.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables both the input and the visibility toggle button.",
        },
      ],
    },
  ],
  notes: [
    "SensitiveInput intentionally omits the type prop and switches between type=\"password\" and type=\"text\" internally.",
    "The visibility button sets aria-pressed to reflect whether the value is currently revealed and uses type=\"button\" so it never submits forms.",
    "Because it renders Kumi Input underneath, placing SensitiveInput inside Field automatically connects labels, descriptions, and validation errors.",
  ],
};

export default doc;

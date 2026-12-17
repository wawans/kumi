import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldRoot,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { TooltipProvider } from "@/components/ui/tooltip";

function ValidationFormDemo() {
  const [submitted, setSubmitted] = React.useState<string | null>(null);

  return (
    <TooltipProvider>
      <form
        className="grid w-full max-w-md gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          setSubmitted(String(data.get("projectName") ?? ""));
        }}
      >
        <Field
          label="Project name"
          labelTooltip="Shown in billing statements and team invitations."
          description="Use lowercase letters, numbers, and hyphens."
          required
        >
          <Input
            name="projectName"
            placeholder="marketing-site"
            required
            pattern="[a-z0-9-]+"
          />
        </Field>

        <Field
          label="Custom alias"
          description="Leave blank to use the generated project URL."
          required={false}
        >
          <Input name="alias" placeholder="docs.example.com" />
        </Field>

        <div className="flex items-center gap-3">
          <Button type="submit" variant="primary" size="sm">
            Validate & save
          </Button>
          {submitted && (
            <span className="text-xs text-muted-foreground">
              Saved <strong className="font-medium text-foreground">{submitted}</strong>
            </span>
          )}
        </div>
      </form>
    </TooltipProvider>
  );
}

const doc: ComponentDoc = {
  slug: "field",
  usage: `import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function Example() {
  return (
    <Field label="Email" description="We only use this for account notices." required>
      <Input name="email" type="email" required />
    </Field>
  );
}`,
  hero: {
    description:
      "Compose labels, required or optional indicators, info tooltips, descriptions, and validation errors around any Kumi form control.",
    layout: "padded",
    code: `function ValidationFormDemo() {
  return (
    <TooltipProvider>
      <form className="grid max-w-md gap-4">
        <Field
          label="Project name"
          labelTooltip="Shown in billing statements and team invitations."
          description="Use lowercase letters, numbers, and hyphens."
          required
        >
          <Input
            name="projectName"
            placeholder="marketing-site"
            required
            pattern="[a-z0-9-]+"
          />
        </Field>

        <Field
          label="Custom alias"
          description="Leave blank to use the generated project URL."
          required={false}
        >
          <Input name="alias" placeholder="docs.example.com" />
        </Field>

        <Button type="submit" variant="primary" size="sm">
          Validate & save
        </Button>
      </form>
    </TooltipProvider>
  );
}`,
    render: () => <ValidationFormDemo />,
  },
  examples: [
    {
      id: "control-first",
      title: "Control-First Layout",
      description:
        "Set controlFirst for checkboxes and switches so the control sits to the left of its label and description.",
      layout: "padded",
      code: `<div className="grid max-w-md gap-4">
  <Field
    controlFirst
    label="Automatic updates"
    description="Install security patches as soon as they are released."
  >
    <Switch defaultChecked />
  </Field>
  <Field
    controlFirst
    label="Accept terms of service"
    description="Required before creating a workspace."
  >
    <Checkbox defaultChecked />
  </Field>
</div>`,
      render: () => (
        <div className="grid w-full max-w-md gap-4">
          <Field
            controlFirst
            label="Automatic updates"
            description="Install security patches as soon as they are released."
          >
            <Switch defaultChecked />
          </Field>
          <Field
            controlFirst
            label="Accept terms of service"
            description="Required before creating a workspace."
          >
            <Checkbox defaultChecked />
          </Field>
        </div>
      ),
    },
    {
      id: "error-state",
      title: "Explicit Error Message",
      description:
        "Passing error marks the field invalid, replaces the description text, and styles the child control with a destructive ring.",
      layout: "padded",
      code: `<Field
  label="API endpoint"
  description="Must begin with https://"
  error="URL must use HTTPS."
>
  <Input defaultValue="http://api.example.com" />
</Field>`,
      render: () => (
        <div className="w-full max-w-md">
          <Field
            label="API endpoint"
            description="Must begin with https://"
            error="URL must use HTTPS."
          >
            <Input defaultValue="http://api.example.com" />
          </Field>
        </div>
      ),
    },
    {
      id: "custom-composition",
      title: "Subcomponent Composition",
      description:
        "Use FieldRoot, FieldLabel, FieldDescription, and FieldError directly when you need a custom header or layout.",
      layout: "padded",
      code: `<FieldRoot className="grid max-w-md gap-1.5">
  <div className="flex items-center justify-between">
    <FieldLabel>Webhook secret</FieldLabel>
    <span className="text-xs text-muted-foreground">32+ characters</span>
  </div>
  <Input placeholder="whsec_..." />
  <FieldDescription>
    Used to verify incoming event signatures.
  </FieldDescription>
  <FieldError />
</FieldRoot>`,
      render: () => (
        <FieldRoot className="grid w-full max-w-md gap-1.5">
          <div className="flex items-center justify-between">
            <FieldLabel>Webhook secret</FieldLabel>
            <span className="text-xs text-muted-foreground">32+ characters</span>
          </div>
          <Input placeholder="whsec_..." />
          <FieldDescription>
            Used to verify incoming event signatures.
          </FieldDescription>
          <FieldError />
        </FieldRoot>
      ),
    },
  ],
  exports: [
    "Field",
    "FieldRoot",
    "FieldLabel",
    "FieldDescription",
    "FieldError",
  ],
  api: [
    {
      name: "Field",
      description: "High-level convenience wrapper built on Base UI Field.Root.",
      props: [
        {
          name: "label",
          type: "React.ReactNode",
          description: "Label displayed above the control (or beside it when controlFirst is true).",
        },
        {
          name: "labelTooltip",
          type: "React.ReactNode",
          description: "Optional tooltip content revealed by an info icon button beside the label.",
        },
        {
          name: "description",
          type: "React.ReactNode",
          description: "Helper text displayed below the control. Hidden while error is set.",
        },
        {
          name: "error",
          type: "React.ReactNode",
          description: "Error text shown unconditionally; also sets invalid={true} on Field.Root.",
        },
        {
          name: "required",
          type: "boolean",
          description: "true renders a red asterisk with screen-reader text; false renders a muted \"(optional)\" marker; undefined renders no marker.",
        },
        {
          name: "hideLabel",
          type: "boolean",
          default: "false",
          description: "Omits the label row when the child control provides its own accessible name.",
        },
        {
          name: "controlFirst",
          type: "boolean",
          default: "false",
          description: "Places the child control before the label and message block for checkbox or switch rows.",
        },
        {
          name: "invalid",
          type: "boolean",
          description: "Marks the field invalid without supplying an explicit error string.",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Disables all Base UI controls inside the field.",
        },
      ],
    },
    {
      name: "FieldRoot / FieldLabel / FieldDescription / FieldError",
      description: "Lower-level Base UI Field primitives styled with Kumi tokens for custom layouts.",
      props: [
        {
          name: "match",
          type: "boolean | keyof ValidityState",
          description: "Available on FieldError to control which validation condition reveals the message.",
        },
        {
          name: "className",
          type: "string",
          description: "Custom utility classes for layout or spacing overrides.",
        },
      ],
    },
  ],
  notes: [
    "Setting required on Field only renders the visual marker; put required on the inner control (such as <Input required />) to participate in HTML validation.",
    "When error is provided, Field automatically marks BaseField.Root as invalid and replaces the helper description with the error message.",
    "When using labelTooltip, wrap your form or application root in TooltipProvider so hover delays are shared smoothly.",
    "All Base UI controls (Input, Textarea, Checkbox, Switch, Select, Combobox, Autocomplete) wire into Field automatically without manual htmlFor or aria-describedby props.",
  ],
};

export default doc;

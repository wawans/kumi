import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Field } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

function CharacterCounterDemo() {
  const [notes, setNotes] = React.useState(
    "Add a short release summary for teammates reviewing this change.",
  );
  const limit = 240;

  return (
    <div className="grid w-full max-w-md gap-1.5">
      <Field
        label="Release notes"
        description={`${notes.length} / ${limit} characters`}
      >
        <Textarea
          value={notes}
          onValueChange={(value) => setNotes(value.slice(0, limit))}
          rows={3}
          placeholder="Describe what changed…"
        />
      </Field>
    </div>
  );
}

function AutoResizeDemo() {
  const [value, setValue] = React.useState(
    "Start typing multiple lines and this field grows smoothly with its content.",
  );

  return (
    <div className="w-full max-w-md">
      <Field
        label="Auto-resizing comment"
        description="Uses CSS field-sizing-content when autoResize is enabled."
      >
        <Textarea
          autoResize
          value={value}
          onValueChange={setValue}
          placeholder="Write a comment…"
        />
      </Field>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "textarea",
  usage: `import { Textarea } from "@/components/ui/textarea";

export function Example() {
  return <Textarea placeholder="Write your message…" rows={4} />;
}`,
  hero: {
    description:
      "Multi-line text control integrated with Base UI Field for automatic label, description, and error wiring.",
    code: `function CharacterCounterDemo() {
  const [notes, setNotes] = React.useState(
    "Add a short release summary for teammates reviewing this change.",
  );
  const limit = 240;

  return (
    <Field
      label="Release notes"
      description={\`\${notes.length} / \${limit} characters\`}
    >
      <Textarea
        value={notes}
        onValueChange={(value) => setNotes(value.slice(0, limit))}
        rows={3}
        placeholder="Describe what changed…"
      />
    </Field>
  );
}`,
    render: () => <CharacterCounterDemo />,
  },
  examples: [
    {
      id: "auto-resize",
      title: "Auto-Resize",
      description:
        "Enable autoResize to expand the textarea vertically as the user adds lines.",
      code: `<Field
  label="Auto-resizing comment"
  description="Uses CSS field-sizing-content when autoResize is enabled."
>
  <Textarea autoResize placeholder="Write a comment…" />
</Field>`,
      render: () => <AutoResizeDemo />,
    },
    {
      id: "sizes",
      title: "Sizes",
      description:
        "Choose xs, sm, base, or lg to match the density of surrounding form controls.",
      layout: "padded",
      code: `<div className="grid max-w-md gap-3">
  <Textarea size="xs" placeholder="Extra small (xs)" />
  <Textarea size="sm" placeholder="Small (sm)" />
  <Textarea size="base" placeholder="Base (default)" />
  <Textarea size="lg" placeholder="Large (lg)" />
</div>`,
      render: () => (
        <div className="grid w-full max-w-md gap-3">
          <Textarea size="xs" placeholder="Extra small (xs)" aria-label="Extra small textarea" />
          <Textarea size="sm" placeholder="Small (sm)" aria-label="Small textarea" />
          <Textarea size="base" placeholder="Base (default)" aria-label="Base textarea" />
          <Textarea size="lg" placeholder="Large (lg)" aria-label="Large textarea" />
        </div>
      ),
    },
    {
      id: "states",
      title: "Disabled & Invalid States",
      description:
        "Combine with Field error messages or pass disabled directly.",
      layout: "padded",
      code: `<div className="grid max-w-md gap-4">
  <Field label="Reason for change" error="Please provide at least 20 characters.">
    <Textarea defaultValue="Too short" />
  </Field>
  <Field label="Archived note">
    <Textarea defaultValue="This note is locked and cannot be edited." disabled />
  </Field>
</div>`,
      render: () => (
        <div className="grid w-full max-w-md gap-4">
          <Field
            label="Reason for change"
            error="Please provide at least 20 characters."
          >
            <Textarea defaultValue="Too short" />
          </Field>
          <Field label="Archived note">
            <Textarea
              defaultValue="This note is locked and cannot be edited."
              disabled
            />
          </Field>
        </div>
      ),
    },
  ],
  exports: ["Textarea", "InputArea", "textareaVariants"],
  api: [
    {
      name: "Textarea",
      description:
        "Wraps a native textarea inside Base UI Field.Control. Also exported under the alias InputArea.",
      props: [
        {
          name: "size",
          type: '"xs" | "sm" | "base" | "lg"',
          default: '"base"',
          description: "Controls minimum height, padding, and text size.",
        },
        {
          name: "autoResize",
          type: "boolean",
          default: "false",
          description: "Applies field-sizing-content so the control grows to fit typed text.",
        },
        {
          name: "onValueChange",
          type: "(value: string) => void",
          description: "Convenience callback invoked with the updated string alongside native onChange.",
        },
        {
          name: "rows",
          type: "number",
          description: "Visible row count for the underlying textarea element.",
        },
        {
          name: "placeholder",
          type: "string",
          description: "Hint text shown when empty.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Prevents editing and dims the control.",
        },
        {
          name: "aria-invalid",
          type: 'boolean | "true" | "false"',
          description: "Highlights the border ring in the destructive token.",
        },
      ],
    },
  ],
  notes: [
    "Textarea renders through Base UI Field.Control, so placing it inside Field automatically links label, description, and error state.",
    "InputArea is exported as an exact alias for Textarea if your codebase prefers that naming.",
    "autoResize relies on modern CSS field-sizing: content and falls back gracefully to the configured min-height and scrollbars in older browsers.",
  ],
};

export default doc;

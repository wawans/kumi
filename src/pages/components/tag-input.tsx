import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Field } from "@/components/ui/field";
import { TagInput } from "@/components/ui/tag-input";

function ControlledTagsDemo() {
  const [tags, setTags] = React.useState<string[]>([
    "design-system",
    "react",
    "accessibility",
  ]);

  return (
    <div className="w-full max-w-md">
      <Field
        label="Topic tags"
        description="Press Enter or comma to add tags, Backspace to remove the last one, or paste a comma-separated list."
      >
        <TagInput
          value={tags}
          onValueChange={setTags}
          placeholder="Add a topic…"
          name="topics"
        />
      </Field>
    </div>
  );
}

function ValidatedTagsDemo() {
  const [emails, setEmails] = React.useState<string[]>(["team@example.com"]);
  const [rejected, setRejected] = React.useState<string | null>(null);

  return (
    <div className="w-full max-w-md">
      <Field
        label="Invite recipients (max 4)"
        description="Only valid email addresses are accepted."
        error={rejected ?? undefined}
      >
        <TagInput
          value={emails}
          onValueChange={(next) => {
            setEmails(next);
            setRejected(null);
          }}
          maxTags={4}
          placeholder="name@company.com"
          validateValue={(candidate) => {
            const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(candidate);
            setRejected(ok ? null : `"${candidate}" is not a valid email address.`);
            return ok;
          }}
        />
      </Field>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "tag-input",
  usage: `import { TagInput } from "@/components/ui/tag-input";

export function Example() {
  return <TagInput defaultValue={["frontend", "docs"]} placeholder="Add tag…" />;
}`,
  hero: {
    description:
      "Multi-value token editor supporting keyboard entry, comma or newline paste splitting, duplicate prevention, and form submission.",
    code: `function ControlledTagsDemo() {
  const [tags, setTags] = React.useState<string[]>([
    "design-system",
    "react",
    "accessibility",
  ]);

  return (
    <Field
      label="Topic tags"
      description="Press Enter or comma to add tags, Backspace to remove the last one, or paste a comma-separated list."
    >
      <TagInput
        value={tags}
        onValueChange={setTags}
        placeholder="Add a topic…"
        name="topics"
      />
    </Field>
  );
}`,
    render: () => <ControlledTagsDemo />,
  },
  examples: [
    {
      id: "validation-and-limit",
      title: "Validation & Max Tags",
      description:
        "Combine validateValue and maxTags to constrain input format and cap the number of tokens.",
      code: `function ValidatedTagsDemo() {
  const [emails, setEmails] = React.useState<string[]>(["team@example.com"]);
  const [rejected, setRejected] = React.useState<string | null>(null);

  return (
    <Field
      label="Invite recipients (max 4)"
      description="Only valid email addresses are accepted."
      error={rejected ?? undefined}
    >
      <TagInput
        value={emails}
        onValueChange={(next) => {
          setEmails(next);
          setRejected(null);
        }}
        maxTags={4}
        placeholder="name@company.com"
        validateValue={(candidate) => {
          const ok = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(candidate);
          setRejected(ok ? null : \`"\${candidate}" is not a valid email address.\`);
          return ok;
        }}
      />
    </Field>
  );
}`,
      render: () => <ValidatedTagsDemo />,
    },
    {
      id: "readonly-and-disabled",
      title: "Read-Only & Disabled",
      description:
        "Read-only hides chip remove buttons while keeping text selectable; disabled blocks all interaction.",
      layout: "padded",
      code: `<div className="grid max-w-md gap-4">
  <Field label="Assigned labels (read-only)">
    <TagInput defaultValue={["production", "eu-west"]} readOnly />
  </Field>
  <Field label="Locked scopes (disabled)">
    <TagInput defaultValue={["read:users", "read:billing"]} disabled />
  </Field>
</div>`,
      render: () => (
        <div className="grid w-full max-w-md gap-4">
          <Field label="Assigned labels (read-only)">
            <TagInput defaultValue={["production", "eu-west"]} readOnly />
          </Field>
          <Field label="Locked scopes (disabled)">
            <TagInput defaultValue={["read:users", "read:billing"]} disabled />
          </Field>
        </div>
      ),
    },
  ],
  exports: ["TagInput"],
  api: [
    {
      name: "TagInput",
      description: "Token input styled like Kumi Input with inline removable chips.",
      props: [
        {
          name: "value",
          type: "string[]",
          description: "Controlled list of tag strings.",
        },
        {
          name: "defaultValue",
          type: "string[]",
          default: "[]",
          description: "Initial tags when uncontrolled.",
        },
        {
          name: "onValueChange",
          type: "(tags: string[]) => void",
          description: "Called whenever tags are added or removed.",
        },
        {
          name: "placeholder",
          type: "string",
          default: '"Add tag…"',
          description: "Placeholder text shown inside the draft input.",
        },
        {
          name: "maxTags",
          type: "number",
          description: "Maximum number of tags allowed; disables text entry once reached.",
        },
        {
          name: "allowDuplicates",
          type: "boolean",
          default: "false",
          description: "Allow inserting a tag that already exists in the list.",
        },
        {
          name: "validateValue",
          type: "(value: string) => boolean",
          description: "Predicate called before adding each candidate tag; return false to reject it.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables adding, typing, and removing tags.",
        },
        {
          name: "readOnly",
          type: "boolean",
          default: "false",
          description: "Hides chip remove buttons and prevents edits without dimming.",
        },
        {
          name: "required",
          type: "boolean",
          default: "false",
          description: "Marks the underlying input required while the tag array is empty.",
        },
        {
          name: "name",
          type: "string",
          description: "Renders one hidden input per tag so FormData.getAll(name) returns all tags.",
        },
      ],
    },
  ],
  notes: [
    "Press Enter or comma to commit the draft text, blur the input to commit pending text, or press Backspace on an empty draft to remove the last tag.",
    "Pasting text containing commas or newlines splits and commits every valid entry automatically.",
    "Each chip's remove button has an accessible aria-label (`Remove <tag>`) and stops click propagation so it does not refocus unnecessarily.",
    "Setting name emits hidden <input type=\"hidden\" /> elements so native HTML forms submit all tags cleanly.",
  ],
};

export default doc;

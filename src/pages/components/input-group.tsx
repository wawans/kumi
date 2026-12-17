import * as React from "react";
import {
  CurrencyDollarIcon,
  GlobeIcon,
  MagnifyingGlassIcon,
  XIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";

function SearchGroupDemo() {
  const [query, setQuery] = React.useState("");

  return (
    <div className="w-full max-w-sm">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          value={query}
          onValueChange={setQuery}
          placeholder="Search projects…"
          aria-label="Search projects"
          className="px-0"
        />
        <InputGroupAddon>
          {query ? (
            <Button
              variant="ghost"
              size="xs"
              shape="square"
              aria-label="Clear search"
              onClick={() => setQuery("")}
            >
              <XIcon aria-hidden />
            </Button>
          ) : (
            <Kbd>⌘K</Kbd>
          )}
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "input-group",
  usage: `import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

export function Example() {
  return (
    <InputGroup>
      <InputGroupAddon>
        <MagnifyingGlassIcon aria-hidden />
      </InputGroupAddon>
      <InputGroupInput placeholder="Search…" className="px-0" />
    </InputGroup>
  );
}`,
  hero: {
    description:
      "Wrap an input with leading or trailing icons, text prefixes, units, or inline buttons inside a single unified border ring.",
    code: `function SearchGroupDemo() {
  const [query, setQuery] = React.useState("");

  return (
    <InputGroup>
      <InputGroupAddon>
        <MagnifyingGlassIcon aria-hidden />
      </InputGroupAddon>
      <InputGroupInput
        value={query}
        onValueChange={setQuery}
        placeholder="Search projects…"
        aria-label="Search projects"
        className="px-0"
      />
      <InputGroupAddon>
        {query ? (
          <Button
            variant="ghost"
            size="xs"
            shape="square"
            aria-label="Clear search"
            onClick={() => setQuery("")}
          >
            <XIcon aria-hidden />
          </Button>
        ) : (
          <Kbd>⌘K</Kbd>
        )}
      </InputGroupAddon>
    </InputGroup>
  );
}`,
    render: () => <SearchGroupDemo />,
  },
  examples: [
    {
      id: "prefix-and-suffix",
      title: "Text Prefixes & Units",
      description:
        "Attach protocol prefixes, domain suffixes, or numeric units on either side of the input.",
      layout: "padded",
      code: `<div className="grid max-w-sm gap-3">
  <InputGroup>
    <InputGroupAddon className="border-r border-border">https://</InputGroupAddon>
    <InputGroupInput placeholder="app.example.com" />
  </InputGroup>
  <InputGroup>
    <InputGroupAddon>
      <CurrencyDollarIcon aria-hidden />
    </InputGroupAddon>
    <InputGroupInput type="number" defaultValue="49" className="px-0" />
    <InputGroupAddon>USD / mo</InputGroupAddon>
  </InputGroup>
</div>`,
      render: () => (
        <div className="grid w-full max-w-sm gap-3">
          <InputGroup>
            <InputGroupAddon className="border-r border-border">
              https://
            </InputGroupAddon>
            <InputGroupInput
              placeholder="app.example.com"
              aria-label="Website address"
            />
          </InputGroup>
          <InputGroup>
            <InputGroupAddon>
              <CurrencyDollarIcon aria-hidden />
            </InputGroupAddon>
            <InputGroupInput
              type="number"
              defaultValue="49"
              aria-label="Monthly budget"
              className="px-0"
            />
            <InputGroupAddon>USD / mo</InputGroupAddon>
          </InputGroup>
        </div>
      ),
    },
    {
      id: "sizes",
      title: "Sizes",
      description:
        "Pass size directly to InputGroupInput to scale the entire group height.",
      layout: "padded",
      code: `<div className="grid max-w-sm gap-3">
  <InputGroup>
    <InputGroupAddon><GlobeIcon aria-hidden /></InputGroupAddon>
    <InputGroupInput size="sm" placeholder="Small group" className="px-0" />
  </InputGroup>
  <InputGroup>
    <InputGroupAddon><GlobeIcon aria-hidden /></InputGroupAddon>
    <InputGroupInput size="base" placeholder="Base group" className="px-0" />
  </InputGroup>
  <InputGroup>
    <InputGroupAddon><GlobeIcon aria-hidden /></InputGroupAddon>
    <InputGroupInput size="lg" placeholder="Large group" className="px-0" />
  </InputGroup>
</div>`,
      render: () => (
        <div className="grid w-full max-w-sm gap-3">
          <InputGroup>
            <InputGroupAddon>
              <GlobeIcon aria-hidden />
            </InputGroupAddon>
            <InputGroupInput
              size="sm"
              placeholder="Small group"
              aria-label="Small group"
              className="px-0"
            />
          </InputGroup>
          <InputGroup>
            <InputGroupAddon>
              <GlobeIcon aria-hidden />
            </InputGroupAddon>
            <InputGroupInput
              size="base"
              placeholder="Base group"
              aria-label="Base group"
              className="px-0"
            />
          </InputGroup>
          <InputGroup>
            <InputGroupAddon>
              <GlobeIcon aria-hidden />
            </InputGroupAddon>
            <InputGroupInput
              size="lg"
              placeholder="Large group"
              aria-label="Large group"
              className="px-0"
            />
          </InputGroup>
        </div>
      ),
    },
    {
      id: "states-and-field",
      title: "Disabled & Invalid with Field",
      description:
        "InputGroup mirrors the disabled and aria-invalid states of its inner InputGroupInput onto the outer border ring.",
      layout: "padded",
      code: `<div className="grid max-w-sm gap-4">
  <Field label="Subdomain" error="Only lowercase letters and hyphens are allowed.">
    <InputGroup>
      <InputGroupInput defaultValue="Bad Domain!" />
      <InputGroupAddon>.example.app</InputGroupAddon>
    </InputGroup>
  </Field>
  <Field label="Locked host">
    <InputGroup>
      <InputGroupAddon>https://</InputGroupAddon>
      <InputGroupInput defaultValue="status.example.com" disabled className="px-0" />
    </InputGroup>
  </Field>
</div>`,
      render: () => (
        <div className="grid w-full max-w-sm gap-4">
          <Field
            label="Subdomain"
            error="Only lowercase letters and hyphens are allowed."
          >
            <InputGroup>
              <InputGroupInput defaultValue="Bad Domain!" />
              <InputGroupAddon>.example.app</InputGroupAddon>
            </InputGroup>
          </Field>
          <Field label="Locked host">
            <InputGroup>
              <InputGroupAddon>https://</InputGroupAddon>
              <InputGroupInput
                defaultValue="status.example.com"
                disabled
                className="px-0"
              />
            </InputGroup>
          </Field>
        </div>
      ),
    },
  ],
  exports: ["InputGroup", "InputGroupInput", "InputGroupAddon"],
  api: [
    {
      name: "InputGroup",
      description: "Shared ring container with role=\"group\" that reflects focus-within, invalid, and disabled states.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Additional CSS classes applied to the outer container.",
        },
      ],
    },
    {
      name: "InputGroupInput",
      description: "Borderless Input inside InputGroup; accepts all Input props.",
      props: [
        {
          name: "size",
          type: '"xs" | "sm" | "base" | "lg"',
          default: '"base"',
          description: "Controls the height and text size of the input.",
        },
        {
          name: "placeholder",
          type: "string",
          description: "Placeholder text shown when empty.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables the input and dims the entire InputGroup container.",
        },
        {
          name: "aria-invalid",
          type: 'boolean | "true" | "false"',
          description: "Triggers the destructive ring on the outer InputGroup wrapper.",
        },
      ],
    },
    {
      name: "InputGroupAddon",
      description: "Non-shrinking inline slot for leading or trailing icons, text, keyboard badges, or small buttons.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Additional CSS classes for borders, padding, or typography.",
        },
      ],
    },
  ],
  notes: [
    "InputGroup uses CSS :focus-within, has-aria-invalid, and has-[input:disabled] so the outer ring behaves identically to a standalone Input.",
    "Because InputGroupInput wraps Input (built on Base UI Input), placing InputGroup inside Field still connects label, description, and error state automatically.",
    "Add className=\"px-0\" on InputGroupInput when paired with a leading icon addon so the icon and text sit cleanly together.",
  ],
};

export default doc;

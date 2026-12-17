import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSeparator,
  ComboboxValue,
} from "@/components/ui/combobox";
import { Field } from "@/components/ui/field";

const FRAMEWORKS = [
  "Next.js",
  "Remix",
  "React Router",
  "Astro",
  "SvelteKit",
  "Nuxt",
  "Hono",
  "SolidStart",
  "TanStack Start",
  "Vite",
  "Eleventy",
  "Fastify",
];

const TIMEZONE_GROUPS = [
  {
    value: "Americas",
    items: [
      "America/New_York (EST)",
      "America/Chicago (CST)",
      "America/Los_Angeles (PST)",
      "America/Sao_Paulo (BRT)",
    ],
  },
  {
    value: "Europe",
    items: [
      "Europe/London (GMT)",
      "Europe/Berlin (CET)",
      "Europe/Stockholm (CET)",
    ],
  },
  {
    value: "Asia-Pacific",
    items: [
      "Asia/Tokyo (JST)",
      "Asia/Singapore (SGT)",
      "Australia/Sydney (AEST)",
    ],
  },
];

const TEAM_SKILLS = [
  "TypeScript",
  "React",
  "CSS",
  "Accessibility",
  "Design Systems",
  "Testing",
  "Node.js",
  "SQL",
];

function SingleComboboxDemo() {
  const [framework, setFramework] = React.useState<string | null>("Vite");

  return (
    <div className="w-full max-w-xs">
      <Field
        label="Framework preset"
        description={
          framework
            ? `Selected: ${framework}`
            : "Type to filter or use arrow keys to choose."
        }
      >
        <Combobox
          items={FRAMEWORKS}
          value={framework}
          onValueChange={(next) => setFramework(next ? String(next) : null)}
        >
          <ComboboxInput placeholder="Search frameworks…" showClear />
          <ComboboxContent>
            <ComboboxEmpty>No matching frameworks.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>
    </div>
  );
}

function GroupedComboboxDemo() {
  const [zone, setZone] = React.useState<string | null>(null);

  return (
    <div className="w-full max-w-sm">
      <Field label="Server timezone" description="Options are organized by region.">
        <Combobox
          items={TIMEZONE_GROUPS}
          value={zone}
          onValueChange={(next) => setZone(next ? String(next) : null)}
        >
          <ComboboxInput placeholder="Filter timezones…" showClear />
          <ComboboxContent>
            <ComboboxEmpty>No matching timezone.</ComboboxEmpty>
            <ComboboxList>
              {(group: (typeof TIMEZONE_GROUPS)[number], idx: number) => (
                <ComboboxGroup key={group.value} items={group.items}>
                  {idx > 0 && <ComboboxSeparator />}
                  <ComboboxGroupLabel>{group.value}</ComboboxGroupLabel>
                  <ComboboxCollection>
                    {(item: string) => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxCollection>
                </ComboboxGroup>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>
    </div>
  );
}

function MultiSelectComboboxDemo() {
  const [skills, setSkills] = React.useState<string[]>([
    "TypeScript",
    "Accessibility",
  ]);
  const chipsRef = React.useRef<HTMLDivElement | null>(null);

  return (
    <div className="w-full max-w-md">
      <Field
        label="Reviewer skills"
        description="Select multiple matching topics; click a chip's X button or press Backspace to remove."
      >
        <Combobox
          multiple
          items={TEAM_SKILLS}
          value={skills}
          onValueChange={(next) => setSkills(next as string[])}
        >
          <ComboboxChips ref={chipsRef}>
            <ComboboxValue>
              {(selected: string[]) => (
                <>
                  {selected.map((skill) => (
                    <ComboboxChip key={skill} removeLabel={`Remove ${skill}`}>
                      {skill}
                    </ComboboxChip>
                  ))}
                  <ComboboxInput
                    placeholder={selected.length === 0 ? "Add skills…" : ""}
                    showTrigger={false}
                    className="h-6 min-w-24 flex-1 bg-transparent px-1 ring-0 focus-within:ring-0"
                  />
                </>
              )}
            </ComboboxValue>
          </ComboboxChips>
          <ComboboxContent>
            <ComboboxEmpty>No matching skills.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "combobox",
  usage: `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";

const items = ["Next.js", "Astro", "Vite", "Hono"];

export function Example() {
  return (
    <Combobox items={items}>
      <ComboboxInput placeholder="Search frameworks…" showClear />
      <ComboboxContent>
        <ComboboxEmpty>No results.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}`,
  hero: {
    description:
      "Searchable selection input built on Base UI Combobox with filtering, clear action, grouped options, and multi-select chips.",
    code: `function SingleComboboxDemo() {
  const [framework, setFramework] = React.useState<string | null>("Vite");

  return (
    <Field
      label="Framework preset"
      description={framework ? \`Selected: \${framework}\` : "Type to filter."}
    >
      <Combobox
        items={FRAMEWORKS}
        value={framework}
        onValueChange={(next) => setFramework(next ? String(next) : null)}
      >
        <ComboboxInput placeholder="Search frameworks…" showClear />
        <ComboboxContent>
          <ComboboxEmpty>No matching frameworks.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}`,
    render: () => <SingleComboboxDemo />,
  },
  examples: [
    {
      id: "grouped",
      title: "Grouped Options",
      description:
        "Pass grouped items and compose ComboboxGroup, ComboboxGroupLabel, ComboboxSeparator, and ComboboxCollection.",
      code: `<Combobox items={TIMEZONE_GROUPS}>
  <ComboboxInput placeholder="Filter timezones…" showClear />
  <ComboboxContent>
    <ComboboxEmpty>No matching timezone.</ComboboxEmpty>
    <ComboboxList>
      {(group, idx) => (
        <ComboboxGroup key={group.value} items={group.items}>
          {idx > 0 && <ComboboxSeparator />}
          <ComboboxGroupLabel>{group.value}</ComboboxGroupLabel>
          <ComboboxCollection>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxCollection>
        </ComboboxGroup>
      )}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`,
      render: () => <GroupedComboboxDemo />,
    },
    {
      id: "multi-select",
      title: "Multi-Select Chips",
      description:
        "Enable multiple on Combobox and render selected items inside ComboboxChips with removable ComboboxChip badges.",
      code: `function MultiSelectComboboxDemo() {
  const [skills, setSkills] = React.useState<string[]>(["TypeScript", "Accessibility"]);

  return (
    <Combobox multiple items={TEAM_SKILLS} value={skills} onValueChange={setSkills}>
      <ComboboxChips>
        <ComboboxValue>
          {(selected: string[]) => (
            <>
              {selected.map((skill) => (
                <ComboboxChip key={skill} removeLabel={\`Remove \${skill}\`}>
                  {skill}
                </ComboboxChip>
              ))}
              <ComboboxInput
                placeholder={selected.length === 0 ? "Add skills…" : ""}
                showTrigger={false}
                className="h-6 min-w-24 flex-1 bg-transparent px-1 ring-0 focus-within:ring-0"
              />
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent>
        <ComboboxEmpty>No matching skills.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}`,
      render: () => <MultiSelectComboboxDemo />,
    },
    {
      id: "disabled",
      title: "Disabled State",
      description:
        "Disabling Combobox dims the input group and prevents opening the option list.",
      code: `<Field label="Locked template">
  <Combobox items={FRAMEWORKS} defaultValue="Next.js" disabled>
    <ComboboxInput placeholder="Search frameworks…" />
    <ComboboxContent>
      <ComboboxList>
        {(item: string) => (
          <ComboboxItem key={item} value={item}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    </ComboboxContent>
  </Combobox>
</Field>`,
      render: () => (
        <div className="w-full max-w-xs">
          <Field label="Locked template">
            <Combobox items={FRAMEWORKS} defaultValue="Next.js" disabled>
              <ComboboxInput placeholder="Search frameworks…" />
              <ComboboxContent>
                <ComboboxList>
                  {(item: string) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>
        </div>
      ),
    },
  ],
  exports: [
    "Combobox",
    "ComboboxInput",
    "ComboboxContent",
    "ComboboxList",
    "ComboboxEmpty",
    "ComboboxItem",
    "ComboboxGroup",
    "ComboboxGroupLabel",
    "ComboboxSeparator",
    "ComboboxChips",
    "ComboboxChip",
    "ComboboxValue",
    "ComboboxCollection",
    "useComboboxFilter",
  ],
  api: [
    {
      name: "Combobox",
      description: "Re-export of @base-ui/react/combobox Root.",
      props: [
        {
          name: "items",
          type: "readonly Item[] | readonly Group[]",
          description: "Flat or grouped option list filtered automatically as the user types.",
        },
        {
          name: "value",
          type: "Value | Value[] | null",
          description: "Controlled selected value (or array when multiple is true).",
        },
        {
          name: "defaultValue",
          type: "Value | Value[] | null",
          description: "Initial selected value when uncontrolled.",
        },
        {
          name: "onValueChange",
          type: "(value: Value | Value[] | null, eventDetails) => void",
          description: "Callback fired when an option is selected or cleared.",
        },
        {
          name: "multiple",
          type: "boolean",
          default: "false",
          description: "Enables multi-select mode with ComboboxChips.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables text entry and popup opening.",
        },
      ],
    },
    {
      name: "ComboboxInput",
      description: "Input wrapper with optional inline clear and chevron toggle buttons.",
      props: [
        {
          name: "showClear",
          type: "boolean",
          default: "false",
          description: "Shows a clear button whenever a value is selected.",
        },
        {
          name: "showTrigger",
          type: "boolean",
          default: "true",
          description: "Shows the trailing caret trigger button.",
        },
        {
          name: "inputClassName",
          type: "string",
          description: "Extra classes forwarded directly to the inner text input.",
        },
        {
          name: "placeholder",
          type: "string",
          description: "Placeholder hint shown when empty.",
        },
      ],
    },
    {
      name: "ComboboxContent & ComboboxChip",
      description: "Popup positioning options and removable chip configuration.",
      props: [
        {
          name: "side",
          type: '"top" | "bottom" | "left" | "right"',
          default: '"bottom"',
          description: "Preferred side for ComboboxContent.",
        },
        {
          name: "align",
          type: '"start" | "center" | "end"',
          default: '"start"',
          description: "Alignment of ComboboxContent relative to the input.",
        },
        {
          name: "sideOffset",
          type: "number",
          default: "4",
          description: "Offset in pixels between the input and popup.",
        },
        {
          name: "removeLabel",
          type: "string",
          default: '"Remove"',
          description: "Accessible aria-label on ComboboxChip's remove button.",
        },
      ],
    },
  ],
  notes: [
    "Combobox constrains the selected value to items from the list; if users should be allowed to keep arbitrary free-form text, use Autocomplete instead.",
    "Use Arrow Up/Down to highlight options, Enter to select, Escape to dismiss, and Backspace inside ComboboxChips to remove the last chip.",
    "useComboboxFilter is exported directly from Base UI for custom client-side matching logic.",
  ],
};

export default doc;

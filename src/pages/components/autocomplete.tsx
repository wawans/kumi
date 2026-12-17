import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompleteSeparator,
} from "@/components/ui/autocomplete";
import { Field } from "@/components/ui/field";

const ROUTE_SUGGESTIONS = [
  "api.example.com/v1/*",
  "api.example.com/v2/*",
  "auth.example.com/*",
  "cdn.example.com/assets/*",
  "hooks.example.com/billing",
];

const REGION_GROUPS = [
  {
    value: "Americas",
    items: [
      "us-east-iad (Ashburn)",
      "us-west-sjc (San Jose)",
      "ca-central-yyz (Toronto)",
      "sa-east-gru (São Paulo)",
    ],
  },
  {
    value: "Europe",
    items: [
      "eu-west-lhr (London)",
      "eu-central-fra (Frankfurt)",
      "eu-north-arn (Stockholm)",
    ],
  },
  {
    value: "Asia-Pacific",
    items: [
      "ap-northeast-nrt (Tokyo)",
      "ap-southeast-sin (Singapore)",
      "ap-south-syd (Sydney)",
    ],
  },
];

function FreeFormAutocompleteDemo() {
  const [route, setRoute] = React.useState("api.example.com/v1/*");

  return (
    <div className="w-full max-w-sm">
      <Field
        label="Route pattern (free-form)"
        description="Type any custom route or pick a suggested pattern."
      >
        <Autocomplete
          items={ROUTE_SUGGESTIONS}
          value={route}
          onValueChange={setRoute}
        >
          <AutocompleteInput
            placeholder="e.g. api.example.com/*"
            showClear
            showTrigger
          />
          <AutocompleteContent>
            <AutocompleteEmpty>
              Keep custom route &ldquo;{route}&rdquo;
            </AutocompleteEmpty>
            <AutocompleteList>
              {(item: string) => (
                <AutocompleteItem key={item} value={item}>
                  <span className="font-mono text-xs">{item}</span>
                </AutocompleteItem>
              )}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
      </Field>
    </div>
  );
}

function GroupedAutocompleteDemo() {
  const [region, setRegion] = React.useState("");

  return (
    <div className="w-full max-w-sm">
      <Field
        label="Preferred region"
        description={
          region
            ? `Value: ${region}`
            : "Search across grouped region suggestions."
        }
      >
        <Autocomplete
          items={REGION_GROUPS}
          value={region}
          onValueChange={setRegion}
        >
          <AutocompleteInput placeholder="Search regions…" showClear />
          <AutocompleteContent>
            <AutocompleteEmpty>No matching regions.</AutocompleteEmpty>
            <AutocompleteList>
              {(group: (typeof REGION_GROUPS)[number], idx: number) => (
                <AutocompleteGroup key={group.value} items={group.items}>
                  {idx > 0 && <AutocompleteSeparator />}
                  <AutocompleteGroupLabel>{group.value}</AutocompleteGroupLabel>
                  <AutocompleteCollection>
                    {(item: string) => (
                      <AutocompleteItem key={item} value={item}>
                        {item}
                      </AutocompleteItem>
                    )}
                  </AutocompleteCollection>
                </AutocompleteGroup>
              )}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
      </Field>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "autocomplete",
  usage: `import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/components/ui/autocomplete";

const suggestions = ["api.example.com/v1/*", "auth.example.com/*"];

export function Example() {
  return (
    <Autocomplete items={suggestions}>
      <AutocompleteInput placeholder="Type or pick a route…" showClear />
      <AutocompleteContent>
        <AutocompleteEmpty>No suggestions.</AutocompleteEmpty>
        <AutocompleteList>
          {(item: string) => (
            <AutocompleteItem key={item} value={item}>
              {item}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  );
}`,
  hero: {
    description:
      "Free-form text input paired with a filtered suggestion popup built on Base UI Autocomplete.",
    code: `function FreeFormAutocompleteDemo() {
  const [route, setRoute] = React.useState("api.example.com/v1/*");

  return (
    <Field
      label="Route pattern (free-form)"
      description="Type any custom route or pick a suggested pattern."
    >
      <Autocomplete
        items={ROUTE_SUGGESTIONS}
        value={route}
        onValueChange={setRoute}
      >
        <AutocompleteInput
          placeholder="e.g. api.example.com/*"
          showClear
          showTrigger
        />
        <AutocompleteContent>
          <AutocompleteEmpty>
            Keep custom route "{route}"
          </AutocompleteEmpty>
          <AutocompleteList>
            {(item: string) => (
              <AutocompleteItem key={item} value={item}>
                <span className="font-mono text-xs">{item}</span>
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
    </Field>
  );
}`,
    render: () => <FreeFormAutocompleteDemo />,
  },
  examples: [
    {
      id: "grouped",
      title: "Grouped Suggestions",
      description:
        "Group related suggestions with AutocompleteGroup, AutocompleteGroupLabel, AutocompleteSeparator, and AutocompleteCollection.",
      code: `<Autocomplete items={REGION_GROUPS} value={region} onValueChange={setRegion}>
  <AutocompleteInput placeholder="Search regions…" showClear />
  <AutocompleteContent>
    <AutocompleteEmpty>No matching regions.</AutocompleteEmpty>
    <AutocompleteList>
      {(group, idx) => (
        <AutocompleteGroup key={group.value} items={group.items}>
          {idx > 0 && <AutocompleteSeparator />}
          <AutocompleteGroupLabel>{group.value}</AutocompleteGroupLabel>
          <AutocompleteCollection>
            {(item: string) => (
              <AutocompleteItem key={item} value={item}>
                {item}
              </AutocompleteItem>
            )}
          </AutocompleteCollection>
        </AutocompleteGroup>
      )}
    </AutocompleteList>
  </AutocompleteContent>
</Autocomplete>`,
      render: () => <GroupedAutocompleteDemo />,
    },
    {
      id: "sizes",
      title: "Input Sizes",
      description:
        "AutocompleteInput supports xs, sm, base, and lg sizes aligned with Button and Input.",
      layout: "padded",
      code: `<div className="grid max-w-sm gap-3">
  <Autocomplete items={ROUTE_SUGGESTIONS}>
    <AutocompleteInput size="xs" placeholder="Extra small (xs)" />
    <AutocompleteContent>
      <AutocompleteList>
        {(item: string) => (
          <AutocompleteItem key={item} value={item}>{item}</AutocompleteItem>
        )}
      </AutocompleteList>
    </AutocompleteContent>
  </Autocomplete>
  <Autocomplete items={ROUTE_SUGGESTIONS}>
    <AutocompleteInput size="sm" placeholder="Small (sm)" />
    <AutocompleteContent>
      <AutocompleteList>
        {(item: string) => (
          <AutocompleteItem key={item} value={item}>{item}</AutocompleteItem>
        )}
      </AutocompleteList>
    </AutocompleteContent>
  </Autocomplete>
  <Autocomplete items={ROUTE_SUGGESTIONS}>
    <AutocompleteInput size="lg" placeholder="Large (lg)" />
    <AutocompleteContent>
      <AutocompleteList>
        {(item: string) => (
          <AutocompleteItem key={item} value={item}>{item}</AutocompleteItem>
        )}
      </AutocompleteList>
    </AutocompleteContent>
  </Autocomplete>
</div>`,
      render: () => (
        <div className="grid w-full max-w-sm gap-3">
          {(["xs", "sm", "base", "lg"] as const).map((sz) => (
            <Autocomplete key={sz} items={ROUTE_SUGGESTIONS}>
              <AutocompleteInput
                size={sz}
                placeholder={`Size: ${sz}`}
                aria-label={`Autocomplete ${sz}`}
              />
              <AutocompleteContent>
                <AutocompleteList>
                  {(item: string) => (
                    <AutocompleteItem key={item} value={item}>
                      {item}
                    </AutocompleteItem>
                  )}
                </AutocompleteList>
              </AutocompleteContent>
            </Autocomplete>
          ))}
        </div>
      ),
    },
    {
      id: "disabled",
      title: "Disabled & Invalid States",
      description:
        "Pair Autocomplete with Field for validation rings or disable the input directly.",
      layout: "padded",
      code: `<div className="grid max-w-sm gap-4">
  <Field label="Target URL" error="Enter a valid domain pattern.">
    <Autocomplete items={ROUTE_SUGGESTIONS} defaultValue="invalid pattern">
      <AutocompleteInput showClear />
      <AutocompleteContent>
        <AutocompleteList>
          {(item: string) => (
            <AutocompleteItem key={item} value={item}>{item}</AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  </Field>
  <Field label="Locked route">
    <Autocomplete items={ROUTE_SUGGESTIONS} defaultValue="api.example.com/v1/*" disabled>
      <AutocompleteInput />
      <AutocompleteContent>
        <AutocompleteList>
          {(item: string) => (
            <AutocompleteItem key={item} value={item}>{item}</AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  </Field>
</div>`,
      render: () => (
        <div className="grid w-full max-w-sm gap-4">
          <Field label="Target URL" error="Enter a valid domain pattern.">
            <Autocomplete
              items={ROUTE_SUGGESTIONS}
              defaultValue="invalid pattern"
            >
              <AutocompleteInput showClear />
              <AutocompleteContent>
                <AutocompleteList>
                  {(item: string) => (
                    <AutocompleteItem key={item} value={item}>
                      {item}
                    </AutocompleteItem>
                  )}
                </AutocompleteList>
              </AutocompleteContent>
            </Autocomplete>
          </Field>
          <Field label="Locked route">
            <Autocomplete
              items={ROUTE_SUGGESTIONS}
              defaultValue="api.example.com/v1/*"
              disabled
            >
              <AutocompleteInput />
              <AutocompleteContent>
                <AutocompleteList>
                  {(item: string) => (
                    <AutocompleteItem key={item} value={item}>
                      {item}
                    </AutocompleteItem>
                  )}
                </AutocompleteList>
              </AutocompleteContent>
            </Autocomplete>
          </Field>
        </div>
      ),
    },
  ],
  exports: [
    "Autocomplete",
    "AutocompleteInput",
    "AutocompleteContent",
    "AutocompleteList",
    "AutocompleteItem",
    "AutocompleteEmpty",
    "AutocompleteGroup",
    "AutocompleteGroupLabel",
    "AutocompleteSeparator",
    "AutocompleteValue",
    "AutocompleteCollection",
    "useAutocompleteFilter",
    "autocompleteInputVariants",
  ],
  api: [
    {
      name: "Autocomplete",
      description: "Re-export of @base-ui/react/autocomplete Root.",
      props: [
        {
          name: "items",
          type: "readonly Item[] | readonly Group[]",
          description: "Flat or grouped suggestion list filtered against the typed string.",
        },
        {
          name: "value",
          type: "string",
          description: "Controlled text value (free-form string, not limited to items).",
        },
        {
          name: "defaultValue",
          type: "string",
          description: "Initial text value when uncontrolled.",
        },
        {
          name: "onValueChange",
          type: "(value: string, eventDetails) => void",
          description: "Callback fired as the user types or picks a suggestion.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables editing and prevents opening suggestions.",
        },
      ],
    },
    {
      name: "AutocompleteInput",
      description: "Sized input group with optional clear and dropdown trigger buttons.",
      props: [
        {
          name: "size",
          type: '"xs" | "sm" | "base" | "lg"',
          default: '"base"',
          description: "Controls input height, padding, and text size.",
        },
        {
          name: "showClear",
          type: "boolean",
          default: "false",
          description: "Displays a clear button when text is present.",
        },
        {
          name: "showTrigger",
          type: "boolean",
          default: "false",
          description: "Displays a caret button to open suggestions manually.",
        },
        {
          name: "inputClassName",
          type: "string",
          description: "Additional CSS classes forwarded to the inner input element.",
        },
      ],
    },
    {
      name: "AutocompleteContent",
      description: "Portaled suggestion popup anchored to the width of AutocompleteInput.",
      props: [
        {
          name: "side",
          type: '"top" | "bottom" | "left" | "right"',
          default: '"bottom"',
          description: "Preferred side for opening the suggestion popup.",
        },
        {
          name: "align",
          type: '"start" | "center" | "end"',
          default: '"start"',
          description: "Alignment relative to AutocompleteInput.",
        },
        {
          name: "sideOffset",
          type: "number",
          default: "4",
          description: "Pixel gap between the input and the popup.",
        },
      ],
    },
  ],
  notes: [
    "Unlike Combobox, Autocomplete allows any typed value even if it does not match a suggestion in the list.",
    "Both showClear and showTrigger default to false on AutocompleteInput so it behaves like a clean search or text field until you opt in.",
    "Use Arrow Up/Down to browse suggestions, Enter to fill the highlighted suggestion, and Escape to close the popup without clearing your typed text.",
  ],
};

export default doc;

import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

function ControlledAccordionDemo() {
  const [openItems, setOpenItems] = React.useState<string[]>(["billing"]);

  return (
    <div className="grid w-full max-w-lg gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          Open:{" "}
          <span className="font-mono text-foreground">
            {openItems.length > 0 ? openItems.join(", ") : "none"}
          </span>
        </span>
        <div className="flex items-center gap-1.5">
          <Button
            variant="secondary"
            size="xs"
            onClick={() => setOpenItems(["billing", "security", "limits"])}
          >
            Expand all
          </Button>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => setOpenItems([])}
          >
            Collapse all
          </Button>
        </div>
      </div>

      <Accordion
        multiple
        value={openItems}
        onValueChange={(next) => setOpenItems(next as string[])}
        className="rounded-lg bg-card px-4 ring-1 ring-border"
      >
        <AccordionItem value="billing">
          <AccordionTrigger>How is usage billed each month?</AccordionTrigger>
          <AccordionContent>
            Active seats and metered usage are tallied daily and invoiced at the end
            of each billing cycle with itemized breakdowns per project.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="security">
          <AccordionTrigger>Are secrets encrypted at rest?</AccordionTrigger>
          <AccordionContent>
            Yes. Environment variables and API keys are encrypted with AES-256-GCM
            and injected only at runtime inside isolated containers.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="limits" className="border-b-0">
          <AccordionTrigger>Can I raise workspace rate limits?</AccordionTrigger>
          <AccordionContent>
            Workspace administrators can request higher concurrency and burst quotas
            directly from the billing settings page.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "accordion",
  usage: `import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export function Example() {
  return (
    <Accordion defaultValue={["item-1"]}>
      <AccordionItem value="item-1">
        <AccordionTrigger>What is Kumi UI?</AccordionTrigger>
        <AccordionContent>
          A compact React component library built on Base UI and Tailwind CSS.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`,
  hero: {
    description:
      "Vertically stacked disclosure sections built on Base UI Accordion, supporting single or multi-item expansion with smooth panel transitions.",
    layout: "default",
    code: `<Accordion
  defaultValue={["architecture"]}
  className="w-full max-w-lg rounded-lg bg-card px-4 ring-1 ring-border"
>
  <AccordionItem value="architecture">
    <AccordionTrigger>How are Kumi components structured?</AccordionTrigger>
    <AccordionContent>
      Interactive primitives wrap Base UI for accessibility and keyboard behavior,
      styled with semantic Tailwind design tokens and Phosphor icons.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="theming">
    <AccordionTrigger>Do components adapt to light and dark themes?</AccordionTrigger>
    <AccordionContent>
      Yes. Every surface, border, and text role reads from CSS custom properties,
      so light and dark themes update automatically without utility overrides.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="composition" className="border-b-0">
    <AccordionTrigger>How do I swap the rendered HTML element?</AccordionTrigger>
    <AccordionContent>
      Use Base UI&apos;s render prop on interactive primitives to compose custom links,
      router elements, or semantic tags while keeping focus and ARIA attributes intact.
    </AccordionContent>
  </AccordionItem>
</Accordion>`,
    render: () => (
      <Accordion
        defaultValue={["architecture"]}
        className="w-full max-w-lg rounded-lg bg-card px-4 ring-1 ring-border"
      >
        <AccordionItem value="architecture">
          <AccordionTrigger>How are Kumi components structured?</AccordionTrigger>
          <AccordionContent>
            Interactive primitives wrap Base UI for accessibility and keyboard behavior,
            styled with semantic Tailwind design tokens and Phosphor icons.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="theming">
          <AccordionTrigger>Do components adapt to light and dark themes?</AccordionTrigger>
          <AccordionContent>
            Yes. Every surface, border, and text role reads from CSS custom properties,
            so light and dark themes update automatically without utility overrides.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="composition" className="border-b-0">
          <AccordionTrigger>How do I swap the rendered HTML element?</AccordionTrigger>
          <AccordionContent>
            Use Base UI&apos;s render prop on interactive primitives to compose custom links,
            router elements, or semantic tags while keeping focus and ARIA attributes intact.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },
  examples: [
    {
      id: "multiple-controlled",
      title: "Multiple & Controlled",
      description:
        "Enable multiple to allow several items to stay open at once, and drive value / onValueChange for Expand All and Collapse All controls.",
      layout: "default",
      code: `const [openItems, setOpenItems] = React.useState<string[]>(["billing"]);

<Accordion
  multiple
  value={openItems}
  onValueChange={(next) => setOpenItems(next as string[])}
  className="rounded-lg bg-card px-4 ring-1 ring-border"
>
  <AccordionItem value="billing">
    <AccordionTrigger>How is usage billed each month?</AccordionTrigger>
    <AccordionContent>
      Active seats and metered usage are tallied daily and invoiced monthly.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="security">
    <AccordionTrigger>Are secrets encrypted at rest?</AccordionTrigger>
    <AccordionContent>
      Yes. Secrets use AES-256-GCM encryption and are injected only at runtime.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="limits" className="border-b-0">
    <AccordionTrigger>Can I raise workspace rate limits?</AccordionTrigger>
    <AccordionContent>
      Workspace administrators can request higher quotas from billing settings.
    </AccordionContent>
  </AccordionItem>
</Accordion>`,
      render: () => <ControlledAccordionDemo />,
    },
    {
      id: "disabled-item",
      title: "Disabled Item",
      description:
        "Disable an individual AccordionItem while keeping sibling sections interactive.",
      layout: "default",
      code: `<Accordion
  defaultValue={["general"]}
  className="w-full max-w-lg rounded-lg bg-card px-4 ring-1 ring-border"
>
  <AccordionItem value="general">
    <AccordionTrigger>General Notifications</AccordionTrigger>
    <AccordionContent>
      Receive weekly digest emails and release announcements.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="audit" disabled>
    <AccordionTrigger>Compliance Exports (Admin only)</AccordionTrigger>
    <AccordionContent>
      Requires workspace owner permissions to configure automated exports.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="webhooks" className="border-b-0">
    <AccordionTrigger>Webhook Retries</AccordionTrigger>
    <AccordionContent>
      Failed deliveries are retried with exponential backoff up to 5 times.
    </AccordionContent>
  </AccordionItem>
</Accordion>`,
      render: () => (
        <Accordion
          defaultValue={["general"]}
          className="w-full max-w-lg rounded-lg bg-card px-4 ring-1 ring-border"
        >
          <AccordionItem value="general">
            <AccordionTrigger>General Notifications</AccordionTrigger>
            <AccordionContent>
              Receive weekly digest emails and release announcements.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="audit" disabled>
            <AccordionTrigger>Compliance Exports (Admin only)</AccordionTrigger>
            <AccordionContent>
              Requires workspace owner permissions to configure automated exports.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="webhooks" className="border-b-0">
            <AccordionTrigger>Webhook Retries</AccordionTrigger>
            <AccordionContent>
              Failed deliveries are retried with exponential backoff up to 5 times.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      ),
    },
  ],
  exports: ["Accordion", "AccordionItem", "AccordionTrigger", "AccordionContent"],
  api: [
    {
      name: "Accordion",
      description: "Wraps @base-ui/react/accordion Root.",
      props: [
        {
          name: "defaultValue",
          type: "any[]",
          description: "Array of item values initially expanded in uncontrolled mode.",
        },
        {
          name: "value",
          type: "any[]",
          description: "Controlled array of currently expanded item values.",
        },
        {
          name: "onValueChange",
          type: "(value: any[], eventDetails: ChangeEventDetails) => void",
          description: "Fired when any accordion item is expanded or collapsed.",
        },
        {
          name: "multiple",
          type: "boolean",
          default: "false",
          description: "Allows multiple accordion items to remain open simultaneously.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables all items inside the accordion.",
        },
        {
          name: "keepMounted",
          type: "boolean",
          default: "false",
          description: "Keeps closed panels in the DOM instead of unmounting them.",
        },
        {
          name: "hiddenUntilFound",
          type: "boolean",
          default: "false",
          description: "Lets browser in-page search automatically expand matching collapsed panels.",
        },
      ],
    },
    {
      name: "AccordionItem",
      description: "Wraps @base-ui/react/accordion Item with a bottom border divider.",
      props: [
        {
          name: "value",
          type: "any",
          description: "Unique identifier matching entries in Accordion's value array.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Prevents expanding or collapsing this specific item.",
        },
      ],
    },
    {
      name: "AccordionTrigger",
      description:
        "Renders Base UI Accordion.Header + Accordion.Trigger with a rotating CaretDownIcon.",
      props: [
        {
          name: "render",
          type: "React.ReactElement | ((props, state) => React.ReactElement)",
          description: "Base UI render prop to customize the trigger element.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the trigger button.",
        },
      ],
    },
    {
      name: "AccordionContent",
      description: "Animated panel wrapping Base UI Accordion.Panel with bottom padding.",
      props: [
        {
          name: "keepMounted",
          type: "boolean",
          description: "Overrides Accordion's keepMounted setting for this panel.",
        },
        {
          name: "hiddenUntilFound",
          type: "boolean",
          description: "Overrides Accordion's hiddenUntilFound setting for this panel.",
        },
      ],
    },
  ],
  notes: [
    "AccordionTrigger wraps the button inside Base UI's `Accordion.Header`, giving screen readers proper heading semantics for each disclosure section.",
    "Always pass an array to `defaultValue` and `value` (for example `defaultValue={[\"item-1\"]}`), even when `multiple` is `false`.",
    "Keyboard users can move between triggers with `Tab` / `Shift+Tab` and toggle panels with `Enter` or `Space`.",
    "Add `className=\"border-b-0\"` on the final AccordionItem when rendering inside a bordered card container.",
  ],
};

export default doc;

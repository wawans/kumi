import * as React from "react";
import { TerminalIcon } from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

function ControlledCollapsibleDemo() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="grid w-full max-w-md gap-3 rounded-lg bg-card p-4 ring-1 ring-border">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <TerminalIcon className="size-4 text-muted-foreground" aria-hidden />
          <span className="text-sm font-medium text-foreground">Build Output</span>
          <Badge variant={open ? "info" : "neutral"}>
            {open ? "Expanded" : "Collapsed"}
          </Badge>
        </div>
        <Button
          variant="secondary"
          size="xs"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? "Hide" : "Show"}
        </Button>
      </div>

      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger className="text-xs text-muted-foreground">
          {open ? "Collapse step details" : "Inspect 3 build steps"}
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="mt-2.5 grid gap-1.5 rounded-md bg-elevated p-3 font-mono text-xs text-muted-foreground ring-1 ring-border">
            <div>[01] Compiled 48 modules in 1.1s</div>
            <div>[02] Generated static asset manifest</div>
            <div>[03] Verified type signatures (0 errors)</div>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "collapsible",
  usage: `import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";

export function Example() {
  return (
    <Collapsible>
      <CollapsibleTrigger>Advanced options</CollapsibleTrigger>
      <CollapsibleContent>
        <p className="pt-2 text-xs text-muted-foreground">
          Hidden settings revealed when expanded.
        </p>
      </CollapsibleContent>
    </Collapsible>
  );
}`,
  hero: {
    description:
      "Single disclosure panel built on Base UI Collapsible with smooth height animation and an auto-rotating caret icon.",
    layout: "default",
    code: `<div className="w-full max-w-md rounded-lg bg-card p-4 ring-1 ring-border">
  <Collapsible defaultOpen>
    <CollapsibleTrigger className="w-full justify-between">
      <span>Environment Overrides (3)</span>
    </CollapsibleTrigger>
    <CollapsibleContent>
      <div className="mt-3 grid gap-2">
        <div className="flex items-center justify-between rounded-md bg-elevated px-3 py-2 text-xs ring-1 ring-border">
          <span className="font-mono text-foreground">NODE_ENV</span>
          <span className="text-muted-foreground">production</span>
        </div>
        <div className="flex items-center justify-between rounded-md bg-elevated px-3 py-2 text-xs ring-1 ring-border">
          <span className="font-mono text-foreground">RETRY_LIMIT</span>
          <span className="text-muted-foreground">3</span>
        </div>
        <div className="flex items-center justify-between rounded-md bg-elevated px-3 py-2 text-xs ring-1 ring-border">
          <span className="font-mono text-foreground">TRACE_SAMPLE_RATE</span>
          <span className="text-muted-foreground">0.25</span>
        </div>
      </div>
    </CollapsibleContent>
  </Collapsible>
</div>`,
    render: () => (
      <div className="w-full max-w-md rounded-lg bg-card p-4 ring-1 ring-border">
        <Collapsible defaultOpen>
          <CollapsibleTrigger className="w-full justify-between">
            <span>Environment Overrides (3)</span>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="mt-3 grid gap-2">
              <div className="flex items-center justify-between rounded-md bg-elevated px-3 py-2 text-xs ring-1 ring-border">
                <span className="font-mono text-foreground">NODE_ENV</span>
                <span className="text-muted-foreground">production</span>
              </div>
              <div className="flex items-center justify-between rounded-md bg-elevated px-3 py-2 text-xs ring-1 ring-border">
                <span className="font-mono text-foreground">RETRY_LIMIT</span>
                <span className="text-muted-foreground">3</span>
              </div>
              <div className="flex items-center justify-between rounded-md bg-elevated px-3 py-2 text-xs ring-1 ring-border">
                <span className="font-mono text-foreground">TRACE_SAMPLE_RATE</span>
                <span className="text-muted-foreground">0.25</span>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    ),
  },
  examples: [
    {
      id: "controlled",
      title: "Controlled State",
      description:
        "Manage visibility externally with open and onOpenChange so external buttons or keyboard shortcuts can toggle the same panel.",
      layout: "default",
      code: `const [open, setOpen] = React.useState(false);

<div className="grid w-full max-w-md gap-3 rounded-lg bg-card p-4 ring-1 ring-border">
  <div className="flex items-center justify-between gap-2">
    <span className="text-sm font-medium">Build Output</span>
    <Button variant="secondary" size="xs" onClick={() => setOpen((prev) => !prev)}>
      {open ? "Hide" : "Show"}
    </Button>
  </div>
  <Collapsible open={open} onOpenChange={setOpen}>
    <CollapsibleTrigger className="text-xs text-muted-foreground">
      {open ? "Collapse step details" : "Inspect 3 build steps"}
    </CollapsibleTrigger>
    <CollapsibleContent>
      <div className="mt-2.5 grid gap-1.5 rounded-md bg-elevated p-3 font-mono text-xs text-muted-foreground ring-1 ring-border">
        <div>[01] Compiled 48 modules in 1.1s</div>
        <div>[02] Generated static asset manifest</div>
        <div>[03] Verified type signatures (0 errors)</div>
      </div>
    </CollapsibleContent>
  </Collapsible>
</div>`,
      render: () => <ControlledCollapsibleDemo />,
    },
    {
      id: "disabled",
      title: "Disabled Disclosure",
      description:
        "Pass disabled on Collapsible to lock a section and dim the trigger while preserving layout.",
      layout: "default",
      code: `<div className="w-full max-w-md rounded-lg bg-card p-4 ring-1 ring-border">
  <Collapsible disabled>
    <CollapsibleTrigger className="w-full justify-between">
      <span>Enterprise SSO Rules (Upgrade required)</span>
    </CollapsibleTrigger>
    <CollapsibleContent>
      <p className="mt-2 text-xs text-muted-foreground">
        Configure SAML identity providers and SCIM provisioning.
      </p>
    </CollapsibleContent>
  </Collapsible>
</div>`,
      render: () => (
        <div className="w-full max-w-md rounded-lg bg-card p-4 ring-1 ring-border">
          <Collapsible disabled>
            <CollapsibleTrigger className="w-full justify-between">
              <span>Enterprise SSO Rules (Upgrade required)</span>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <p className="mt-2 text-xs text-muted-foreground">
                Configure SAML identity providers and SCIM provisioning.
              </p>
            </CollapsibleContent>
          </Collapsible>
        </div>
      ),
    },
  ],
  exports: ["Collapsible", "CollapsibleTrigger", "CollapsibleContent"],
  api: [
    {
      name: "Collapsible",
      description: "Wraps @base-ui/react/collapsible Root.",
      props: [
        {
          name: "defaultOpen",
          type: "boolean",
          default: "false",
          description: "Initial open state when uncontrolled.",
        },
        {
          name: "open",
          type: "boolean",
          description: "Controlled open state of the disclosure panel.",
        },
        {
          name: "onOpenChange",
          type: "(open: boolean, eventDetails: ChangeEventDetails) => void",
          description: "Called whenever the collapsible opens or closes.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Prevents user interaction with the trigger.",
        },
      ],
    },
    {
      name: "CollapsibleTrigger",
      description:
        "Button trigger wrapping Base UI Collapsible.Trigger with a built-in rotating CaretDownIcon.",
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
      name: "CollapsibleContent",
      description:
        "Animated disclosure panel wrapping Base UI Collapsible.Panel using --collapsible-panel-height.",
      props: [
        {
          name: "keepMounted",
          type: "boolean",
          default: "false",
          description: "Keeps panel contents mounted in the DOM when collapsed.",
        },
        {
          name: "hiddenUntilFound",
          type: "boolean",
          default: "false",
          description: "Allows browser Find-in-Page to reveal and expand matching hidden text.",
        },
      ],
    },
  ],
  notes: [
    "CollapsibleTrigger automatically appends a Phosphor CaretDownIcon that rotates 180 degrees via `data-[open]:[&>svg]:rotate-180`.",
    "Base UI wires `aria-expanded`, `aria-controls`, and `Space`/`Enter` keyboard activation automatically on the trigger.",
    "Height transitions use Base UI's `--collapsible-panel-height` CSS variable with `data-[starting-style]` and `data-[ending-style]` states so content animates smoothly without measuring hacks.",
    "Use `render` on CollapsibleTrigger to compose with custom buttons or header rows; use Accordion when grouping multiple related panels.",
  ],
};

export default doc;

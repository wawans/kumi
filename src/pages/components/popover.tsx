import * as React from "react";
import { PaperPlaneTiltIcon, SlidersHorizontalIcon } from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";

function InvitePopoverDemo() {
  const [open, setOpen] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [lastInvited, setLastInvited] = React.useState<string | null>(null);

  const handleInvite = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setLastInvited(email.trim());
    setEmail("");
    setOpen(false);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button variant="primary" icon={<PaperPlaneTiltIcon aria-hidden />}>
              Invite teammate
            </Button>
          }
        />
        <PopoverContent className="w-72">
          <form onSubmit={handleInvite} className="grid gap-3">
            <div className="grid gap-1">
              <PopoverTitle>Invite teammates</PopoverTitle>
              <PopoverDescription>
                Send an email invitation to collaborate on this workspace.
              </PopoverDescription>
            </div>
            <Field label="Email address" required>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@example.com"
                required
              />
            </Field>
            <div className="flex items-center justify-end gap-2">
              <PopoverClose
                render={
                  <Button size="sm" variant="ghost">
                    Cancel
                  </Button>
                }
              />
              <Button size="sm" type="submit" variant="primary">
                Send invite
              </Button>
            </div>
          </form>
        </PopoverContent>
      </Popover>
      {lastInvited && (
        <span className="text-xs text-muted-foreground">
          Invitation sent to <strong className="font-medium text-foreground">{lastInvited}</strong>
        </span>
      )}
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "popover",
  usage: `import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverTitle,
  PopoverDescription,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <Popover>
      <PopoverTrigger render={<Button>Open popover</Button>} />
      <PopoverContent>
        <PopoverTitle>Quick info</PopoverTitle>
        <PopoverDescription>Supporting details anchored to the trigger.</PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}`,
  hero: {
    description:
      "Floating panel anchored to a trigger built on Base UI Popover, ideal for compact forms, filters, and contextual settings.",
    code: `function InvitePopoverDemo() {
  const [open, setOpen] = React.useState(false);
  const [email, setEmail] = React.useState("");

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button variant="primary" icon={<PaperPlaneTiltIcon aria-hidden />}>
            Invite teammate
          </Button>
        }
      />
      <PopoverContent className="w-72">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setOpen(false);
          }}
          className="grid gap-3"
        >
          <div className="grid gap-1">
            <PopoverTitle>Invite teammates</PopoverTitle>
            <PopoverDescription>
              Send an email invitation to collaborate on this workspace.
            </PopoverDescription>
          </div>
          <Field label="Email address" required>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@example.com"
              required
            />
          </Field>
          <div className="flex items-center justify-end gap-2">
            <PopoverClose render={<Button size="sm" variant="ghost">Cancel</Button>} />
            <Button size="sm" type="submit" variant="primary">Send invite</Button>
          </div>
        </form>
      </PopoverContent>
    </Popover>
  );
}`,
    render: () => <InvitePopoverDemo />,
  },
  examples: [
    {
      id: "placement",
      title: "Placement & Alignment",
      description:
        "Position PopoverContent along any side of the trigger and tune alignment or distance with align and sideOffset.",
      code: `<div className="flex flex-wrap items-center gap-2">
  {(["top", "bottom", "left", "right"] as const).map((side) => (
    <Popover key={side}>
      <PopoverTrigger render={<Button size="sm">{side}</Button>} />
      <PopoverContent side={side} sideOffset={6} className="w-52">
        <PopoverTitle className="capitalize">{side} placement</PopoverTitle>
        <PopoverDescription>
          Opens on the {side} edge and flips automatically near viewport boundaries.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  ))}
</div>`,
      render: () => (
        <div className="flex flex-wrap items-center gap-2">
          {(["top", "bottom", "left", "right"] as const).map((side) => (
            <Popover key={side}>
              <PopoverTrigger
                render={
                  <Button size="sm" className="capitalize">
                    {side}
                  </Button>
                }
              />
              <PopoverContent side={side} sideOffset={6} className="w-52">
                <PopoverTitle className="capitalize">
                  {side} placement
                </PopoverTitle>
                <PopoverDescription>
                  Opens on the {side} edge and flips automatically near viewport
                  boundaries.
                </PopoverDescription>
              </PopoverContent>
            </Popover>
          ))}
        </div>
      ),
    },
    {
      id: "view-options",
      title: "Display Preferences Panel",
      description:
        "Group toggles inside a right-aligned popover for table or dashboard view controls.",
      code: `<Popover>
  <PopoverTrigger
    render={
      <Button variant="outline" size="sm" icon={<SlidersHorizontalIcon aria-hidden />}>
        Display options
      </Button>
    }
  />
  <PopoverContent align="end" className="grid w-64 gap-3">
    <PopoverTitle>Table columns</PopoverTitle>
    <Field label="Show timestamps" controlFirst>
      <Switch defaultChecked />
    </Field>
    <Field label="Compact row height" controlFirst>
      <Switch />
    </Field>
  </PopoverContent>
</Popover>`,
      render: () => (
        <Popover>
          <PopoverTrigger
            render={
              <Button
                variant="outline"
                size="sm"
                icon={<SlidersHorizontalIcon aria-hidden />}
              >
                Display options
              </Button>
            }
          />
          <PopoverContent align="end" className="grid w-64 gap-3">
            <PopoverTitle>Table columns</PopoverTitle>
            <Field label="Show timestamps" controlFirst>
              <Switch defaultChecked />
            </Field>
            <Field label="Compact row height" controlFirst>
              <Switch />
            </Field>
          </PopoverContent>
        </Popover>
      ),
    },
  ],
  exports: [
    "Popover",
    "PopoverTrigger",
    "PopoverContent",
    "PopoverTitle",
    "PopoverDescription",
    "PopoverClose",
  ],
  api: [
    {
      name: "Popover",
      description: "Root state provider wrapping @base-ui/react/popover Root.",
      props: [
        {
          name: "open",
          type: "boolean",
          description: "Controlled open state.",
        },
        {
          name: "defaultOpen",
          type: "boolean",
          default: "false",
          description: "Initial open state when uncontrolled.",
        },
        {
          name: "onOpenChange",
          type: "(open: boolean, eventDetails: ChangeEventDetails) => void",
          description: "Called whenever the popover opens or closes.",
        },
        {
          name: "modal",
          type: 'boolean | "trap-focus"',
          default: "false",
          description: "Optionally traps focus or blocks outside interaction while open.",
        },
      ],
    },
    {
      name: "PopoverTrigger / PopoverClose",
      description: "Trigger and dismiss primitives supporting Base UI's render prop.",
      props: [
        {
          name: "render",
          type: "React.ReactElement | ((props, state) => React.ReactElement)",
          description: "Element to render as the trigger or close button (for example, a Kumi Button).",
        },
        {
          name: "openOnHover",
          type: "boolean",
          default: "false",
          description: "Available on PopoverTrigger to open the popover on hover as well as click.",
        },
      ],
    },
    {
      name: "PopoverContent",
      description: "Portaled and positioned popup wrapping Base UI Positioner and Popup.",
      props: [
        {
          name: "side",
          type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end"',
          default: '"bottom"',
          description: "Preferred side of the trigger to place the popover.",
        },
        {
          name: "align",
          type: '"start" | "center" | "end"',
          default: '"center"',
          description: "Alignment along the cross axis relative to the trigger.",
        },
        {
          name: "sideOffset",
          type: "number",
          default: "4",
          description: "Distance in pixels between the trigger and the popup.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the popup surface (default width is w-64).",
        },
      ],
    },
  ],
  notes: [
    "Pass a Kumi Button through `PopoverTrigger`'s `render` prop so focus ring, button styling, and ARIA attributes merge onto a single element.",
    "Use `PopoverTitle` and `PopoverDescription` so Base UI wires up `aria-labelledby` and `aria-describedby` automatically.",
    "Popovers flip automatically if there is not enough viewport space on the requested `side`, and pressing Escape returns focus to the trigger.",
    "Use Popover for rich interactive content such as forms and toggles; use Tooltip for short read-only hints and DropdownMenu for command lists.",
  ],
};

export default doc;

import * as React from "react";
import {
  CopyIcon,
  InfoIcon,
  PlusIcon,
  TrashIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const doc: ComponentDoc = {
  slug: "tooltip",
  usage: `import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";

// Mount <TooltipProvider> once near your app root so tooltips share open/close timing.
export function Example() {
  return (
    <TooltipProvider delay={300}>
      <Tooltip>
        <TooltipTrigger render={<Button>Hover me</Button>} />
        <TooltipContent>Short contextual hint</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}`,
  hero: {
    description:
      "High-contrast floating hint built on Base UI Tooltip with inverted foreground/background surface tokens and shared provider timing.",
    code: `<div className="flex flex-wrap items-center gap-3">
  <Tooltip>
    <TooltipTrigger render={<Button>Hover or focus me</Button>} />
    <TooltipContent>Preview changes before publishing</TooltipContent>
  </Tooltip>

  <Tooltip>
    <TooltipTrigger
      render={
        <Button shape="square" variant="outline" aria-label="Copy link">
          <CopyIcon aria-hidden />
        </Button>
      }
    />
    <TooltipContent className="flex items-center gap-1.5">
      <span>Copy link</span>
      <Kbd className="bg-background/15 text-background ring-background/25">⌘C</Kbd>
    </TooltipContent>
  </Tooltip>
</div>`,
    render: () => (
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Tooltip>
          <TooltipTrigger render={<Button>Hover or focus me</Button>} />
          <TooltipContent>Preview changes before publishing</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger
            render={
              <Button shape="square" variant="outline" aria-label="Copy link">
                <CopyIcon aria-hidden />
              </Button>
            }
          />
          <TooltipContent className="flex items-center gap-1.5">
            <span>Copy link</span>
            <Kbd className="bg-background/15 text-background ring-background/25">
              ⌘C
            </Kbd>
          </TooltipContent>
        </Tooltip>
      </div>
    ),
  },
  examples: [
    {
      id: "placement",
      title: "Placement Sides",
      description:
        "Choose top (default), right, bottom, or left placement and customize offset distance with sideOffset.",
      code: `<div className="flex flex-wrap items-center gap-2">
  {(["top", "right", "bottom", "left"] as const).map((side) => (
    <Tooltip key={side}>
      <TooltipTrigger render={<Button size="sm" className="capitalize">{side}</Button>} />
      <TooltipContent side={side} sideOffset={6}>
        Tooltip on {side}
      </TooltipContent>
    </Tooltip>
  ))}
</div>`,
      render: () => (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {(["top", "right", "bottom", "left"] as const).map((side) => (
            <Tooltip key={side}>
              <TooltipTrigger
                render={
                  <Button size="sm" className="capitalize">
                    {side}
                  </Button>
                }
              />
              <TooltipContent side={side} sideOffset={6}>
                Tooltip on {side}
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      ),
    },
    {
      id: "icon-controls",
      title: "Icon-Only Action Bar",
      description:
        "Pair icon-only buttons with tooltips so sighted users see labels on hover while screen readers read aria-label.",
      code: `<div className="flex items-center gap-1.5">
  <Tooltip>
    <TooltipTrigger
      render={
        <Button size="sm" shape="square" aria-label="Create item">
          <PlusIcon aria-hidden />
        </Button>
      }
    />
    <TooltipContent>Create item</TooltipContent>
  </Tooltip>

  <Tooltip>
    <TooltipTrigger
      render={
        <Button size="sm" shape="square" variant="ghost" aria-label="More information">
          <InfoIcon aria-hidden />
        </Button>
      }
    />
    <TooltipContent>Usage metrics refresh every 60 seconds.</TooltipContent>
  </Tooltip>

  <Tooltip>
    <TooltipTrigger
      render={
        <Button size="sm" shape="square" variant="secondary-destructive" aria-label="Delete item">
          <TrashIcon aria-hidden />
        </Button>
      }
    />
    <TooltipContent>Delete permanently</TooltipContent>
  </Tooltip>
</div>`,
      render: () => (
        <div className="flex items-center gap-1.5">
          <Tooltip>
            <TooltipTrigger
              render={
                <Button size="sm" shape="square" aria-label="Create item">
                  <PlusIcon aria-hidden />
                </Button>
              }
            />
            <TooltipContent>Create item</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  size="sm"
                  shape="square"
                  variant="ghost"
                  aria-label="More information"
                >
                  <InfoIcon aria-hidden />
                </Button>
              }
            />
            <TooltipContent>
              Usage metrics refresh every 60 seconds.
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  size="sm"
                  shape="square"
                  variant="secondary-destructive"
                  aria-label="Delete item"
                >
                  <TrashIcon aria-hidden />
                </Button>
              }
            />
            <TooltipContent>Delete permanently</TooltipContent>
          </Tooltip>
        </div>
      ),
    },
  ],
  exports: ["Tooltip", "TooltipTrigger", "TooltipContent", "TooltipProvider"],
  api: [
    {
      name: "TooltipProvider",
      description:
        "Coordinates hover open/close delays across multiple tooltips wrapping @base-ui/react/tooltip Provider.",
      props: [
        {
          name: "delay",
          type: "number",
          default: "600",
          description: "Milliseconds to wait before opening the first tooltip on hover.",
        },
        {
          name: "closeDelay",
          type: "number",
          default: "0",
          description: "Milliseconds to wait before closing a tooltip after pointer leave.",
        },
        {
          name: "timeout",
          type: "number",
          default: "400",
          description: "Window in milliseconds during which moving to another tooltip opens it immediately.",
        },
      ],
    },
    {
      name: "Tooltip",
      description: "Root state container wrapping Base UI Tooltip.Root.",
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
          description: "Fired when the tooltip opens or closes.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Prevents the tooltip from opening.",
        },
      ],
    },
    {
      name: "TooltipTrigger",
      description: "Trigger wrapper accepting Base UI's render prop.",
      props: [
        {
          name: "render",
          type: "React.ReactElement | ((props, state) => React.ReactElement)",
          description: "Interactive element that triggers the tooltip on hover or keyboard focus.",
        },
        {
          name: "delay",
          type: "number",
          description: "Per-trigger open delay override in milliseconds.",
        },
      ],
    },
    {
      name: "TooltipContent",
      description: "Portaled and positioned tooltip surface using inverted bg-foreground and text-background tokens.",
      props: [
        {
          name: "side",
          type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end"',
          default: '"top"',
          description: "Preferred side relative to the trigger.",
        },
        {
          name: "align",
          type: '"start" | "center" | "end"',
          default: '"center"',
          description: "Cross-axis alignment along the trigger edge.",
        },
        {
          name: "sideOffset",
          type: "number",
          default: "4",
          description: "Gap in pixels between the trigger and tooltip popup.",
        },
      ],
    },
  ],
  notes: [
    "Wrap your application root once with `<TooltipProvider>` so adjacent tooltips share hover timing and open immediately as the user glides across a toolbar.",
    "Always attach `TooltipTrigger` to a focusable control (such as a Kumi Button via `render`) so keyboard users can reveal the tooltip on focus.",
    "Tooltips are for short, non-essential hints only — never place interactive links, buttons, or critical error messages inside a tooltip (use Popover or Alert instead).",
    "TooltipContent automatically caps width to `min(20rem, var(--available-width))` and flips sides near viewport edges.",
  ],
};

export default doc;

import { ArrowUpRightIcon, CheckCircleIcon, SlidersHorizontalIcon } from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardSecondary,
  CardTitle,
} from "@/components/ui/card";

const doc: ComponentDoc = {
  slug: "card",
  usage: `import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export function Example() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Production API</CardTitle>
        <CardDescription>Last deployed 12 minutes ago</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground">All regions healthy.</p>
      </CardContent>
      <CardFooter>
        <Button size="sm">View logs</Button>
      </CardFooter>
    </Card>
  );
}`,
  hero: {
    description:
      "Flat layered container separated by hairline rings instead of drop shadows, with header, action, content, footer, and nested surface slots.",
    layout: "default",
    code: `<Card className="w-full max-w-md">
  <CardHeader>
    <CardTitle>Production API</CardTitle>
    <CardDescription>
      Primary gateway routing traffic across 3 regional clusters.
    </CardDescription>
    <CardAction>
      <Badge variant="success" appearance="dot">
        Healthy
      </Badge>
    </CardAction>
  </CardHeader>
  <CardContent className="mt-3 grid gap-3">
    <div className="grid grid-cols-3 gap-2">
      <CardSecondary className="p-2.5">
        <div className="text-[11px] text-muted-foreground">Requests</div>
        <div className="mt-0.5 text-sm font-semibold tabular-nums">1.42M</div>
      </CardSecondary>
      <CardSecondary className="p-2.5">
        <div className="text-[11px] text-muted-foreground">P95 latency</div>
        <div className="mt-0.5 text-sm font-semibold tabular-nums">28 ms</div>
      </CardSecondary>
      <CardSecondary className="p-2.5">
        <div className="text-[11px] text-muted-foreground">Error rate</div>
        <div className="mt-0.5 text-sm font-semibold tabular-nums">0.02%</div>
      </CardSecondary>
    </div>
  </CardContent>
  <CardFooter className="justify-between">
    <span className="text-xs text-muted-foreground">Updated 2m ago</span>
    <Button variant="primary" size="sm">
      Inspect metrics
    </Button>
  </CardFooter>
</Card>`,
    render: () => (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Production API</CardTitle>
          <CardDescription>
            Primary gateway routing traffic across 3 regional clusters.
          </CardDescription>
          <CardAction>
            <Badge variant="success" appearance="dot">
              Healthy
            </Badge>
          </CardAction>
        </CardHeader>
        <CardContent className="mt-3 grid gap-3">
          <div className="grid grid-cols-3 gap-2">
            <CardSecondary className="p-2.5">
              <div className="text-[11px] text-muted-foreground">Requests</div>
              <div className="mt-0.5 text-sm font-semibold tabular-nums">1.42M</div>
            </CardSecondary>
            <CardSecondary className="p-2.5">
              <div className="text-[11px] text-muted-foreground">P95 latency</div>
              <div className="mt-0.5 text-sm font-semibold tabular-nums">28 ms</div>
            </CardSecondary>
            <CardSecondary className="p-2.5">
              <div className="text-[11px] text-muted-foreground">Error rate</div>
              <div className="mt-0.5 text-sm font-semibold tabular-nums">0.02%</div>
            </CardSecondary>
          </div>
        </CardContent>
        <CardFooter className="justify-between">
          <span className="text-xs text-muted-foreground">Updated 2m ago</span>
          <Button variant="primary" size="sm">
            Inspect metrics
          </Button>
        </CardFooter>
      </Card>
    ),
  },
  examples: [
    {
      id: "surface-variants",
      title: "Surface Variants",
      description:
        "Choose between base (bg-card), secondary (bg-elevated), and recessed (bg-recessed) surfaces to establish visual hierarchy on a canvas.",
      layout: "padded",
      code: `<div className="grid gap-3 sm:grid-cols-3">
  <Card variant="base" className="p-4">
    <CardTitle>Base</CardTitle>
    <CardDescription className="mt-1">
      Default card surface (bg-card) for primary content blocks.
    </CardDescription>
  </Card>
  <Card variant="secondary" className="p-4">
    <CardTitle>Secondary</CardTitle>
    <CardDescription className="mt-1">
      Elevated surface (bg-elevated) for supporting callouts and side panels.
    </CardDescription>
  </Card>
  <Card variant="recessed" className="p-4">
    <CardTitle>Recessed</CardTitle>
    <CardDescription className="mt-1">
      Sunken surface (bg-recessed) for grouped wells or inactive regions.
    </CardDescription>
  </Card>
</div>`,
      render: () => (
        <div className="grid gap-3 sm:grid-cols-3">
          <Card variant="base" className="p-4">
            <CardTitle>Base</CardTitle>
            <CardDescription className="mt-1">
              Default card surface (bg-card) for primary content blocks.
            </CardDescription>
          </Card>
          <Card variant="secondary" className="p-4">
            <CardTitle>Secondary</CardTitle>
            <CardDescription className="mt-1">
              Elevated surface (bg-elevated) for supporting callouts and side panels.
            </CardDescription>
          </Card>
          <Card variant="recessed" className="p-4">
            <CardTitle>Recessed</CardTitle>
            <CardDescription className="mt-1">
              Sunken surface (bg-recessed) for grouped wells or inactive regions.
            </CardDescription>
          </Card>
        </div>
      ),
    },
    {
      id: "header-action",
      title: "Header Action Slot",
      description:
        "CardHeader automatically switches to a two-column layout whenever a CardAction child is present, keeping controls aligned to the top-right.",
      layout: "default",
      code: `<Card className="w-full max-w-md">
  <CardHeader>
    <CardTitle>Webhook Signing</CardTitle>
    <CardDescription>
      Verify request signatures on incoming webhook payloads.
    </CardDescription>
    <CardAction>
      <Button variant="secondary" size="xs" icon={<SlidersHorizontalIcon aria-hidden />}>
        Configure
      </Button>
    </CardAction>
  </CardHeader>
  <CardContent className="mt-3">
    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <CheckCircleIcon className="size-4 text-success-tint-foreground" aria-hidden />
      <span>HMAC-SHA256 verification active on 4 endpoints.</span>
    </div>
  </CardContent>
</Card>`,
      render: () => (
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Webhook Signing</CardTitle>
            <CardDescription>
              Verify request signatures on incoming webhook payloads.
            </CardDescription>
            <CardAction>
              <Button variant="secondary" size="xs" icon={<SlidersHorizontalIcon aria-hidden />}>
                Configure
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className="mt-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <CheckCircleIcon className="size-4 text-success-tint-foreground" aria-hidden />
              <span>HMAC-SHA256 verification active on 4 endpoints.</span>
            </div>
          </CardContent>
        </Card>
      ),
    },
    {
      id: "nested-secondary",
      title: "Nested CardSecondary",
      description:
        "Use CardSecondary inside CardContent to group related metadata, summaries, or inline callouts on an elevated inner layer.",
      layout: "default",
      code: `<Card className="w-full max-w-md">
  <CardHeader>
    <CardTitle>Monthly Usage</CardTitle>
    <CardDescription>Current billing cycle: May 1 – May 31</CardDescription>
  </CardHeader>
  <CardContent className="mt-3 grid gap-2.5">
    <CardSecondary className="flex items-center justify-between p-3">
      <div>
        <div className="text-xs font-medium text-foreground">Compute hours</div>
        <div className="text-[11px] text-muted-foreground">412 of 1,000 included</div>
      </div>
      <Badge variant="info">41%</Badge>
    </CardSecondary>
    <CardSecondary className="flex items-center justify-between p-3">
      <div>
        <div className="text-xs font-medium text-foreground">Object storage</div>
        <div className="text-[11px] text-muted-foreground">68 GB of 250 GB included</div>
      </div>
      <Badge variant="neutral">27%</Badge>
    </CardSecondary>
  </CardContent>
  <CardFooter className="justify-end">
    <Button variant="ghost" size="sm">
      Manage plan
      <ArrowUpRightIcon aria-hidden />
    </Button>
  </CardFooter>
</Card>`,
      render: () => (
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Monthly Usage</CardTitle>
            <CardDescription>Current billing cycle: May 1 – May 31</CardDescription>
          </CardHeader>
          <CardContent className="mt-3 grid gap-2.5">
            <CardSecondary className="flex items-center justify-between p-3">
              <div>
                <div className="text-xs font-medium text-foreground">Compute hours</div>
                <div className="text-[11px] text-muted-foreground">412 of 1,000 included</div>
              </div>
              <Badge variant="info">41%</Badge>
            </CardSecondary>
            <CardSecondary className="flex items-center justify-between p-3">
              <div>
                <div className="text-xs font-medium text-foreground">Object storage</div>
                <div className="text-[11px] text-muted-foreground">68 GB of 250 GB included</div>
              </div>
              <Badge variant="neutral">27%</Badge>
            </CardSecondary>
          </CardContent>
          <CardFooter className="justify-end">
            <Button variant="ghost" size="sm">
              Manage plan
              <ArrowUpRightIcon aria-hidden />
            </Button>
          </CardFooter>
        </Card>
      ),
    },
  ],
  exports: [
    "Card",
    "CardHeader",
    "CardFooter",
    "CardTitle",
    "CardAction",
    "CardDescription",
    "CardContent",
    "CardSecondary",
    "cardVariants",
  ],
  api: [
    {
      name: "Card",
      description: "Root container rendered as a <div> with surface variant styling.",
      props: [
        {
          name: "variant",
          type: '"base" | "secondary" | "recessed"',
          default: '"base"',
          description: "Surface fill token for the card container.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the root element.",
        },
      ],
    },
    {
      name: "CardHeader / CardTitle / CardDescription / CardAction / CardContent / CardFooter / CardSecondary",
      description: "Structural sub-components wrapping native <div> elements.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Optional Tailwind classes merged with each slot's layout styles.",
        },
        {
          name: "children",
          type: "React.ReactNode",
          description: "Slot contents rendered inside the section.",
        },
      ],
    },
  ],
  notes: [
    "Card and its sub-components render plain semantic <div> elements so you can wrap or place headings (`<h2>`, `<h3>`) inside CardTitle to match your document outline.",
    "CardHeader uses CSS `:has([data-slot=card-action])` to automatically allocate a second auto-sized column whenever CardAction is included.",
    "Surfaces rely on hairline `ring-1 ring-border` borders and semantic tokens (`bg-card`, `bg-elevated`, `bg-recessed`) so contrast adapts cleanly across themes.",
    "For stacked header-and-sheet panels with rounded overlapping corners, use LayerCard instead.",
  ],
};

export default doc;

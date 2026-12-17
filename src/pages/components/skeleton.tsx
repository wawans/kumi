import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

function ToggleSkeletonDemo() {
  const [loading, setLoading] = React.useState(true);

  return (
    <div className="grid w-full max-w-md gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {loading ? "Loading member card…" : "Loaded member card"}
        </span>
        <Button size="xs" onClick={() => setLoading((prev) => !prev)}>
          {loading ? "Show loaded state" : "Show skeleton"}
        </Button>
      </div>

      <div className="flex items-center gap-3 rounded-lg bg-card p-4 ring-1 ring-border">
        {loading ? (
          <>
            <Skeleton className="size-10 shrink-0 rounded-full" />
            <div className="grid flex-1 gap-2">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-3 w-52" />
            </div>
            <Skeleton className="h-5 w-14 rounded-md" />
          </>
        ) : (
          <>
            <Avatar>
              <AvatarFallback>HL</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">Hannah Lin</div>
              <div className="truncate text-xs text-muted-foreground">
                hannah@acme.example · Owner
              </div>
            </div>
            <Badge variant="success">Active</Badge>
          </>
        )}
      </div>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "skeleton",
  usage: `import { Skeleton } from "@/components/ui/skeleton";

export function Example() {
  return (
    <div className="grid gap-2">
      <Skeleton className="h-4 w-48" />
      <Skeleton className="h-4 w-32" />
    </div>
  );
}`,
  hero: {
    description:
      "Pulsing layout placeholder that previews the shape of incoming content while reducing layout shift and respecting reduced-motion preferences.",
    code: `<div className="flex w-full max-w-sm items-center gap-3 rounded-lg bg-card p-4 ring-1 ring-border">
  <Skeleton className="size-10 shrink-0 rounded-full" />
  <div className="grid flex-1 gap-2">
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-3 w-1/2" />
  </div>
</div>`,
    render: () => (
      <div className="flex w-full max-w-sm items-center gap-3 rounded-lg bg-card p-4 ring-1 ring-border">
        <Skeleton className="size-10 shrink-0 rounded-full" />
        <div className="grid flex-1 gap-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
    ),
  },
  examples: [
    {
      id: "loading-transition",
      title: "Skeleton to Loaded Transition",
      description:
        "Match skeleton dimensions closely to the real component so the layout stays steady once data arrives.",
      code: `function ToggleSkeletonDemo() {
  const [loading, setLoading] = React.useState(true);

  return (
    <div className="grid w-full max-w-md gap-3">
      <Button size="xs" onClick={() => setLoading((v) => !v)}>
        {loading ? "Show loaded state" : "Show skeleton"}
      </Button>
      <div className="flex items-center gap-3 rounded-lg bg-card p-4 ring-1 ring-border">
        {loading ? (
          <>
            <Skeleton className="size-10 shrink-0 rounded-full" />
            <div className="grid flex-1 gap-2">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-3 w-52" />
            </div>
            <Skeleton className="h-5 w-14 rounded-md" />
          </>
        ) : (
          <>
            <Avatar><AvatarFallback>HL</AvatarFallback></Avatar>
            <div className="flex-1">
              <div className="text-sm font-medium">Hannah Lin</div>
              <div className="text-xs text-muted-foreground">hannah@acme.example · Owner</div>
            </div>
            <Badge variant="success">Active</Badge>
          </>
        )}
      </div>
    </div>
  );
}`,
      render: () => <ToggleSkeletonDemo />,
    },
    {
      id: "card-and-table-shapes",
      title: "Card & List Shapes",
      description:
        "Combine width, height, and border-radius utilities to mirror media cards, metrics, or stacked table rows.",
      layout: "padded",
      code: `<div className="grid gap-4 sm:grid-cols-2">
  <div className="grid gap-3 rounded-lg bg-card p-4 ring-1 ring-border">
    <Skeleton className="h-24 w-full" />
    <Skeleton className="h-4 w-2/3" />
    <Skeleton className="h-3 w-full" />
    <Skeleton className="h-3 w-4/5" />
  </div>
  <div className="grid gap-3 rounded-lg bg-card p-4 ring-1 ring-border">
    {Array.from({ length: 4 }, (_, i) => (
      <div key={i} className="flex items-center justify-between gap-3">
        <Skeleton className="h-3.5 w-2/5" />
        <Skeleton className="h-3.5 w-1/4" />
      </div>
    ))}
  </div>
</div>`,
      render: () => (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-3 rounded-lg bg-card p-4 ring-1 ring-border">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-4/5" />
          </div>
          <div className="grid gap-3 rounded-lg bg-card p-4 ring-1 ring-border">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="flex items-center justify-between gap-3">
                <Skeleton className="h-3.5 w-2/5" />
                <Skeleton className="h-3.5 w-1/4" />
              </div>
            ))}
          </div>
        </div>
      ),
    },
  ],
  exports: ["Skeleton"],
  api: [
    {
      name: "Skeleton",
      description: "Decorative placeholder <div> styled with bg-accent and animate-pulse.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Sizing and border-radius classes that define the placeholder footprint (for example h-4 w-3/4 or size-10 rounded-full).",
        },
      ],
    },
  ],
  notes: [
    "Skeleton renders `aria-hidden` automatically because placeholder bars are decorative; place `aria-busy=\"true\"` or a screen-reader status label on the surrounding loading region.",
    "Includes `motion-reduce:animate-none` so users who prefer reduced motion see a calm static surface instead of a pulsing animation.",
    "Uses the semantic `bg-accent` token so placeholders adapt automatically to light and dark surfaces without dark-mode overrides.",
  ],
};

export default doc;

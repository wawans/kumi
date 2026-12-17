import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaRoot,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const releaseTags = [
  { version: "v2.4.0", date: "May 14", note: "Added dark surface contrast polish" },
  { version: "v2.3.2", date: "May 09", note: "Fixed keyboard focus restoration on dialogs" },
  { version: "v2.3.1", date: "May 02", note: "Reduced bundle footprint for icons" },
  { version: "v2.3.0", date: "Apr 26", note: "Introduced responsive Grid presets" },
  { version: "v2.2.4", date: "Apr 18", note: "Improved scrollspy offset precision" },
  { version: "v2.2.3", date: "Apr 11", note: "Updated semantic ring tokens" },
  { version: "v2.2.2", date: "Apr 04", note: "Added collapsible icon rail mode" },
  { version: "v2.2.1", date: "Mar 28", note: "Patched horizontal scrollbar corner gap" },
  { version: "v2.2.0", date: "Mar 20", note: "Shipped composable Pagination helpers" },
  { version: "v2.1.0", date: "Mar 08", note: "Initial Base UI primitive migration" },
];

const regionCards = [
  { code: "us-east", city: "Ashburn", latency: "14 ms" },
  { code: "us-west", city: "San Jose", latency: "22 ms" },
  { code: "eu-west", city: "London", latency: "31 ms" },
  { code: "eu-central", city: "Frankfurt", latency: "36 ms" },
  { code: "ap-northeast", city: "Tokyo", latency: "84 ms" },
  { code: "ap-southeast", city: "Singapore", latency: "96 ms" },
];

const doc: ComponentDoc = {
  slug: "scroll-area",
  usage: `import { ScrollArea } from "@/components/ui/scroll-area";

export function Example() {
  return (
    <ScrollArea className="h-48 w-72 rounded-lg bg-card ring-1 ring-border">
      <div className="p-4">Long scrollable content…</div>
    </ScrollArea>
  );
}`,
  hero: {
    description:
      "Overlay scrollbar container built on Base UI ScrollArea. Thin scrollbar thumbs fade in smoothly on hover or scroll without shifting layout.",
    layout: "default",
    code: `<ScrollArea className="h-60 w-full max-w-md rounded-lg bg-card ring-1 ring-border">
  <div className="p-4">
    <h4 className="mb-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
      Release History
    </h4>
    <div className="grid gap-2.5">
      {releaseTags.map((tag, idx) => (
        <div key={tag.version}>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium text-foreground">
              {tag.version}
            </span>
            <span className="text-[11px] text-muted-foreground">{tag.date}</span>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">{tag.note}</p>
          {idx < releaseTags.length - 1 && <Separator className="mt-2.5" />}
        </div>
      ))}
    </div>
  </div>
</ScrollArea>`,
    render: () => (
      <ScrollArea className="h-60 w-full max-w-md rounded-lg bg-card ring-1 ring-border">
        <div className="p-4">
          <h4 className="mb-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Release History
          </h4>
          <div className="grid gap-2.5">
            {releaseTags.map((tag, idx) => (
              <div key={tag.version}>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-foreground">
                    {tag.version}
                  </span>
                  <span className="text-[11px] text-muted-foreground">{tag.date}</span>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">{tag.note}</p>
                {idx < releaseTags.length - 1 && <Separator className="mt-2.5" />}
              </div>
            ))}
          </div>
        </div>
      </ScrollArea>
    ),
  },
  examples: [
    {
      id: "horizontal",
      title: "Horizontal Scrolling",
      description:
        "Pass orientation=\"horizontal\" to render a horizontal overlay scrollbar for strips of cards, chips, or media items.",
      layout: "default",
      code: `<ScrollArea
  orientation="horizontal"
  className="w-full max-w-lg rounded-lg bg-elevated ring-1 ring-border"
>
  <div className="flex w-max gap-3 p-4">
    {regionCards.map((region) => (
      <div
        key={region.code}
        className="w-36 shrink-0 rounded-md bg-card p-3 ring-1 ring-border"
      >
        <div className="font-mono text-xs font-semibold text-foreground">
          {region.code}
        </div>
        <div className="mt-0.5 text-xs text-muted-foreground">{region.city}</div>
        <Badge variant="success" className="mt-2">
          {region.latency}
        </Badge>
      </div>
    ))}
  </div>
</ScrollArea>`,
      render: () => (
        <ScrollArea
          orientation="horizontal"
          className="w-full max-w-lg rounded-lg bg-elevated ring-1 ring-border"
        >
          <div className="flex w-max gap-3 p-4">
            {regionCards.map((region) => (
              <div
                key={region.code}
                className="w-36 shrink-0 rounded-md bg-card p-3 ring-1 ring-border"
              >
                <div className="font-mono text-xs font-semibold text-foreground">
                  {region.code}
                </div>
                <div className="mt-0.5 text-xs text-muted-foreground">{region.city}</div>
                <Badge variant="success" className="mt-2">
                  {region.latency}
                </Badge>
              </div>
            ))}
          </div>
        </ScrollArea>
      ),
    },
    {
      id: "both-axes",
      title: "Two-Axis Matrix",
      description:
        "Set orientation=\"both\" to show vertical and horizontal scrollbars plus a ScrollAreaCorner for wide grids or logs.",
      layout: "default",
      code: `<ScrollArea
  orientation="both"
  className="h-44 w-full max-w-md rounded-lg bg-card ring-1 ring-border"
>
  <div className="w-[540px] p-4 font-mono text-xs text-muted-foreground">
    {Array.from({ length: 12 }, (_, row) => (
      <div key={row} className="whitespace-nowrap py-1">
        2026-05-14T12:{String(row).padStart(2, "0")}:04Z [INFO] request_id=req_{1040 + row} method=POST path=/v1/deployments/sync status=200 duration_ms={18 + row * 3}
      </div>
    ))}
  </div>
</ScrollArea>`,
      render: () => (
        <ScrollArea
          orientation="both"
          className="h-44 w-full max-w-md rounded-lg bg-card ring-1 ring-border"
        >
          <div className="w-[540px] p-4 font-mono text-xs text-muted-foreground">
            {Array.from({ length: 12 }, (_, row) => (
              <div key={row} className="whitespace-nowrap py-1">
                2026-05-14T12:{String(row).padStart(2, "0")}:04Z [INFO] request_id=req_
                {1040 + row} method=POST path=/v1/deployments/sync status=200 duration_ms=
                {18 + row * 3}
              </div>
            ))}
          </div>
        </ScrollArea>
      ),
    },
    {
      id: "custom-primitives",
      title: "Composable Primitives",
      description:
        "Compose ScrollAreaRoot, ScrollAreaViewport, ScrollAreaContent, ScrollAreaScrollbar, and ScrollAreaThumb directly when you need custom scrollbar styling.",
      layout: "default",
      code: `<ScrollAreaRoot className="h-36 w-full max-w-md rounded-lg bg-card ring-1 ring-border">
  <ScrollAreaViewport>
    <ScrollAreaContent className="grid gap-2 p-4 text-xs text-muted-foreground">
      {Array.from({ length: 8 }, (_, idx) => (
        <p key={idx}>
          Item {idx + 1}: Custom scrollbar thumb styled with semantic brand color.
        </p>
      ))}
    </ScrollAreaContent>
  </ScrollAreaViewport>
  <ScrollAreaScrollbar orientation="vertical">
    <ScrollAreaThumb className="bg-primary/40 hover:bg-primary/65" />
  </ScrollAreaScrollbar>
</ScrollAreaRoot>`,
      render: () => (
        <ScrollAreaRoot className="h-36 w-full max-w-md rounded-lg bg-card ring-1 ring-border">
          <ScrollAreaViewport>
            <ScrollAreaContent className="grid gap-2 p-4 text-xs text-muted-foreground">
              {Array.from({ length: 8 }, (_, idx) => (
                <p key={idx}>
                  Item {idx + 1}: Custom scrollbar thumb styled with semantic brand color.
                </p>
              ))}
            </ScrollAreaContent>
          </ScrollAreaViewport>
          <ScrollAreaScrollbar orientation="vertical">
            <ScrollAreaThumb className="bg-primary/40 hover:bg-primary/65" />
          </ScrollAreaScrollbar>
        </ScrollAreaRoot>
      ),
    },
  ],
  exports: [
    "ScrollArea",
    "ScrollAreaRoot",
    "ScrollAreaViewport",
    "ScrollAreaContent",
    "ScrollAreaScrollbar",
    "ScrollAreaThumb",
    "ScrollAreaCorner",
  ],
  api: [
    {
      name: "ScrollArea",
      description:
        "High-level wrapper composing Root, Viewport, Content, Scrollbar(s), and Corner.",
      props: [
        {
          name: "orientation",
          type: '"vertical" | "horizontal" | "both"',
          default: '"vertical"',
          description: "Controls which overlay scrollbars are mounted.",
        },
        {
          name: "viewportClassName",
          type: "string",
          description: "Optional classes passed directly to the inner ScrollAreaViewport.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes applied to the outer container (set an explicit height or max-height here).",
        },
      ],
    },
    {
      name: "ScrollAreaScrollbar",
      description: "Overlay scrollbar track wrapping Base UI ScrollArea.Scrollbar.",
      props: [
        {
          name: "orientation",
          type: '"vertical" | "horizontal"',
          default: '"vertical"',
          description: "Axis for this scrollbar track.",
        },
        {
          name: "children",
          type: "React.ReactNode",
          default: "<ScrollAreaThumb />",
          description: "Custom thumb element; renders ScrollAreaThumb automatically when omitted.",
        },
      ],
    },
  ],
  notes: [
    "Always constrain ScrollArea with a fixed height/max-height (or width for horizontal scrolling) so the viewport can overflow.",
    "ScrollAreaViewport includes `overscroll-contain` and a visible keyboard focus ring so keyboard users can scroll with Arrow keys, Page Up/Down, Home, and End.",
    "Scrollbars remain hidden until the pointer hovers or scrolling occurs (`data-[hovering]` / `data-[scrolling]`), preventing visual clutter in dense dashboards.",
    "All sub-parts wrap `@base-ui/react/scroll-area` primitives and support Base UI's `render` prop for custom element composition.",
  ],
};

export default doc;

import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Card } from "@/components/ui/card";
import { Grid, GridItem, type GridProps } from "@/components/ui/grid";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type GridVariant = NonNullable<GridProps["variant"]>;

function GridInteractiveDemo() {
  const [variant, setVariant] = React.useState<GridVariant>("3up");
  const itemCount =
    variant === "2-1" || variant === "1-2" ? 2 : variant === "4up" ? 4 : 3;

  return (
    <div className="grid w-full gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-muted-foreground">
          Preset layout
        </span>
        <Tabs
          value={variant}
          onValueChange={(v) => setVariant(v as GridVariant)}
        >
          <TabsList size="sm">
            <TabsTrigger value="2up">2up</TabsTrigger>
            <TabsTrigger value="3up">3up</TabsTrigger>
            <TabsTrigger value="4up">4up</TabsTrigger>
            <TabsTrigger value="2-1">2-1</TabsTrigger>
            <TabsTrigger value="1-2">1-2</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <Grid variant={variant} gap="base">
        {Array.from({ length: itemCount }, (_, i) => (
          <GridItem key={i}>
            <Card variant="secondary" className="p-4">
              <div className="text-xs font-semibold text-foreground">
                Panel {i + 1}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Responsive column inside{" "}
                <code className="font-mono text-foreground">{variant}</code>{" "}
                grid.
              </p>
            </Card>
          </GridItem>
        ))}
      </Grid>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "grid",
  usage: `import { Grid, GridItem } from "@/components/ui/grid";

export function Example() {
  return (
    <Grid variant="3up" gap="base">
      <GridItem>Column 1</GridItem>
      <GridItem>Column 2</GridItem>
      <GridItem>Column 3</GridItem>
    </Grid>
  );
}`,
  hero: {
    description:
      "Responsive CSS Grid presets for common dashboard and page layouts, paired with GridItem span helpers.",
    layout: "padded",
    code: `const [variant, setVariant] = React.useState<"2up" | "3up" | "4up" | "2-1" | "1-2">("3up");

<Grid variant={variant} gap="base">
  <GridItem>
    <Card variant="secondary" className="p-4">Panel 1</Card>
  </GridItem>
  <GridItem>
    <Card variant="secondary" className="p-4">Panel 2</Card>
  </GridItem>
  <GridItem>
    <Card variant="secondary" className="p-4">Panel 3</Card>
  </GridItem>
</Grid>`,
    render: () => <GridInteractiveDemo />,
  },
  examples: [
    {
      id: "asymmetric-layouts",
      title: "Asymmetric Split (2-1 & 1-2)",
      description:
        "Use 2-1 or 1-2 to pair a wide primary column with a narrower sidebar column on large screens while stacking cleanly on mobile.",
      layout: "padded",
      code: `<Grid variant="2-1" gap="base">
  <GridItem>
    <Card className="p-4">
      <div className="text-xs font-semibold">Main Content (2 cols on lg)</div>
      <p className="mt-1 text-xs text-muted-foreground">
        Primary chart, table, or editor canvas.
      </p>
    </Card>
  </GridItem>
  <GridItem>
    <Card variant="secondary" className="p-4">
      <div className="text-xs font-semibold">Aside (1 col on lg)</div>
      <p className="mt-1 text-xs text-muted-foreground">
        Summary metrics or quick actions.
      </p>
    </Card>
  </GridItem>
</Grid>`,
      render: () => (
        <Grid variant="2-1" gap="base">
          <GridItem>
            <Card className="p-4">
              <div className="text-xs font-semibold text-foreground">
                Main Content (2 cols on lg)
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Primary chart, table, or editor canvas.
              </p>
            </Card>
          </GridItem>
          <GridItem>
            <Card variant="secondary" className="p-4">
              <div className="text-xs font-semibold text-foreground">
                Aside (1 col on lg)
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Summary metrics or quick actions.
              </p>
            </Card>
          </GridItem>
        </Grid>
      ),
    },
    {
      id: "item-spans",
      title: "GridItem Spans",
      description:
        "Use the span prop on GridItem to stretch specific items across 2, 3, or full columns inside any grid preset.",
      layout: "padded",
      code: `<Grid variant="3up" gap="sm">
  <GridItem span="full">
    <Card variant="secondary" className="p-3 text-xs font-medium">
      span="full" — Full-width banner row
    </Card>
  </GridItem>
  <GridItem span={2}>
    <Card className="p-3 text-xs font-medium">
      span={2} — Two columns on sm+
    </Card>
  </GridItem>
  <GridItem span={1}>
    <Card className="p-3 text-xs font-medium">
      span={1} — Single column
    </Card>
  </GridItem>
</Grid>`,
      render: () => (
        <Grid variant="3up" gap="sm">
          <GridItem span="full">
            <Card variant="secondary" className="p-3 text-xs font-medium text-foreground">
              span=&quot;full&quot; — Full-width banner row
            </Card>
          </GridItem>
          <GridItem span={2}>
            <Card className="p-3 text-xs font-medium text-foreground">
              span=&#123;2&#125; — Two columns on sm+
            </Card>
          </GridItem>
          <GridItem span={1}>
            <Card className="p-3 text-xs font-medium text-foreground">
              span=&#123;1&#125; — Single column
            </Card>
          </GridItem>
        </Grid>
      ),
    },
    {
      id: "gap-scale",
      title: "Gap Scale",
      description:
        "Control spacing between tracks with the gap prop: none (0), sm (8px), base (16px), or lg (24px).",
      layout: "padded",
      code: `<div className="grid gap-4">
  <Grid variant="3up" gap="sm">
    <Card variant="recessed" className="p-2.5 text-center text-xs">gap="sm"</Card>
    <Card variant="recessed" className="p-2.5 text-center text-xs">gap="sm"</Card>
    <Card variant="recessed" className="p-2.5 text-center text-xs">gap="sm"</Card>
  </Grid>
  <Grid variant="3up" gap="lg">
    <Card variant="recessed" className="p-2.5 text-center text-xs">gap="lg"</Card>
    <Card variant="recessed" className="p-2.5 text-center text-xs">gap="lg"</Card>
    <Card variant="recessed" className="p-2.5 text-center text-xs">gap="lg"</Card>
  </Grid>
</div>`,
      render: () => (
        <div className="grid gap-4">
          <Grid variant="3up" gap="sm">
            <Card variant="recessed" className="p-2.5 text-center text-xs">
              gap=&quot;sm&quot;
            </Card>
            <Card variant="recessed" className="p-2.5 text-center text-xs">
              gap=&quot;sm&quot;
            </Card>
            <Card variant="recessed" className="p-2.5 text-center text-xs">
              gap=&quot;sm&quot;
            </Card>
          </Grid>
          <Grid variant="3up" gap="lg">
            <Card variant="recessed" className="p-2.5 text-center text-xs">
              gap=&quot;lg&quot;
            </Card>
            <Card variant="recessed" className="p-2.5 text-center text-xs">
              gap=&quot;lg&quot;
            </Card>
            <Card variant="recessed" className="p-2.5 text-center text-xs">
              gap=&quot;lg&quot;
            </Card>
          </Grid>
        </div>
      ),
    },
  ],
  exports: ["Grid", "GridItem", "gridVariants", "gridItemVariants"],
  api: [
    {
      name: "Grid",
      description: "Responsive CSS Grid container with predefined breakpoint column layouts.",
      props: [
        {
          name: "variant",
          type: '"default" | "2up" | "3up" | "4up" | "2-1" | "1-2"',
          default: '"2up"',
          description: "Responsive column template preset.",
        },
        {
          name: "gap",
          type: '"none" | "sm" | "base" | "lg"',
          default: '"base"',
          description: "Spacing between grid rows and columns.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the grid container.",
        },
      ],
    },
    {
      name: "GridItem",
      description: "Grid cell wrapper with min-w-0 overflow safety and optional column spans.",
      props: [
        {
          name: "span",
          type: '1 | 2 | 3 | "full"',
          default: "1",
          description: "Number of columns the item spans at matching responsive breakpoints.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the cell.",
        },
      ],
    },
  ],
  notes: [
    "Every GridItem includes `min-w-0` by default so wide children like code blocks, tables, or truncated text do not break CSS Grid tracks.",
    "Grid presets collapse to a single column on small viewports automatically, keeping DOM reading order aligned with visual order.",
    "Both Grid and GridItem forward refs to their underlying `<div>` elements and accept standard HTML div attributes.",
  ],
};

export default doc;

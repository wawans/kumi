import * as React from "react";
import {
  CheckCircleIcon,
  CloudIcon,
  DatabaseIcon,
  ShieldCheckIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { Flow } from "@/components/ui/flow";
import { Switch } from "@/components/ui/switch";

function InteractiveRequestFlowDemo() {
  const [fallbackDisabled, setFallbackDisabled] = React.useState(true);

  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-end gap-2 text-xs text-muted-foreground">
        <Switch
          id="flow-fallback-toggle"
          checked={!fallbackDisabled}
          onCheckedChange={(checked) => setFallbackDisabled(!checked)}
        />
        <label htmlFor="flow-fallback-toggle" className="cursor-pointer select-none">
          Enable fallback branch
        </label>
      </div>
      <div className="rounded-lg bg-elevated p-4 ring-1 ring-border">
        <Flow align="center">
          <Flow.Node>HTTP Trigger</Flow.Node>
          <Flow.Parallel>
            <Flow.List>
              <Flow.Node>Auth Check</Flow.Node>
              <Flow.Node>Rate Limit</Flow.Node>
            </Flow.List>
            <Flow.Node>Key-Value Cache</Flow.Node>
            <Flow.Node disabled={fallbackDisabled}>
              {fallbackDisabled ? "Fallback (disabled)" : "Fallback (active)"}
            </Flow.Node>
          </Flow.Parallel>
          <Flow.Node>Origin</Flow.Node>
        </Flow>
      </div>
    </div>
  );
}

function VerticalPipelineDemo() {
  return (
    <div className="flex justify-center rounded-lg bg-elevated p-4 ring-1 ring-border">
      <Flow orientation="vertical" align="center" className="w-auto">
        <Flow.Node>Deploy Commit</Flow.Node>
        <Flow.Parallel>
          <Flow.Node>Typecheck</Flow.Node>
          <Flow.Node>Registry Build</Flow.Node>
          <Flow.Node>Vite Bundle</Flow.Node>
        </Flow.Parallel>
        <Flow.Node>Publish Edge</Flow.Node>
      </Flow>
    </div>
  );
}

function RichAnchorFlowDemo() {
  return (
    <div className="rounded-lg bg-elevated p-4 ring-1 ring-border">
      <Flow align="start">
        <Flow.Node
          render={
            <li className="grid w-44 gap-1.5 rounded-lg bg-card p-3 text-xs shadow-xs ring-1 ring-border">
              <Flow.Anchor className="justify-between gap-2">
                <span className="flex items-center gap-1.5 font-semibold text-foreground">
                  <CloudIcon className="size-3.5 text-primary" aria-hidden />
                  Ingress
                </span>
                <Badge variant="success">TLS 1.3</Badge>
              </Flow.Anchor>
              <p className="text-[11px] text-muted-foreground">
                Terminates HTTPS and routes by hostname.
              </p>
            </li>
          }
        />

        <Flow.Parallel>
          <Flow.Node
            render={
              <li className="grid w-48 gap-1.5 rounded-lg bg-card p-3 text-xs shadow-xs ring-1 ring-border">
                <Flow.Anchor className="justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-semibold text-foreground">
                    <ShieldCheckIcon className="size-3.5 text-info-tint-foreground" aria-hidden />
                    Policy Engine
                  </span>
                  <Badge variant="outline">0.4ms</Badge>
                </Flow.Anchor>
                <p className="text-[11px] text-muted-foreground">
                  Verifies signed JWT claims and IP rules.
                </p>
              </li>
            }
          />
          <Flow.Node
            render={
              <li className="grid w-48 gap-1.5 rounded-lg bg-card p-3 text-xs shadow-xs ring-1 ring-border">
                <Flow.Anchor className="justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-semibold text-foreground">
                    <DatabaseIcon className="size-3.5 text-warning-tint-foreground" aria-hidden />
                    Cache Store
                  </span>
                  <Badge variant="outline">HIT 88%</Badge>
                </Flow.Anchor>
                <p className="text-[11px] text-muted-foreground">
                  Serves stale-while-revalidate edge entries.
                </p>
              </li>
            }
          />
        </Flow.Parallel>

        <Flow.Node
          render={
            <li className="grid w-40 gap-1.5 rounded-lg bg-card p-3 text-xs shadow-xs ring-1 ring-border">
              <Flow.Anchor type="end" className="gap-1.5 font-semibold text-foreground">
                <CheckCircleIcon className="size-3.5 text-success-tint-foreground" aria-hidden />
                Response
              </Flow.Anchor>
              <p className="text-[11px] text-muted-foreground">
                Streams compressed payload to client.
              </p>
            </li>
          }
        />
      </Flow>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "flow",
  usage: `import { Flow } from "@/components/ui/flow";

export function Example() {
  return (
    <Flow align="center">
      <Flow.Node>Trigger</Flow.Node>
      <Flow.Parallel>
        <Flow.Node>Validate</Flow.Node>
        <Flow.Node>Enrich</Flow.Node>
      </Flow.Parallel>
      <Flow.Node>Deliver</Flow.Node>
    </Flow>
  );
}`,
  hero: {
    description:
      "Directed workflow diagram with automatic Bézier SVG connectors, parallel fan-out/fan-in branches, nested sequences, disabled dimming, and drag-to-pan.",
    layout: "padded",
    expandable: true,
    code: `import * as React from "react";
import { Flow } from "@/components/ui/flow";
import { Switch } from "@/components/ui/switch";

export function RequestFlowDemo() {
  const [fallbackDisabled, setFallbackDisabled] = React.useState(true);

  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-end gap-2 text-xs text-muted-foreground">
        <Switch
          id="flow-fallback-toggle"
          checked={!fallbackDisabled}
          onCheckedChange={(checked) => setFallbackDisabled(!checked)}
        />
        <label htmlFor="flow-fallback-toggle">Enable fallback branch</label>
      </div>
      <div className="rounded-lg bg-elevated p-4 ring-1 ring-border">
        <Flow align="center">
          <Flow.Node>HTTP Trigger</Flow.Node>
          <Flow.Parallel>
            <Flow.List>
              <Flow.Node>Auth Check</Flow.Node>
              <Flow.Node>Rate Limit</Flow.Node>
            </Flow.List>
            <Flow.Node>Key-Value Cache</Flow.Node>
            <Flow.Node disabled={fallbackDisabled}>
              {fallbackDisabled ? "Fallback (disabled)" : "Fallback (active)"}
            </Flow.Node>
          </Flow.Parallel>
          <Flow.Node>Origin</Flow.Node>
        </Flow>
      </div>
    </div>
  );
}`,
    render: () => <InteractiveRequestFlowDemo />,
  },
  examples: [
    {
      id: "vertical-orientation",
      title: "Vertical Pipeline",
      description:
        "Set orientation=\"vertical\" to lay out stages top-to-bottom for release pipelines and build graphs.",
      layout: "padded",
      expandable: true,
      code: `<div className="flex justify-center rounded-lg bg-elevated p-4 ring-1 ring-border">
  <Flow orientation="vertical" align="center" className="w-auto">
    <Flow.Node>Deploy Commit</Flow.Node>
    <Flow.Parallel>
      <Flow.Node>Typecheck</Flow.Node>
      <Flow.Node>Registry Build</Flow.Node>
      <Flow.Node>Vite Bundle</Flow.Node>
    </Flow.Parallel>
    <Flow.Node>Publish Edge</Flow.Node>
  </Flow>
</div>`,
      render: () => <VerticalPipelineDemo />,
    },
    {
      id: "custom-nodes-and-anchors",
      title: "Custom Node Cards & Flow.Anchor",
      description:
        "Use the render prop on Flow.Node for multi-line cards and wrap the header row in Flow.Anchor so connectors align cleanly with the title.",
      layout: "padded",
      expandable: true,
      code: `import { CheckCircleIcon, CloudIcon, DatabaseIcon, ShieldCheckIcon } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Flow } from "@/components/ui/flow";

export function RichAnchorFlow() {
  return (
    <Flow align="start">
      <Flow.Node
        render={
          <li className="grid w-44 gap-1.5 rounded-lg bg-card p-3 text-xs shadow-xs ring-1 ring-border">
            <Flow.Anchor className="justify-between gap-2">
              <span className="flex items-center gap-1.5 font-semibold text-foreground">
                <CloudIcon className="size-3.5 text-primary" aria-hidden />
                Ingress
              </span>
              <Badge variant="success">TLS 1.3</Badge>
            </Flow.Anchor>
            <p className="text-[11px] text-muted-foreground">
              Terminates HTTPS and routes by hostname.
            </p>
          </li>
        }
      />
      <Flow.Parallel>
        <Flow.Node
          render={
            <li className="grid w-48 gap-1.5 rounded-lg bg-card p-3 text-xs shadow-xs ring-1 ring-border">
              <Flow.Anchor className="justify-between gap-2">
                <span className="flex items-center gap-1.5 font-semibold text-foreground">
                  <ShieldCheckIcon className="size-3.5 text-info-tint-foreground" aria-hidden />
                  Policy Engine
                </span>
                <Badge variant="outline">0.4ms</Badge>
              </Flow.Anchor>
              <p className="text-[11px] text-muted-foreground">
                Verifies signed JWT claims and IP rules.
              </p>
            </li>
          }
        />
        <Flow.Node
          render={
            <li className="grid w-48 gap-1.5 rounded-lg bg-card p-3 text-xs shadow-xs ring-1 ring-border">
              <Flow.Anchor className="justify-between gap-2">
                <span className="flex items-center gap-1.5 font-semibold text-foreground">
                  <DatabaseIcon className="size-3.5 text-warning-tint-foreground" aria-hidden />
                  Cache Store
                </span>
                <Badge variant="outline">HIT 88%</Badge>
              </Flow.Anchor>
              <p className="text-[11px] text-muted-foreground">
                Serves stale-while-revalidate edge entries.
              </p>
            </li>
          }
        />
      </Flow.Parallel>
      <Flow.Node
        render={
          <li className="grid w-40 gap-1.5 rounded-lg bg-card p-3 text-xs shadow-xs ring-1 ring-border">
            <Flow.Anchor type="end" className="gap-1.5 font-semibold text-foreground">
              <CheckCircleIcon className="size-3.5 text-success-tint-foreground" aria-hidden />
              Response
            </Flow.Anchor>
            <p className="text-[11px] text-muted-foreground">
              Streams compressed payload to client.
            </p>
          </li>
        }
      />
    </Flow>
  );
}`,
      render: () => <RichAnchorFlowDemo />,
    },
  ],
  exports: ["Flow", "FlowNode", "FlowParallel", "FlowList", "FlowAnchor"],
  api: [
    {
      name: "Flow",
      description:
        "Root diagram viewport with ResizeObserver-backed SVG edge layout and drag-to-pan scrolling when content overflows.",
      props: [
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          description:
            "Primary direction along which sequential steps flow and connectors curve.",
        },
        {
          name: "align",
          type: '"start" | "center"',
          default: '"start"',
          description:
            "Cross-axis alignment of nodes and parallel groups within sequential lists.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the scrollable viewport container.",
        },
      ],
    },
    {
      name: "Flow.Node",
      description:
        "Individual diagram step (also exported as FlowNode). Renders a semantic <li> card by default.",
      props: [
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description:
            "Reduces opacity on the node and dims all incoming and outgoing connector paths attached to it.",
        },
        {
          name: "render",
          type: "React.ReactElement<Record<string, unknown>>",
          description:
            "Replaces the default <li> surface with a custom element while preserving data-flow-slot and disabled attributes.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes applied to the node card.",
        },
      ],
    },
    {
      name: "Flow.Parallel",
      description:
        "Splits the sequence into concurrent branches (also exported as FlowParallel). Automatically fans out incoming edges and fans in outgoing edges.",
      props: [
        {
          name: "align",
          type: '"start" | "end"',
          default: '"start"',
          description:
            "Aligns branches toward the start or end edge of the parallel stack.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes applied to the inner branch list.",
        },
      ],
    },
    {
      name: "Flow.List",
      description:
        "Nested sequential chain (<ol>) placed inside a Flow.Parallel branch when one branch has multiple steps (also exported as FlowList).",
      props: [
        {
          name: "className",
          type: "string",
          description: "Additional classes applied to the nested <ol>.",
        },
      ],
    },
    {
      name: "Flow.Anchor",
      description:
        "Optional connector attachment target inside a Flow.Node (also exported as FlowAnchor) for aligning curves with a specific row or badge.",
      props: [
        {
          name: "type",
          type: '"start" | "end"',
          description:
            '"start" anchors outgoing curves, "end" anchors incoming curves, and omitting type anchors both.',
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes applied to the anchor wrapper.",
        },
      ],
    },
  ],
  notes: [
    "Flow uses semantic <ol>, <ul>, and <li> elements for the diagram hierarchy while marking the decorative connector <svg> with aria-hidden=\"true\" so screen readers follow the logical step order.",
    "Connectors recompute automatically via ResizeObserver whenever node dimensions, orientation, alignment, or container width change.",
    "When a diagram is wider or taller than its container, visitors can click and drag directly on the canvas to pan smoothly.",
    "Pass a custom <li> element to Flow.Node's render prop to preserve valid HTML list structure when building rich multi-line cards.",
  ],
};

export default doc;

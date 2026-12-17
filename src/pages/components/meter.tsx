import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Button } from "@/components/ui/button";
import { Meter } from "@/components/ui/meter";

function InteractiveMeterDemo() {
  const [usedGb, setUsedGb] = React.useState(68);
  const maxGb = 100;
  const variant =
    usedGb >= 90 ? "destructive" : usedGb >= 75 ? "warning" : "primary";

  return (
    <div className="grid w-full max-w-md gap-3.5">
      <Meter
        label="Workspace storage"
        value={usedGb}
        max={maxGb}
        variant={variant}
        customValue={`${usedGb} GB / ${maxGb} GB`}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button size="xs" onClick={() => setUsedGb(32)}>
          Normal (32%)
        </Button>
        <Button size="xs" onClick={() => setUsedGb(82)}>
          High (82%)
        </Button>
        <Button size="xs" onClick={() => setUsedGb(96)}>
          Critical (96%)
        </Button>
      </div>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "meter",
  usage: `import { Meter } from "@/components/ui/meter";

export function Example() {
  return <Meter label="Storage used" value={68} max={100} />;
}`,
  hero: {
    description:
      "Scalar gauge built on Base UI Meter for quotas, capacity, and utilization measurements with custom value formatting.",
    layout: "padded",
    code: `<div className="grid max-w-md gap-3.5">
  <Meter label="Bandwidth" value={42} max={100} variant="primary" />
  <Meter label="Cache hit ratio" value={94} max={100} variant="success" />
  <Meter label="API reads" value={56} max={100} variant="info" />
  <Meter label="Storage quota" value={84} max={100} variant="warning" />
  <Meter label="Seat capacity" value={98} max={100} variant="destructive" />
</div>`,
    render: () => (
      <div className="grid max-w-md gap-3.5">
        <Meter label="Bandwidth" value={42} max={100} variant="primary" />
        <Meter label="Cache hit ratio" value={94} max={100} variant="success" />
        <Meter label="API reads" value={56} max={100} variant="info" />
        <Meter label="Storage quota" value={84} max={100} variant="warning" />
        <Meter label="Seat capacity" value={98} max={100} variant="destructive" />
      </div>
    ),
  },
  examples: [
    {
      id: "custom-value-and-thresholds",
      title: "Custom Readout & Threshold Styling",
      description:
        "Use customValue to render units like gigabytes or seats instead of percentages, and adjust variant as utilization crosses thresholds.",
      code: `function InteractiveMeterDemo() {
  const [usedGb, setUsedGb] = React.useState(68);
  const maxGb = 100;
  const variant =
    usedGb >= 90 ? "destructive" : usedGb >= 75 ? "warning" : "primary";

  return (
    <div className="grid w-full max-w-md gap-3.5">
      <Meter
        label="Workspace storage"
        value={usedGb}
        max={maxGb}
        variant={variant}
        customValue={\`\${usedGb} GB / \${maxGb} GB\`}
      />
      <div className="flex flex-wrap gap-2">
        <Button size="xs" onClick={() => setUsedGb(32)}>Normal (32%)</Button>
        <Button size="xs" onClick={() => setUsedGb(82)}>High (82%)</Button>
        <Button size="xs" onClick={() => setUsedGb(96)}>Critical (96%)</Button>
      </div>
    </div>
  );
}`,
      render: () => <InteractiveMeterDemo />,
    },
    {
      id: "hidden-value",
      title: "Hidden Value Readout",
      description:
        "Pass showValue={false} when you want a labeled gauge bar without a trailing numeric readout, or omit label for a compact inline gauge.",
      layout: "padded",
      code: `<div className="grid max-w-md gap-4">
  <Meter label="Password strength" value={75} max={100} variant="success" showValue={false} />
  <Meter value={52} max={100} variant="info" aria-label="Memory usage" />
</div>`,
      render: () => (
        <div className="grid max-w-md gap-4">
          <Meter
            label="Password strength"
            value={75}
            max={100}
            variant="success"
            showValue={false}
          />
          <Meter value={52} max={100} variant="info" aria-label="Memory usage" />
        </div>
      ),
    },
  ],
  exports: ["Meter", "meterIndicatorVariants"],
  api: [
    {
      name: "Meter",
      description: "Gauge component wrapping @base-ui/react/meter Root, Label, Value, Track, and Indicator.",
      props: [
        {
          name: "value",
          type: "number",
          description: "Required current measurement value within [min, max].",
        },
        {
          name: "min",
          type: "number",
          default: "0",
          description: "Minimum numeric bound of the meter.",
        },
        {
          name: "max",
          type: "number",
          default: "100",
          description: "Maximum numeric bound of the meter.",
        },
        {
          name: "label",
          type: "React.ReactNode",
          description: "Optional heading shown above the meter track.",
        },
        {
          name: "showValue",
          type: "boolean",
          default: "true",
          description: "Displays the formatted value readout next to the label when label is provided.",
        },
        {
          name: "customValue",
          type: "React.ReactNode",
          description: "Replaces the default percentage readout with a custom label such as \"68 GB / 100 GB\".",
        },
        {
          name: "variant",
          type: '"primary" | "info" | "success" | "warning" | "destructive"',
          default: '"primary"',
          description: "Semantic fill color of the meter indicator bar.",
        },
        {
          name: "indicatorClassName",
          type: "string",
          description: "Optional class overrides merged onto the inner indicator bar.",
        },
      ],
    },
  ],
  notes: [
    "Meter uses `role=\"meter\"` via Base UI rather than `role=\"progressbar\"` — choose Meter for gauges, quotas, and scores, and Progress for active task completion.",
    "Always provide a visible `label` or an `aria-label` so screen readers announce what the gauge measures.",
    "The value readout uses `tabular-nums` so stacked meters in billing or usage cards align neatly on the right edge.",
    "When `customValue` is used with non-percentage units, consider also passing `aria-valuetext` (for example `\"68 of 100 gigabytes used\"`) for clear screen-reader announcements.",
  ],
};

export default doc;

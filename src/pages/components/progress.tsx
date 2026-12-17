import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

function InteractiveProgressDemo() {
  const [value, setValue] = React.useState(64);

  return (
    <div className="grid w-full max-w-md gap-3.5">
      <Progress
        label="Uploading release bundle"
        value={value}
        variant={value === 100 ? "success" : "primary"}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="xs"
          onClick={() => setValue((v) => Math.max(0, v - 15))}
          disabled={value <= 0}
        >
          -15%
        </Button>
        <Button
          size="xs"
          onClick={() => setValue((v) => Math.min(100, v + 15))}
          disabled={value >= 100}
        >
          +15%
        </Button>
        <Button size="xs" variant="outline" onClick={() => setValue(100)}>
          Complete
        </Button>
        <Button size="xs" variant="ghost" onClick={() => setValue(0)}>
          Reset
        </Button>
      </div>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "progress",
  usage: `import { Progress } from "@/components/ui/progress";

export function Example() {
  return <Progress label="Uploading" value={65} />;
}`,
  hero: {
    description:
      "Task completion bar built on Base UI Progress with an optional label/value header and five semantic indicator variants.",
    layout: "padded",
    code: `<div className="grid max-w-md gap-3.5">
  <Progress label="Deployment" value={72} variant="primary" />
  <Progress label="Build" value={100} variant="success" />
  <Progress label="Syncing assets" value={48} variant="info" />
  <Progress label="Quota" value={90} variant="warning" />
  <Progress label="Error budget" value={35} variant="destructive" />
</div>`,
    render: () => (
      <div className="grid max-w-md gap-3.5">
        <Progress label="Deployment" value={72} variant="primary" />
        <Progress label="Build" value={100} variant="success" />
        <Progress label="Syncing assets" value={48} variant="info" />
        <Progress label="Quota" value={90} variant="warning" />
        <Progress label="Error budget" value={35} variant="destructive" />
      </div>
    ),
  },
  examples: [
    {
      id: "interactive",
      title: "Live Progress Updates",
      description:
        "Indicator widths animate smoothly as value updates, and the variant can switch to success once the task finishes.",
      code: `function InteractiveProgressDemo() {
  const [value, setValue] = React.useState(64);

  return (
    <div className="grid w-full max-w-md gap-3.5">
      <Progress
        label="Uploading release bundle"
        value={value}
        variant={value === 100 ? "success" : "primary"}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button size="xs" onClick={() => setValue((v) => Math.max(0, v - 15))}>-15%</Button>
        <Button size="xs" onClick={() => setValue((v) => Math.min(100, v + 15))}>+15%</Button>
        <Button size="xs" variant="outline" onClick={() => setValue(100)}>Complete</Button>
      </div>
    </div>
  );
}`,
      render: () => <InteractiveProgressDemo />,
    },
    {
      id: "bar-only-and-indeterminate",
      title: "Track-Only & Custom Bounds",
      description:
        "Omit label for a compact inline bar (pass aria-label for screen readers), or set custom min and max ranges.",
      layout: "padded",
      code: `<div className="grid max-w-md gap-4">
  <Progress value={40} aria-label="Profile setup progress" />
  <Progress label="Step 3 of 5" value={3} min={0} max={5} variant="info" />
  <Progress
    label="Preparing archive"
    value={null}
    indicatorClassName="w-1/3 animate-pulse"
  />
</div>`,
      render: () => (
        <div className="grid max-w-md gap-4">
          <Progress value={40} aria-label="Profile setup progress" />
          <Progress label="Step 3 of 5" value={3} min={0} max={5} variant="info" />
          <Progress
            label="Preparing archive"
            value={null}
            indicatorClassName="w-1/3 animate-pulse"
          />
        </div>
      ),
    },
  ],
  exports: ["Progress", "progressIndicatorVariants"],
  api: [
    {
      name: "Progress",
      description: "Progress bar wrapping @base-ui/react/progress Root, Label, Value, Track, and Indicator.",
      props: [
        {
          name: "value",
          type: "number | null",
          description: "Current completion value between min and max, or null for an indeterminate task.",
        },
        {
          name: "min",
          type: "number",
          default: "0",
          description: "Minimum numeric bound of the progress range.",
        },
        {
          name: "max",
          type: "number",
          default: "100",
          description: "Maximum numeric bound of the progress range.",
        },
        {
          name: "label",
          type: "React.ReactNode",
          description: "Optional label rendered above the track alongside the formatted percentage value.",
        },
        {
          name: "variant",
          type: '"primary" | "info" | "success" | "warning" | "destructive"',
          default: '"primary"',
          description: "Semantic fill color of the progress indicator bar.",
        },
        {
          name: "indicatorClassName",
          type: "string",
          description: "Additional classes merged onto the inner indicator bar.",
        },
        {
          name: "format",
          type: "Intl.NumberFormatOptions",
          description: "Number formatting options forwarded to Base UI Progress for the formatted value text.",
        },
      ],
    },
  ],
  notes: [
    "Base UI manages `role=\"progressbar\"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and `aria-labelledby` automatically.",
    "When omitting the visible `label` prop, always pass `aria-label` so screen readers can announce what is progressing.",
    "Use `Progress` for tasks moving toward completion (uploads, builds, setup steps); use `Meter` for static measurements within a known range (storage, memory, quota usage).",
    "Passing `value={null}` places Base UI Progress into its indeterminate state without setting `aria-valuenow`.",
  ],
};

export default doc;

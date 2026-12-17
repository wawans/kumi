import * as React from "react";
import {
  CheckCircleIcon,
  ClockIcon,
  LockSimpleIcon,
  SparkleIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";

const doc: ComponentDoc = {
  slug: "badge",
  usage: `import { Badge } from "@/components/ui/badge";

export function Example() {
  return <Badge variant="success">Active</Badge>;
}`,
  hero: {
    description:
      "Compact label for statuses, categories, and release tags with filled tint and status-dot appearances.",
    code: `<div className="flex flex-wrap items-center gap-2">
  <Badge variant="default">Default</Badge>
  <Badge variant="secondary">Secondary</Badge>
  <Badge variant="neutral">Neutral</Badge>
  <Badge variant="outline">Outline</Badge>
  <Badge variant="beta">Beta</Badge>
  <Badge variant="info">Info</Badge>
  <Badge variant="success">Success</Badge>
  <Badge variant="warning">Warning</Badge>
  <Badge variant="danger">Danger</Badge>
  <Badge variant="destructive">Destructive</Badge>
</div>`,
    render: () => (
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Badge variant="default">Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="neutral">Neutral</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="beta">Beta</Badge>
        <Badge variant="info">Info</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="danger">Danger</Badge>
        <Badge variant="destructive">Destructive</Badge>
      </div>
    ),
  },
  examples: [
    {
      id: "dot-appearance",
      title: "Status Dot Appearance",
      description:
        "Use appearance=\"dot\" to pair a crisp card-bordered pill with a colored indicator dot for live service states.",
      code: `<div className="flex flex-wrap items-center gap-2">
  <Badge appearance="dot" variant="success">Operational</Badge>
  <Badge appearance="dot" variant="info">Deploying</Badge>
  <Badge appearance="dot" variant="warning">Degraded</Badge>
  <Badge appearance="dot" variant="error">Outage</Badge>
  <Badge appearance="dot" variant="neutral">Paused</Badge>
</div>`,
      render: () => (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge appearance="dot" variant="success">
            Operational
          </Badge>
          <Badge appearance="dot" variant="info">
            Deploying
          </Badge>
          <Badge appearance="dot" variant="warning">
            Degraded
          </Badge>
          <Badge appearance="dot" variant="error">
            Outage
          </Badge>
          <Badge appearance="dot" variant="neutral">
            Paused
          </Badge>
        </div>
      ),
    },
    {
      id: "with-icons",
      title: "Leading Icons",
      description:
        "Pass a Phosphor icon to the icon prop when extra visual cues help scan dense tables or headers.",
      code: `<div className="flex flex-wrap items-center gap-2">
  <Badge variant="success" icon={<CheckCircleIcon weight="fill" aria-hidden />}>
    Verified
  </Badge>
  <Badge variant="beta" icon={<SparkleIcon weight="fill" aria-hidden />}>
    Preview
  </Badge>
  <Badge variant="warning" icon={<ClockIcon aria-hidden />}>
    Expires in 3d
  </Badge>
  <Badge variant="outline" icon={<LockSimpleIcon aria-hidden />}>
    Private
  </Badge>
</div>`,
      render: () => (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge
            variant="success"
            icon={<CheckCircleIcon weight="fill" aria-hidden />}
          >
            Verified
          </Badge>
          <Badge
            variant="beta"
            icon={<SparkleIcon weight="fill" aria-hidden />}
          >
            Preview
          </Badge>
          <Badge variant="warning" icon={<ClockIcon aria-hidden />}>
            Expires in 3d
          </Badge>
          <Badge variant="outline" icon={<LockSimpleIcon aria-hidden />}>
            Private
          </Badge>
        </div>
      ),
    },
  ],
  exports: ["Badge", "badgeVariants"],
  api: [
    {
      name: "Badge",
      description: "Inline status pill rendered as a span with token-driven variants.",
      props: [
        {
          name: "variant",
          type: '"default" | "secondary" | "neutral" | "outline" | "beta" | "destructive" | "info" | "success" | "warning" | "danger" | "error"',
          default: '"secondary"',
          description: "Color treatment for the filled surface or the indicator dot.",
        },
        {
          name: "appearance",
          type: '"filled" | "dot"',
          default: '"filled"',
          description: "Filled renders a colored pill; dot renders a neutral bordered pill with a colored status dot.",
        },
        {
          name: "icon",
          type: "React.ReactNode",
          description: "Optional leading icon rendered before children (ignored when appearance=\"dot\").",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the badge span.",
        },
      ],
    },
  ],
  notes: [
    "Badge defaults to `variant=\"secondary\"` rather than solid primary so dense tables stay calm and readable.",
    "Both `danger` and `error` render the soft destructive tint fill, while `destructive` renders the high-contrast solid destructive fill.",
    "When `appearance=\"dot\"` is selected, the colored indicator dot is marked `aria-hidden` and any `icon` prop is ignored so the label remains clean.",
    "Keep badge copy concise (one or two words) and do not rely on color alone to communicate critical state.",
  ],
};

export default doc;

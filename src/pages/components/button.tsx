import * as React from "react";
import {
  ArrowRightIcon,
  ArrowsClockwiseIcon,
  DownloadSimpleIcon,
  PlusIcon,
  TrashIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Button } from "@/components/ui/button";

function LoadingDemo() {
  const [saving, setSaving] = React.useState(false);

  const handleSave = () => {
    setSaving(true);
    window.setTimeout(() => setSaving(false), 1200);
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button
        variant="primary"
        loading={saving}
        icon={<DownloadSimpleIcon aria-hidden />}
        onClick={handleSave}
      >
        {saving ? "Saving…" : "Save changes"}
      </Button>
      <Button variant="secondary" loading>
        Syncing
      </Button>
      <Button variant="secondary" disabled>
        Disabled
      </Button>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "button",
  usage: `import { Button } from "@/components/ui/button";

export function Example() {
  return <Button variant="primary">Save changes</Button>;
}`,
  hero: {
    description:
      "Trigger actions with primary, semantic, subtle, and destructive emphasis levels.",
    code: `import { PlusIcon, TrashIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

export function ButtonShowcase() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button variant="primary" icon={<PlusIcon aria-hidden />}>
        Create project
      </Button>
      <Button variant="secondary">Cancel</Button>
      <Button variant="outline">Export</Button>
      <Button variant="ghost">Learn more</Button>
      <Button variant="destructive" icon={<TrashIcon aria-hidden />}>
        Delete
      </Button>
    </div>
  );
}`,
    render: () => (
      <div className="flex flex-wrap items-center gap-2.5">
        <Button variant="primary" icon={<PlusIcon aria-hidden />}>
          Create project
        </Button>
        <Button variant="secondary">Cancel</Button>
        <Button variant="outline">Export</Button>
        <Button variant="ghost">Learn more</Button>
        <Button variant="destructive" icon={<TrashIcon aria-hidden />}>
          Delete
        </Button>
      </div>
    ),
  },
  examples: [
    {
      id: "variants",
      title: "Variants",
      description:
        "All nine button variants covering emphasis levels and semantic feedback.",
      code: `<div className="flex flex-wrap items-center gap-2.5">
  <Button variant="primary">Primary</Button>
  <Button variant="secondary">Secondary</Button>
  <Button variant="outline">Outline</Button>
  <Button variant="ghost">Ghost</Button>
  <Button variant="info">Info</Button>
  <Button variant="success">Success</Button>
  <Button variant="warning">Warning</Button>
  <Button variant="destructive">Destructive</Button>
  <Button variant="secondary-destructive">Secondary Destructive</Button>
</div>`,
      render: () => (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="info">Info</Button>
          <Button variant="success">Success</Button>
          <Button variant="warning">Warning</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="secondary-destructive">Secondary Destructive</Button>
        </div>
      ),
    },
    {
      id: "sizes-and-shapes",
      title: "Sizes & Icon Shapes",
      description:
        "Use xs, sm, base, or lg heights, and pair square or circle shapes with icon-only actions.",
      code: `<div className="flex flex-wrap items-center gap-2.5">
  <Button size="xs">Extra small</Button>
  <Button size="sm">Small</Button>
  <Button size="base">Base</Button>
  <Button size="lg">Large</Button>
  <Button shape="square" size="sm" aria-label="Add item">
    <PlusIcon aria-hidden />
  </Button>
  <Button shape="circle" variant="primary" aria-label="Refresh">
    <ArrowsClockwiseIcon aria-hidden />
  </Button>
</div>`,
      render: () => (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <Button size="xs">Extra small</Button>
          <Button size="sm">Small</Button>
          <Button size="base">Base</Button>
          <Button size="lg">Large</Button>
          <Button shape="square" size="sm" aria-label="Add item">
            <PlusIcon aria-hidden />
          </Button>
          <Button shape="circle" variant="primary" aria-label="Refresh">
            <ArrowsClockwiseIcon aria-hidden />
          </Button>
        </div>
      ),
    },
    {
      id: "loading-and-disabled",
      title: "Loading & Disabled States",
      description:
        "Setting loading replaces the leading icon with a spinner and disables clicks automatically.",
      code: `function LoadingDemo() {
  const [saving, setSaving] = React.useState(false);

  const handleSave = () => {
    setSaving(true);
    window.setTimeout(() => setSaving(false), 1200);
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button
        variant="primary"
        loading={saving}
        icon={<DownloadSimpleIcon aria-hidden />}
        onClick={handleSave}
      >
        {saving ? "Saving…" : "Save changes"}
      </Button>
      <Button variant="secondary" loading>
        Syncing
      </Button>
      <Button variant="secondary" disabled>
        Disabled
      </Button>
    </div>
  );
}`,
      render: () => <LoadingDemo />,
    },
    {
      id: "render-as-link",
      title: "Render as Link",
      description:
        "Use Base UI's render prop to style a native anchor with button appearance without nesting interactive elements.",
      code: `<Button
  variant="outline"
  render={<a href="#sizes-and-shapes" />}
>
  Jump to sizes
  <ArrowRightIcon aria-hidden />
</Button>`,
      render: () => (
        <Button
          variant="outline"
          render={<a href="#sizes-and-shapes" />}
        >
          Jump to sizes
          <ArrowRightIcon aria-hidden />
        </Button>
      ),
    },
  ],
  exports: ["Button", "buttonVariants"],
  api: [
    {
      name: "Button",
      description: "Built on Base UI Button with Kumi bevel and flat surface variants.",
      props: [
        {
          name: "variant",
          type: '"primary" | "secondary" | "info" | "success" | "warning" | "ghost" | "destructive" | "secondary-destructive" | "outline"',
          default: '"secondary"',
          description: "Visual emphasis and semantic color style.",
        },
        {
          name: "size",
          type: '"xs" | "sm" | "base" | "lg"',
          default: '"base"',
          description: "Controls button height, horizontal padding, and text size.",
        },
        {
          name: "shape",
          type: '"base" | "square" | "circle"',
          default: '"base"',
          description: "Use square or circle for equal-width icon-only buttons.",
        },
        {
          name: "loading",
          type: "boolean",
          default: "false",
          description: "Replaces the leading icon with a spinning indicator and disables interaction.",
        },
        {
          name: "icon",
          type: "React.ReactNode",
          description: "Optional icon rendered before children when not loading.",
        },
        {
          name: "type",
          type: '"button" | "submit" | "reset"',
          default: '"button"',
          description: "Native button type; omitted automatically when rendering a custom element.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Prevents user interaction and reduces opacity.",
        },
        {
          name: "render",
          type: "React.ReactElement | ((props, state) => React.ReactElement)",
          description: "Base UI render prop for replacing the root element (for example, an anchor link).",
        },
        {
          name: "nativeButton",
          type: "boolean",
          description: "Overrides Base UI native-button semantics. Defaults to false when render is provided.",
        },
      ],
    },
  ],
  notes: [
    "Button defaults to type=\"button\" so placing it inside a form will not trigger accidental submissions.",
    "Always provide an aria-label on icon-only buttons (shape=\"square\" or shape=\"circle\") and mark decorative icons with aria-hidden.",
    "When passing a custom element via the render prop (such as <a href=\"...\" />), Button automatically sets nativeButton={false} and omits type.",
    "Solid emphasis variants (primary, info, success, warning, destructive) use CSS color-mix tokens that adapt cleanly across light and dark themes.",
  ],
};

export default doc;

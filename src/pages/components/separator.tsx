import type { ComponentDoc } from "@/components/types";
import { Separator } from "@/components/ui/separator";

const doc: ComponentDoc = {
  slug: "separator",
  usage: `import { Separator } from "@/components/ui/separator";

export function Example() {
  return (
    <div className="grid gap-3">
      <div>Section A</div>
      <Separator />
      <div>Section B</div>
    </div>
  );
}`,
  hero: {
    description:
      "Accessible visual divider built on Base UI Separator, supporting horizontal and vertical orientations.",
    layout: "default",
    code: `<div className="w-full max-w-sm rounded-lg bg-card p-4 ring-1 ring-border">
  <div className="space-y-1">
    <h4 className="text-sm font-semibold text-foreground">Workspace Settings</h4>
    <p className="text-xs text-muted-foreground">
      Manage regions, billing alerts, and member permissions.
    </p>
  </div>
  <Separator className="my-3" />
  <div className="flex h-4 items-center gap-3 text-xs text-muted-foreground">
    <span>General</span>
    <Separator orientation="vertical" />
    <span>Security</span>
    <Separator orientation="vertical" />
    <span>Audit Log</span>
  </div>
</div>`,
    render: () => (
      <div className="w-full max-w-sm rounded-lg bg-card p-4 ring-1 ring-border">
        <div className="space-y-1">
          <h4 className="text-sm font-semibold text-foreground">Workspace Settings</h4>
          <p className="text-xs text-muted-foreground">
            Manage regions, billing alerts, and member permissions.
          </p>
        </div>
        <Separator className="my-3" />
        <div className="flex h-4 items-center gap-3 text-xs text-muted-foreground">
          <span>General</span>
          <Separator orientation="vertical" />
          <span>Security</span>
          <Separator orientation="vertical" />
          <span>Audit Log</span>
        </div>
      </div>
    ),
  },
  examples: [
    {
      id: "vertical-inline",
      title: "Vertical Inline Dividers",
      description:
        "Pair orientation=\"vertical\" with a fixed height or self-stretch container to divide inline metadata or toolbar groups.",
      layout: "default",
      code: `<div className="flex items-center gap-3 text-xs">
  <span className="font-medium text-foreground">Region: us-east-1</span>
  <Separator orientation="vertical" className="h-3.5" />
  <span className="text-muted-foreground">3 nodes active</span>
  <Separator orientation="vertical" className="h-3.5" />
  <span className="text-muted-foreground">99.98% uptime</span>
</div>`,
      render: () => (
        <div className="flex items-center gap-3 text-xs">
          <span className="font-medium text-foreground">Region: us-east-1</span>
          <Separator orientation="vertical" className="h-3.5" />
          <span className="text-muted-foreground">3 nodes active</span>
          <Separator orientation="vertical" className="h-3.5" />
          <span className="text-muted-foreground">99.98% uptime</span>
        </div>
      ),
    },
    {
      id: "labeled-divider",
      title: "With Centered Label",
      description:
        "Combine two flex-1 horizontal separators around text to create a labeled divider inside forms or authentication flows.",
      layout: "default",
      code: `<div className="flex w-full max-w-sm items-center gap-3">
  <Separator className="flex-1" />
  <span className="text-[11px] font-medium text-muted-foreground uppercase">
    Or continue with
  </span>
  <Separator className="flex-1" />
</div>`,
      render: () => (
        <div className="flex w-full max-w-sm items-center gap-3">
          <Separator className="flex-1" />
          <span className="text-[11px] font-medium text-muted-foreground uppercase">
            Or continue with
          </span>
          <Separator className="flex-1" />
        </div>
      ),
    },
  ],
  exports: ["Separator"],
  api: [
    {
      name: "Separator",
      description: "Wraps @base-ui/react/separator with 1px semantic border styling.",
      props: [
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          description: "Axis of the divider; updates aria-orientation and dimensions.",
        },
        {
          name: "render",
          type: "React.ReactElement | ((props, state) => React.ReactElement)",
          description: "Base UI render prop to replace the underlying element (e.g. <hr />).",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the separator element.",
        },
      ],
    },
  ],
  notes: [
    "Built on `@base-ui/react/separator`, which automatically sets `role=\"separator\"` and `aria-orientation` for assistive technologies.",
    "When using `orientation=\"vertical\"` inside a flex row, ensure the parent has an explicit height or set a height class like `h-4` on the separator.",
    "Pass `aria-hidden=\"true\"` if the separator is purely decorative and should not be announced by screen readers.",
    "Supports Base UI's `render` prop if you need to emit a semantic `<hr />` element instead of the default `<div>`.",
  ],
};

export default doc;

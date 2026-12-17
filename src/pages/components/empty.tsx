import * as React from "react";
import {
  KeyIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  TrayIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/empty";

const doc: ComponentDoc = {
  slug: "empty",
  usage: `import { TrayIcon } from "@phosphor-icons/react";
import { Empty } from "@/components/ui/empty";
import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <Empty
      icon={<TrayIcon aria-hidden />}
      title="No deployments yet"
      description="Deployments will appear here once you push your first release."
    >
      <Button size="sm" variant="primary">Create deployment</Button>
    </Empty>
  );
}`,
  hero: {
    description:
      "Centered empty-state container with an icon badge, title, concise guidance copy, and an optional primary call to action.",
    layout: "padded",
    code: `<Empty
  icon={<TrayIcon aria-hidden />}
  title="No deployments yet"
  description="Deployments will appear here once you connect a repository or push your first release."
>
  <Button size="sm" variant="primary" icon={<PlusIcon aria-hidden />}>
    Create deployment
  </Button>
</Empty>`,
    render: () => (
      <Empty
        icon={<TrayIcon aria-hidden />}
        title="No deployments yet"
        description="Deployments will appear here once you connect a repository or push your first release."
      >
        <Button size="sm" variant="primary" icon={<PlusIcon aria-hidden />}>
          Create deployment
        </Button>
      </Empty>
    ),
  },
  examples: [
    {
      id: "search-no-results",
      title: "Filtered Search Empty State",
      description:
        "Offer a quick reset action when a search query or filter matches zero items.",
      layout: "padded",
      code: `<Empty
  icon={<MagnifyingGlassIcon aria-hidden />}
  title='No results for "billing-v3"'
  description="Try checking for typos or clearing active filters to view all projects."
>
  <div className="flex flex-wrap items-center justify-center gap-2">
    <Button size="sm" variant="secondary">Clear search</Button>
    <Button size="sm" variant="ghost">Reset filters</Button>
  </div>
</Empty>`,
      render: () => (
        <Empty
          icon={<MagnifyingGlassIcon aria-hidden />}
          title='No results for "billing-v3"'
          description="Try checking for typos or clearing active filters to view all projects."
        >
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button size="sm" variant="secondary">
              Clear search
            </Button>
            <Button size="sm" variant="ghost">
              Reset filters
            </Button>
          </div>
        </Empty>
      ),
    },
    {
      id: "minimal-and-frameless",
      title: "Minimal & Frameless Composition",
      description:
        "Omit actions for passive states, or strip the outer ring with className=\"ring-0\" when embedding Empty inside a Card or Table cell.",
      layout: "padded",
      code: `<div className="grid gap-4 sm:grid-cols-2">
  <Empty
    icon={<KeyIcon aria-hidden />}
    title="No active tokens"
    description="Revoked tokens are hidden automatically after 30 days."
  />
  <div className="rounded-lg bg-card ring-1 ring-border">
    <Empty
      className="rounded-none ring-0"
      title="Nothing scheduled"
      description="Upcoming maintenance windows will be posted here."
    />
  </div>
</div>`,
      render: () => (
        <div className="grid gap-4 sm:grid-cols-2">
          <Empty
            icon={<KeyIcon aria-hidden />}
            title="No active tokens"
            description="Revoked tokens are hidden automatically after 30 days."
          />
          <div className="rounded-lg bg-card ring-1 ring-border">
            <Empty
              className="rounded-none ring-0"
              title="Nothing scheduled"
              description="Upcoming maintenance windows will be posted here."
            />
          </div>
        </div>
      ),
    },
  ],
  exports: ["Empty"],
  api: [
    {
      name: "Empty",
      description: "Centered empty-state layout container rendered as a <div>.",
      props: [
        {
          name: "icon",
          type: "React.ReactNode",
          description: "Optional Phosphor icon rendered inside a 40px circular muted badge.",
        },
        {
          name: "title",
          type: "React.ReactNode",
          description: "Short primary heading explaining the empty state.",
        },
        {
          name: "description",
          type: "React.ReactNode",
          description: "One- or two-sentence explanation constrained to a comfortable reading width.",
        },
        {
          name: "children",
          type: "React.ReactNode",
          description: "Optional action button or button group rendered below the description.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the container (for example, ring-0 inside a table).",
        },
      ],
    },
  ],
  notes: [
    "Mark the Phosphor icon passed to `icon` with `aria-hidden` since the title already communicates the state in text.",
    "Every slot (`icon`, `title`, `description`, `children`) is optional and omitted cleanly from the DOM when undefined.",
    "When placing Empty inside a `TableCell` or `LayerCard.Primary`, pass `className=\"rounded-none ring-0\"` to avoid double borders.",
  ],
};

export default doc;

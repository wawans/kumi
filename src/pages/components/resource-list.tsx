import * as React from "react";
import { DatabaseIcon, PlusIcon, TrayIcon, WebhooksLogoIcon } from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import {
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  Breadcrumbs,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ClipboardText } from "@/components/ui/clipboard-text";
import { Empty } from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationButton,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Progress } from "@/components/ui/progress";
import {
  ResourceList,
  ResourceListAside,
  ResourceListContent,
  ResourceListFooter,
  ResourceListHeader,
  ResourceListToolbar,
} from "@/components/ui/resource-list";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const storeNamespaces = [
  {
    id: "ns-1",
    name: "production-sessions",
    keys: 142810,
    size: "48.2 MB",
    status: "Active" as const,
    updated: "4m ago",
  },
  {
    id: "ns-2",
    name: "feature-flags",
    keys: 318,
    size: "124 KB",
    status: "Active" as const,
    updated: "19m ago",
  },
  {
    id: "ns-3",
    name: "rate-limit-buckets",
    keys: 89402,
    size: "19.7 MB",
    status: "Active" as const,
    updated: "1h ago",
  },
  {
    id: "ns-4",
    name: "staging-cache",
    keys: 5120,
    size: "3.1 MB",
    status: "Idle" as const,
    updated: "2d ago",
  },
];

const webhooks = [
  {
    id: "wh-1",
    endpoint: "https://hooks.acme.dev/billing",
    events: "invoice.paid, charge.failed",
    status: "Healthy" as const,
    delivery: "99.9%",
  },
  {
    id: "wh-2",
    endpoint: "https://hooks.acme.dev/deployments",
    events: "deploy.started, deploy.finished",
    status: "Healthy" as const,
    delivery: "100%",
  },
  {
    id: "wh-3",
    endpoint: "https://staging.acme.dev/alerts",
    events: "quota.warning",
    status: "Retrying" as const,
    delivery: "94.2%",
  },
];

function FullResourceListDemo() {
  const [query, setQuery] = React.useState("");
  const [page, setPage] = React.useState(1);

  const filtered = storeNamespaces.filter((ns) =>
    ns.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <ResourceList>
      <ResourceListHeader
        icon={<DatabaseIcon aria-hidden />}
        title="Key-Value Namespaces"
        description="Global, low-latency key-value data stores replicated across edge regions."
        actions={
          <Button variant="primary" size="sm" icon={<PlusIcon aria-hidden />}>
            Create namespace
          </Button>
        }
      />

      <ResourceListToolbar>
        <div className="w-full max-w-xs">
          <Input
            size="sm"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter namespaces…"
            aria-label="Filter namespaces"
          />
        </div>
        <span className="text-xs text-muted-foreground">
          {filtered.length} of {storeNamespaces.length} namespaces
        </span>
      </ResourceListToolbar>

      <ResourceListContent>
        <Table density="compact">
          <TableHeader>
            <TableRow>
              <TableHead>Namespace</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Keys</TableHead>
              <TableHead className="text-right">Storage</TableHead>
              <TableHead className="text-right">Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length > 0 ? (
              filtered.map((ns) => (
                <TableRow key={ns.id}>
                  <TableCell className="font-mono text-xs font-medium">
                    {ns.name}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={ns.status === "Active" ? "success" : "default"}
                    >
                      {ns.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right text-xs">
                    {ns.keys.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right text-xs">
                    {ns.size}
                  </TableCell>
                  <TableCell className="text-right text-xs text-muted-foreground">
                    {ns.updated}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={5}
                  className="py-6 text-center text-xs text-muted-foreground"
                >
                  No namespaces match &ldquo;{query}&rdquo;.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </ResourceListContent>

      <ResourceListAside>
        <Card variant="secondary" className="grid gap-2 p-4">
          <h3 className="text-xs font-semibold text-foreground">
            Usage Example
          </h3>
          <ClipboardText
            text={`await env.STORE.put("session:42", payload, {\n  expirationTtl: 3600,\n});`}
          />
        </Card>
        <Card className="grid gap-1.5 p-4">
          <h3 className="text-xs font-semibold text-foreground">
            Quota Summary
          </h3>
          <p className="text-xs text-muted-foreground">
            71.1 MB / 1 GB used across 4 active namespaces.
          </p>
          <Progress value={7} variant="info" className="mt-1" />
        </Card>
      </ResourceListAside>

      <ResourceListFooter>
        <span>Showing {filtered.length} items</span>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationButton isActive={page === 1} onClick={() => setPage(1)}>
                1
              </PaginationButton>
            </PaginationItem>
            <PaginationItem>
              <PaginationButton isActive={page === 2} onClick={() => setPage(2)}>
                2
              </PaginationButton>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext
                disabled={page >= 2}
                onClick={() => setPage((p) => Math.min(2, p + 1))}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </ResourceListFooter>
    </ResourceList>
  );
}

function SingleColumnResourceListDemo() {
  const [statusFilter, setStatusFilter] = React.useState<"all" | "Healthy" | "Retrying">("all");
  const visible =
    statusFilter === "all"
      ? webhooks
      : webhooks.filter((item) => item.status === statusFilter);

  return (
    <ResourceList>
      <ResourceListHeader
        icon={<WebhooksLogoIcon aria-hidden />}
        breadcrumbs={
          <Breadcrumbs>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#settings" onClick={(e) => e.preventDefault()}>
                  Settings
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Webhooks</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumbs>
        }
        title="Webhooks"
        description="Deliver signed HTTP notifications when workspace events occur."
        actions={
          <Button size="sm" variant="primary" icon={<PlusIcon aria-hidden />}>
            Add endpoint
          </Button>
        }
      />

      <ResourceListToolbar>
        <div className="flex items-center gap-1.5">
          {(["all", "Healthy", "Retrying"] as const).map((status) => (
            <Button
              key={status}
              size="xs"
              variant={statusFilter === status ? "primary" : "secondary"}
              onClick={() => setStatusFilter(status)}
            >
              {status === "all" ? "All" : status}
            </Button>
          ))}
        </div>
        <span className="text-xs text-muted-foreground">
          {visible.length} endpoints
        </span>
      </ResourceListToolbar>

      <ResourceListContent>
        <Table density="compact">
          <TableHeader>
            <TableRow>
              <TableHead>Endpoint URL</TableHead>
              <TableHead>Subscribed Events</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Delivery (24h)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map((wh) => (
              <TableRow key={wh.id}>
                <TableCell className="font-mono text-xs">{wh.endpoint}</TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {wh.events}
                </TableCell>
                <TableCell>
                  <Badge variant={wh.status === "Healthy" ? "success" : "warning"}>
                    {wh.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right text-xs tabular-nums">
                  {wh.delivery}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ResourceListContent>
    </ResourceList>
  );
}

const doc: ComponentDoc = {
  slug: "resource-list",
  usage: `import { DatabaseIcon, PlusIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
  ResourceList,
  ResourceListContent,
  ResourceListFooter,
  ResourceListHeader,
  ResourceListToolbar,
} from "@/components/ui/resource-list";

export function Example() {
  return (
    <ResourceList>
      <ResourceListHeader
        icon={<DatabaseIcon aria-hidden />}
        title="Databases"
        description="Managed relational databases replicated close to your users."
        actions={<Button variant="primary" size="sm" icon={<PlusIcon aria-hidden />}>Create</Button>}
      />
      <ResourceListToolbar>{/* Search and filters */}</ResourceListToolbar>
      <ResourceListContent>{/* Table or cards */}</ResourceListContent>
      <ResourceListFooter>{/* Pagination */}</ResourceListFooter>
    </ResourceList>
  );
}`,
  hero: {
    description:
      "Composable resource index page block combining header, filter toolbar, primary data table, optional sticky summary aside, and pagination footer.",
    layout: "padded",
    expandable: true,
    code: `import * as React from "react";
import { DatabaseIcon, PlusIcon } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ClipboardText } from "@/components/ui/clipboard-text";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationButton,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Progress } from "@/components/ui/progress";
import {
  ResourceList,
  ResourceListAside,
  ResourceListContent,
  ResourceListFooter,
  ResourceListHeader,
  ResourceListToolbar,
} from "@/components/ui/resource-list";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function NamespacesResourceList() {
  const [query, setQuery] = React.useState("");
  const [page, setPage] = React.useState(1);

  return (
    <ResourceList>
      <ResourceListHeader
        icon={<DatabaseIcon aria-hidden />}
        title="Key-Value Namespaces"
        description="Global, low-latency key-value data stores replicated across edge regions."
        actions={
          <Button variant="primary" size="sm" icon={<PlusIcon aria-hidden />}>
            Create namespace
          </Button>
        }
      />

      <ResourceListToolbar>
        <div className="w-full max-w-xs">
          <Input
            size="sm"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter namespaces…"
          />
        </div>
        <span className="text-xs text-muted-foreground">4 namespaces</span>
      </ResourceListToolbar>

      <ResourceListContent>
        <Table density="compact">
          {/* TableHeader + TableBody */}
        </Table>
      </ResourceListContent>

      <ResourceListAside>
        <Card variant="secondary" className="grid gap-2 p-4">
          <h3 className="text-xs font-semibold text-foreground">Usage Example</h3>
          <ClipboardText text={\`await env.STORE.put("session:42", payload);\`} />
        </Card>
        <Card className="grid gap-1.5 p-4">
          <h3 className="text-xs font-semibold text-foreground">Quota Summary</h3>
          <p className="text-xs text-muted-foreground">71.1 MB / 1 GB used.</p>
          <Progress value={7} variant="info" className="mt-1" />
        </Card>
      </ResourceListAside>

      <ResourceListFooter>
        <span>Showing 4 items</span>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious disabled={page <= 1} onClick={() => setPage(1)} />
            </PaginationItem>
            <PaginationItem>
              <PaginationButton isActive={page === 1} onClick={() => setPage(1)}>1</PaginationButton>
            </PaginationItem>
            <PaginationItem>
              <PaginationButton isActive={page === 2} onClick={() => setPage(2)}>2</PaginationButton>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext disabled={page >= 2} onClick={() => setPage(2)} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </ResourceListFooter>
    </ResourceList>
  );
}`,
    render: () => <FullResourceListDemo />,
  },
  examples: [
    {
      id: "single-column-layout",
      title: "Full-Width Layout Without Aside",
      description:
        "When ResourceListAside is omitted, ResourceList automatically keeps a single full-width grid column with optional header breadcrumbs.",
      layout: "padded",
      expandable: true,
      code: `<ResourceList>
  <ResourceListHeader
    icon={<WebhooksLogoIcon aria-hidden />}
    breadcrumbs={<Breadcrumbs>{/* ... */}</Breadcrumbs>}
    title="Webhooks"
    description="Deliver signed HTTP notifications when workspace events occur."
    actions={<Button size="sm" variant="primary">Add endpoint</Button>}
  />
  <ResourceListToolbar>{/* Status filter pills */}</ResourceListToolbar>
  <ResourceListContent>
    <Table density="compact">{/* Endpoints table */}</Table>
  </ResourceListContent>
</ResourceList>`,
      render: () => <SingleColumnResourceListDemo />,
    },
    {
      id: "empty-resource-list",
      title: "Empty First-Run State",
      description:
        "Pair ResourceListContent with Empty when a user has not created any resources yet.",
      layout: "padded",
      code: `<ResourceList>
  <ResourceListHeader
    icon={<DatabaseIcon aria-hidden />}
    title="Object Buckets"
    description="Zero-egress object storage for static assets, backups, and media."
    actions={<Button size="sm" variant="primary" icon={<PlusIcon aria-hidden />}>Create bucket</Button>}
  />
  <ResourceListContent>
    <Empty
      icon={<TrayIcon aria-hidden />}
      title="No buckets yet"
      description="Create your first storage bucket to start uploading objects."
    >
      <Button size="sm" variant="primary">Create bucket</Button>
    </Empty>
  </ResourceListContent>
</ResourceList>`,
      render: () => (
        <ResourceList>
          <ResourceListHeader
            icon={<DatabaseIcon aria-hidden />}
            title="Object Buckets"
            description="Zero-egress object storage for static assets, backups, and media."
            actions={
              <Button
                size="sm"
                variant="primary"
                icon={<PlusIcon aria-hidden />}
              >
                Create bucket
              </Button>
            }
          />
          <ResourceListContent>
            <Empty
              icon={<TrayIcon aria-hidden />}
              title="No buckets yet"
              description="Create your first storage bucket to start uploading objects."
            >
              <Button size="sm" variant="primary">
                Create bucket
              </Button>
            </Empty>
          </ResourceListContent>
        </ResourceList>
      ),
    },
  ],
  exports: [
    "ResourceList",
    "ResourceListHeader",
    "ResourceListToolbar",
    "ResourceListContent",
    "ResourceListAside",
    "ResourceListFooter",
  ],
  api: [
    {
      name: "ResourceList",
      description:
        "Root <section> CSS grid that stays single-column by default and switches to a 2-column (1fr / 20rem) layout at lg whenever a ResourceListAside child is present.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the root <section>.",
        },
      ],
    },
    {
      name: "ResourceListHeader",
      description:
        "Full-width <header> spanning all grid columns, with optional breadcrumbs, leading icon badge, title, description, actions, and bottom hairline divider.",
      props: [
        {
          name: "icon",
          type: "React.ReactNode",
          description:
            "Leading icon rendered inside an elevated 36px rounded square beside the title.",
        },
        {
          name: "title",
          type: "React.ReactNode",
          description: "Primary <h1> heading text or custom node.",
        },
        {
          name: "description",
          type: "React.ReactNode",
          description: "Supporting subtitle rendered beneath the title.",
        },
        {
          name: "breadcrumbs",
          type: "React.ReactNode",
          description: "Optional Breadcrumbs strip displayed above the title row.",
        },
        {
          name: "actions",
          type: "React.ReactNode",
          description: "Right-aligned primary or secondary action buttons.",
        },
        {
          name: "bordered",
          type: "boolean",
          default: "true",
          description:
            "Renders a hairline Separator below the header when true.",
        },
        {
          name: "children",
          type: "React.ReactNode",
          description:
            "Optional custom content rendered inside the header above the bottom separator.",
        },
      ],
    },
    {
      name: "ResourceListToolbar",
      description:
        "Wrapping flex row placed in the primary column for search inputs, filters, and item counts.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the toolbar <div>.",
        },
      ],
    },
    {
      name: "ResourceListContent",
      description:
        "Primary column slot (min-w-0) designed to hold tables, card stacks, or Empty states without causing grid overflow.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the content <div>.",
        },
      ],
    },
    {
      name: "ResourceListAside",
      description:
        "Optional sticky <aside> rendered in the second column on large screens (spans toolbar, content, and footer rows).",
      props: [
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the <aside>.",
        },
      ],
    },
    {
      name: "ResourceListFooter",
      description:
        "Semantic <footer> row in the primary column for item counts and Pagination controls.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the <footer>.",
        },
      ],
    },
  ],
  notes: [
    "ResourceList uses CSS :has() (has-[>[data-slot=resource-list-aside]]) to activate the two-column layout automatically with zero prop configuration.",
    "Semantic HTML landmarks (<section>, <header>, <aside>, and <footer>) give keyboard and screen-reader users clear region navigation across dense list views.",
    "ResourceListContent applies min-w-0 so horizontally scrollable tables inside the primary column never push the sticky aside off-screen.",
    "Use the Expand preview button on dense ResourceList demos to inspect the desktop two-column sticky aside breakpoint at full width.",
  ],
};

export default doc;

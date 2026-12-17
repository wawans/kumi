import * as React from "react";
import {
  DotsThreeIcon,
  PencilSimpleIcon,
  PlusIcon,
  TrashIcon,
  TrayIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Empty } from "@/components/ui/empty";
import { LayerCard } from "@/components/ui/layer-card";
import { Link } from "@/components/ui/link";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const selectableRoutes = [
  {
    id: "r1",
    pattern: "api.acme.com/v1/*",
    service: "api-gateway",
    status: "Active" as const,
    requests: 942100,
  },
  {
    id: "r2",
    pattern: "auth.acme.com/*",
    service: "auth-service",
    status: "Active" as const,
    requests: 384210,
  },
  {
    id: "r3",
    pattern: "hooks.acme.com/billing",
    service: "billing-webhooks",
    status: "Paused" as const,
    requests: 12940,
  },
  {
    id: "r4",
    pattern: "cdn.acme.com/assets/*",
    service: "media-proxy",
    status: "Active" as const,
    requests: 2150400,
  },
];

function SelectableTableDemo() {
  const [selectedIds, setSelectedIds] = React.useState<string[]>(["r1", "r2"]);

  const allSelected = selectedIds.length === selectableRoutes.length;
  const someSelected = selectedIds.length > 0 && !allSelected;

  const toggleAll = () => {
    setSelectedIds(allSelected ? [] : selectableRoutes.map((r) => r.id));
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Compact density with row selection and footer totals</span>
        <span>
          {selectedIds.length} of {selectableRoutes.length} selected
        </span>
      </div>
      <Table density="compact">
        <TableHeader>
          <TableRow>
            <TableHead>
              <Checkbox
                checked={allSelected}
                indeterminate={someSelected}
                onCheckedChange={toggleAll}
                aria-label="Select all routes"
              />
            </TableHead>
            <TableHead>Route pattern</TableHead>
            <TableHead>Service</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Requests</TableHead>
            <TableHead className="w-10" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {selectableRoutes.map((route) => {
            const selected = selectedIds.includes(route.id);
            return (
              <TableRow
                key={route.id}
                data-state={selected ? "selected" : undefined}
              >
                <TableCell>
                  <Checkbox
                    checked={selected}
                    onCheckedChange={() => toggleRow(route.id)}
                    aria-label={`Select ${route.pattern}`}
                  />
                </TableCell>
                <TableCell className="font-mono text-xs">
                  {route.pattern}
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {route.service}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={route.status === "Active" ? "success" : "outline"}
                  >
                    {route.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right text-xs">
                  {route.requests.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <Button
                          variant="ghost"
                          size="xs"
                          shape="square"
                          aria-label={`Actions for ${route.pattern}`}
                        >
                          <DotsThreeIcon aria-hidden />
                        </Button>
                      }
                    />
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <PencilSimpleIcon aria-hidden />
                        Edit route
                      </DropdownMenuItem>
                      <DropdownMenuItem variant="danger">
                        <TrashIcon aria-hidden />
                        Remove
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={4} className="text-xs text-muted-foreground">
              Total ({selectableRoutes.length} routes)
            </TableCell>
            <TableCell className="text-right text-xs">
              {selectableRoutes
                .reduce((sum, r) => sum + r.requests, 0)
                .toLocaleString()}
            </TableCell>
            <TableCell />
          </TableRow>
        </TableFooter>
        <TableCaption>
          Check rows to highlight them with data-state="selected".
        </TableCaption>
      </Table>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "table",
  usage: `import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

export function Example() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Service</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>api-gateway</TableCell>
          <TableCell>Active</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`,
  hero: {
    description:
      "Data table wrapped in a horizontally scrollable card surface with hairline borders, tabular numerals, and default or compact row density.",
    layout: "padded",
    code: `<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Service</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Region</TableHead>
      <TableHead className="text-right">Requests (24h)</TableHead>
      <TableHead className="text-right">Avg Latency</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell className="font-mono text-xs">api-gateway</TableCell>
      <TableCell><Badge variant="success">Live</Badge></TableCell>
      <TableCell className="text-muted-foreground">Global</TableCell>
      <TableCell className="text-right">1,420,810</TableCell>
      <TableCell className="text-right">18 ms</TableCell>
    </TableRow>
    <TableRow>
      <TableCell className="font-mono text-xs">auth-service</TableCell>
      <TableCell><Badge variant="success">Live</Badge></TableCell>
      <TableCell className="text-muted-foreground">US East · EU West</TableCell>
      <TableCell className="text-right">384,210</TableCell>
      <TableCell className="text-right">9 ms</TableCell>
    </TableRow>
    <TableRow>
      <TableCell className="font-mono text-xs">billing-webhooks</TableCell>
      <TableCell><Badge variant="warning">Degraded</Badge></TableCell>
      <TableCell className="text-muted-foreground">US East</TableCell>
      <TableCell className="text-right">12,940</TableCell>
      <TableCell className="text-right">142 ms</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
    render: () => (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Service</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Region</TableHead>
            <TableHead className="text-right">Requests (24h)</TableHead>
            <TableHead className="text-right">Avg Latency</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-mono text-xs">api-gateway</TableCell>
            <TableCell>
              <Badge variant="success">Live</Badge>
            </TableCell>
            <TableCell className="text-muted-foreground">Global</TableCell>
            <TableCell className="text-right">1,420,810</TableCell>
            <TableCell className="text-right">18 ms</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-mono text-xs">auth-service</TableCell>
            <TableCell>
              <Badge variant="success">Live</Badge>
            </TableCell>
            <TableCell className="text-muted-foreground">
              US East · EU West
            </TableCell>
            <TableCell className="text-right">384,210</TableCell>
            <TableCell className="text-right">9 ms</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-mono text-xs">
              billing-webhooks
            </TableCell>
            <TableCell>
              <Badge variant="warning">Degraded</Badge>
            </TableCell>
            <TableCell className="text-muted-foreground">US East</TableCell>
            <TableCell className="text-right">12,940</TableCell>
            <TableCell className="text-right">142 ms</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    ),
  },
  examples: [
    {
      id: "selectable-compact",
      title: "Compact Density, Selection & Footer",
      description:
        "Use density=\"compact\" for denser listings, mark checked rows with data-state=\"selected\", and summarize numeric columns in TableFooter.",
      layout: "padded",
      code: `function SelectableTableDemo() {
  const [selectedIds, setSelectedIds] = React.useState<string[]>(["r1", "r2"]);
  const allSelected = selectedIds.length === selectableRoutes.length;
  const someSelected = selectedIds.length > 0 && !allSelected;

  return (
    <Table density="compact">
      <TableHeader>
        <TableRow>
          <TableHead>
            <Checkbox
              checked={allSelected}
              indeterminate={someSelected}
              onCheckedChange={() =>
                setSelectedIds(allSelected ? [] : selectableRoutes.map((r) => r.id))
              }
              aria-label="Select all routes"
            />
          </TableHead>
          <TableHead>Route pattern</TableHead>
          <TableHead>Service</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Requests</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {selectableRoutes.map((route) => {
          const selected = selectedIds.includes(route.id);
          return (
            <TableRow key={route.id} data-state={selected ? "selected" : undefined}>
              <TableCell>
                <Checkbox
                  checked={selected}
                  onCheckedChange={() =>
                    setSelectedIds((prev) =>
                      prev.includes(route.id)
                        ? prev.filter((id) => id !== route.id)
                        : [...prev, route.id],
                    )
                  }
                  aria-label={\`Select \${route.pattern}\`}
                />
              </TableCell>
              <TableCell className="font-mono text-xs">{route.pattern}</TableCell>
              <TableCell>{route.service}</TableCell>
              <TableCell><Badge variant={route.status === "Active" ? "success" : "outline"}>{route.status}</Badge></TableCell>
              <TableCell className="text-right">{route.requests.toLocaleString()}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}`,
      render: () => <SelectableTableDemo />,
    },
    {
      id: "inside-layer-card",
      title: "Composed Inside LayerCard",
      description:
        "Pass containerClassName=\"rounded-none ring-0\" to let a table sit flush inside LayerCard.Primary with a shared header and footer strip.",
      layout: "padded",
      code: `<LayerCard>
  <LayerCard.Secondary className="justify-between">
    <span className="flex items-center gap-2 text-foreground">
      Custom Domains
      <Badge variant="outline">2 active</Badge>
    </span>
    <Button size="xs" icon={<PlusIcon aria-hidden />}>
      Add domain
    </Button>
  </LayerCard.Secondary>
  <LayerCard.Primary className="gap-0 p-0">
    <Table density="compact" containerClassName="rounded-none ring-0">
      <TableHeader>
        <TableRow>
          <TableHead>Domain</TableHead>
          <TableHead>Certificate</TableHead>
          <TableHead className="text-right">Updated</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-mono text-xs">api.acme.com</TableCell>
          <TableCell><Badge variant="success">Active</Badge></TableCell>
          <TableCell className="text-right text-xs text-muted-foreground">2h ago</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-mono text-xs">staging.acme.com</TableCell>
          <TableCell><Badge variant="info">Pending verification</Badge></TableCell>
          <TableCell className="text-right text-xs text-muted-foreground">14m ago</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </LayerCard.Primary>
  <LayerCard.Secondary className="justify-between text-xs font-normal">
    <span>Automatic TLS renewal enabled</span>
    <Link href="#empty-state">View certificates</Link>
  </LayerCard.Secondary>
</LayerCard>`,
      render: () => (
        <LayerCard>
          <LayerCard.Secondary className="justify-between">
            <span className="flex items-center gap-2 text-foreground">
              Custom Domains
              <Badge variant="outline">2 active</Badge>
            </span>
            <Button size="xs" icon={<PlusIcon aria-hidden />}>
              Add domain
            </Button>
          </LayerCard.Secondary>
          <LayerCard.Primary className="gap-0 p-0">
            <Table density="compact" containerClassName="rounded-none ring-0">
              <TableHeader>
                <TableRow>
                  <TableHead>Domain</TableHead>
                  <TableHead>Certificate</TableHead>
                  <TableHead className="text-right">Updated</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-mono text-xs">
                    api.acme.com
                  </TableCell>
                  <TableCell>
                    <Badge variant="success">Active</Badge>
                  </TableCell>
                  <TableCell className="text-right text-xs text-muted-foreground">
                    2h ago
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-mono text-xs">
                    staging.acme.com
                  </TableCell>
                  <TableCell>
                    <Badge variant="info">Pending verification</Badge>
                  </TableCell>
                  <TableCell className="text-right text-xs text-muted-foreground">
                    14m ago
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </LayerCard.Primary>
          <LayerCard.Secondary className="justify-between text-xs font-normal">
            <span>Automatic TLS renewal enabled</span>
            <Link href="#empty-state">View certificates</Link>
          </LayerCard.Secondary>
        </LayerCard>
      ),
    },
    {
      id: "empty-state",
      title: "Empty State Row",
      description:
        "Span an Empty state across all columns when a filter or new account has no records yet.",
      layout: "padded",
      code: `<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Bucket</TableHead>
      <TableHead>Objects</TableHead>
      <TableHead className="text-right">Size</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={3} className="p-0">
        <Empty
          className="rounded-none bg-transparent ring-0"
          icon={<TrayIcon aria-hidden />}
          title="No storage buckets yet"
          description="Create a bucket to upload files and static assets."
        >
          <Button size="sm" variant="primary">Create bucket</Button>
        </Empty>
      </TableCell>
    </TableRow>
  </TableBody>
</Table>`,
      render: () => (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Bucket</TableHead>
              <TableHead>Objects</TableHead>
              <TableHead className="text-right">Size</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={3} className="p-0">
                <Empty
                  className="rounded-none bg-transparent ring-0"
                  icon={<TrayIcon aria-hidden />}
                  title="No storage buckets yet"
                  description="Create a bucket to upload files and static assets."
                >
                  <Button size="sm" variant="primary">
                    Create bucket
                  </Button>
                </Empty>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      ),
    },
  ],
  exports: [
    "Table",
    "TableHeader",
    "TableBody",
    "TableFooter",
    "TableRow",
    "TableHead",
    "TableCell",
    "TableCaption",
    "tableVariants",
  ],
  api: [
    {
      name: "Table",
      description: "Scrollable card wrapper and native <table> element with row density variants.",
      props: [
        {
          name: "density",
          type: '"default" | "compact"',
          default: '"default"',
          description: "Controls cell horizontal and vertical padding across TableHead and TableCell.",
        },
        {
          name: "containerClassName",
          type: "string",
          description: "Classes merged onto the outer scrollable card wrapper (for example, rounded-none ring-0 inside a card).",
        },
        {
          name: "className",
          type: "string",
          description: "Classes merged directly onto the <table> element.",
        },
      ],
    },
    {
      name: "TableHeader / TableBody / TableFooter",
      description: "Semantic table section wrappers (<thead>, <tbody>, <tfoot>) with hairline row dividers.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Optional class overrides for background or border treatment.",
        },
      ],
    },
    {
      name: "TableRow / TableHead / TableCell / TableCaption",
      description: "Row, header cell, body cell (with tabular-nums), and caption primitives.",
      props: [
        {
          name: "data-state",
          type: '"selected"',
          description: "Apply on TableRow to tint the row with the semantic accent selection background.",
        },
        {
          name: "colSpan",
          type: "number",
          description: "Standard HTML attribute on TableCell / TableHead for spanning columns in footers or empty states.",
        },
      ],
    },
  ],
  notes: [
    "TableCell enables `tabular-nums` automatically so right-aligned counts, timestamps, and metrics align vertically.",
    "TableHead and TableCell detect nested `[role=checkbox]` controls and tighten checkbox column width and padding automatically.",
    "Wrap overflow-prone tables with the built-in scrollable container; on narrow viewports users can scroll horizontally without breaking page layout.",
    "Use TableCaption or an `aria-label` on Table so screen readers identify the dataset before navigating cells.",
  ],
};

export default doc;

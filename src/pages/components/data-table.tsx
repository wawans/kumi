import * as React from "react";
import {
  ArrowCounterClockwiseIcon,
  ArrowsClockwiseIcon,
  PauseIcon,
  PlusIcon,
  TrashIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DataTable,
  DataTableColumnHeader,
  type DataTableColumnDef,
} from "@/components/ui/data-table";

type DeploymentStatus = "Live" | "Degraded" | "Deploying" | "Paused";

interface Deployment {
  id: string;
  service: string;
  version: string;
  status: DeploymentStatus;
  region: string;
  requests24h: number;
  latencyMs: number;
  updated: string;
}

const initialDeployments: Deployment[] = [
  {
    id: "dep-01",
    service: "api-gateway",
    version: "v4.12.0",
    status: "Live",
    region: "Global",
    requests24h: 1420810,
    latencyMs: 18,
    updated: "4m ago",
  },
  {
    id: "dep-02",
    service: "auth-service",
    version: "v2.8.3",
    status: "Live",
    region: "US East · EU West",
    requests24h: 384210,
    latencyMs: 9,
    updated: "12m ago",
  },
  {
    id: "dep-03",
    service: "billing-webhooks",
    version: "v1.19.2",
    status: "Degraded",
    region: "US East",
    requests24h: 12940,
    latencyMs: 142,
    updated: "28m ago",
  },
  {
    id: "dep-04",
    service: "edge-router",
    version: "v6.0.1",
    status: "Deploying",
    region: "Global",
    requests24h: 2980450,
    latencyMs: 11,
    updated: "1m ago",
  },
  {
    id: "dep-05",
    service: "search-indexer",
    version: "v3.4.0",
    status: "Live",
    region: "EU West",
    requests24h: 94120,
    latencyMs: 34,
    updated: "46m ago",
  },
  {
    id: "dep-06",
    service: "media-proxy",
    version: "v2.3.7",
    status: "Live",
    region: "Global",
    requests24h: 2150400,
    latencyMs: 22,
    updated: "1h ago",
  },
  {
    id: "dep-07",
    service: "usage-aggregator",
    version: "v1.11.4",
    status: "Paused",
    region: "US West",
    requests24h: 4820,
    latencyMs: 67,
    updated: "3h ago",
  },
  {
    id: "dep-08",
    service: "notification-worker",
    version: "v5.2.1",
    status: "Live",
    region: "US East · AP South",
    requests24h: 178900,
    latencyMs: 29,
    updated: "2h ago",
  },
  {
    id: "dep-09",
    service: "audit-log-ingest",
    version: "v2.0.9",
    status: "Degraded",
    region: "EU Central",
    requests24h: 615300,
    latencyMs: 186,
    updated: "19m ago",
  },
  {
    id: "dep-10",
    service: "feature-flag-edge",
    version: "v3.9.0",
    status: "Live",
    region: "Global",
    requests24h: 4120900,
    latencyMs: 6,
    updated: "9m ago",
  },
  {
    id: "dep-11",
    service: "pdf-renderer",
    version: "v1.5.2",
    status: "Paused",
    region: "US West",
    requests24h: 9320,
    latencyMs: 245,
    updated: "5h ago",
  },
  {
    id: "dep-12",
    service: "realtime-broker",
    version: "v4.1.0",
    status: "Deploying",
    region: "US East · EU West",
    requests24h: 823100,
    latencyMs: 15,
    updated: "2m ago",
  },
];

const statusBadgeVariant: Record<
  DeploymentStatus,
  "success" | "warning" | "info" | "neutral"
> = {
  Live: "success",
  Degraded: "warning",
  Deploying: "info",
  Paused: "neutral",
};

const statusOptions = [
  { label: "Live", value: "Live" },
  { label: "Degraded", value: "Degraded" },
  { label: "Deploying", value: "Deploying" },
  { label: "Paused", value: "Paused" },
];

const deploymentColumns: DataTableColumnDef<Deployment>[] = [
  {
    accessorKey: "service",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Service" />
    ),
    meta: { label: "Service" },
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <span className="font-mono text-xs font-medium text-foreground">
          {row.original.service}
        </span>
        <span className="font-mono text-xs text-muted-foreground">
          {row.original.version}
        </span>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
    meta: { label: "Status" },
    cell: ({ row }) => (
      <Badge
        appearance="dot"
        variant={statusBadgeVariant[row.original.status]}
      >
        {row.original.status}
      </Badge>
    ),
  },
  {
    accessorKey: "region",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Region" />
    ),
    meta: { label: "Region", cellClassName: "text-xs text-muted-foreground" },
  },
  {
    accessorKey: "requests24h",
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Requests (24h)"
        align="right"
      />
    ),
    meta: {
      label: "Requests (24h)",
      headerClassName: "text-right",
      cellClassName: "text-right text-xs",
    },
    cell: ({ row }) => row.original.requests24h.toLocaleString(),
  },
  {
    accessorKey: "latencyMs",
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Avg Latency"
        align="right"
      />
    ),
    meta: {
      label: "Avg Latency",
      headerClassName: "text-right",
      cellClassName: "text-right text-xs",
    },
    cell: ({ row }) => `${row.original.latencyMs} ms`,
  },
  {
    accessorKey: "updated",
    header: "Updated",
    enableSorting: false,
    meta: {
      label: "Updated",
      headerClassName: "text-right",
      cellClassName: "text-right text-xs text-muted-foreground",
    },
  },
];

function DeploymentsHeroDemo() {
  const [rows, setRows] = React.useState<Deployment[]>(initialDeployments);
  const [lastAction, setLastAction] = React.useState<string | null>(null);

  const updateSelectedStatus = (
    selected: Deployment[],
    nextStatus: DeploymentStatus,
    actionLabel: string,
    clearSelection: () => void,
  ) => {
    const ids = new Set(selected.map((item) => item.id));
    setRows((prev) =>
      prev.map((item) =>
        ids.has(item.id)
          ? { ...item, status: nextStatus, updated: "just now" }
          : item,
      ),
    );
    setLastAction(`${actionLabel} ${selected.length} service(s).`);
    clearSelection();
  };

  const handleDeploy = () => {
    const nextIndex = rows.length + 1;
    const nextDeployment: Deployment = {
      id: `dep-${String(nextIndex).padStart(2, "0")}`,
      service: `worker-edge-${nextIndex}`,
      version: "v1.0.0",
      status: "Deploying",
      region: "Global",
      requests24h: 0,
      latencyMs: 12,
      updated: "just now",
    };
    setRows((prev) => [nextDeployment, ...prev]);
    setLastAction(`Queued deployment for ${nextDeployment.service}.`);
  };

  return (
    <div className="grid gap-2.5">
      <DataTable
        data={rows}
        columns={deploymentColumns}
        getRowId={(row) => row.id}
        searchable
        searchPlaceholder="Search services or regions…"
        facetedFilter={{
          columnId: "status",
          title: "Status",
          options: statusOptions,
        }}
        enableColumnVisibility
        enableRowSelection
        pageSize={6}
        pageSizeOptions={[6, 10, 20]}
        aria-label="Service deployments"
        toolbarActions={
          <Button
            variant="primary"
            size="sm"
            icon={<PlusIcon aria-hidden />}
            onClick={handleDeploy}
          >
            Deploy
          </Button>
        }
        bulkActions={(selected, clearSelection) => (
          <>
            <Button
              variant="secondary"
              size="xs"
              icon={<ArrowsClockwiseIcon aria-hidden />}
              onClick={() =>
                updateSelectedStatus(
                  selected,
                  "Deploying",
                  "Redeployed",
                  clearSelection,
                )
              }
            >
              Redeploy
            </Button>
            <Button
              variant="secondary"
              size="xs"
              icon={<PauseIcon aria-hidden />}
              onClick={() =>
                updateSelectedStatus(
                  selected,
                  "Paused",
                  "Paused",
                  clearSelection,
                )
              }
            >
              Pause
            </Button>
          </>
        )}
      />
      {lastAction && (
        <p className="text-xs text-muted-foreground" role="status">
          {lastAction}
        </p>
      )}
    </div>
  );
}

interface QuotaRow {
  id: string;
  resource: string;
  used: string;
  limit: string;
  utilization: number;
}

const quotaRows: QuotaRow[] = [
  { id: "q1", resource: "Edge Workers", used: "42", limit: "100", utilization: 42 },
  { id: "q2", resource: "KV Namespaces", used: "18", limit: "50", utilization: 36 },
  { id: "q3", resource: "R2 Buckets", used: "9", limit: "25", utilization: 36 },
  { id: "q4", resource: "Cron Triggers", used: "27", limit: "30", utilization: 90 },
];

const quotaColumns: DataTableColumnDef<QuotaRow>[] = [
  {
    accessorKey: "resource",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Resource" />
    ),
    meta: { cellClassName: "font-medium" },
  },
  {
    accessorKey: "used",
    header: "Used",
    enableSorting: false,
    meta: { headerClassName: "text-right", cellClassName: "text-right text-xs" },
  },
  {
    accessorKey: "limit",
    header: "Limit",
    enableSorting: false,
    meta: {
      headerClassName: "text-right",
      cellClassName: "text-right text-xs text-muted-foreground",
    },
  },
  {
    accessorKey: "utilization",
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Utilization"
        align="right"
      />
    ),
    meta: { headerClassName: "text-right", cellClassName: "text-right text-xs" },
    cell: ({ row }) => (
      <Badge variant={row.original.utilization >= 85 ? "warning" : "neutral"}>
        {row.original.utilization}%
      </Badge>
    ),
  },
];

function CompactNoChromeDemo() {
  return (
    <DataTable
      data={quotaRows}
      columns={quotaColumns}
      getRowId={(row) => row.id}
      density="compact"
      enablePagination={false}
      aria-label="Workspace quota summary"
    />
  );
}

function FacetedSelectionDemo() {
  const [items, setItems] = React.useState<Deployment[]>(
    initialDeployments.slice(0, 6),
  );

  return (
    <DataTable
      data={items}
      columns={deploymentColumns.slice(0, 4)}
      getRowId={(row) => row.id}
      density="compact"
      facetedFilter={{
        columnId: "status",
        title: "Status",
        options: statusOptions,
      }}
      enableRowSelection
      enablePagination={false}
      aria-label="Selectable services"
      bulkActions={(selected, clearSelection) => (
        <>
          <Button
            variant="secondary"
            size="xs"
            icon={<ArrowCounterClockwiseIcon aria-hidden />}
            onClick={() => {
              const ids = new Set(selected.map((s) => s.id));
              setItems((prev) =>
                prev.map((item) =>
                  ids.has(item.id) ? { ...item, status: "Live" } : item,
                ),
              );
              clearSelection();
            }}
          >
            Mark Live
          </Button>
          <Button
            variant="secondary-destructive"
            size="xs"
            icon={<TrashIcon aria-hidden />}
            onClick={() => {
              const ids = new Set(selected.map((s) => s.id));
              setItems((prev) => prev.filter((item) => !ids.has(item.id)));
              clearSelection();
            }}
          >
            Remove
          </Button>
        </>
      )}
    />
  );
}

const doc: ComponentDoc = {
  slug: "data-table",
  usage: `import {
  DataTable,
  DataTableColumnHeader,
  type DataTableColumnDef,
} from "@/components/ui/data-table";

interface Service {
  id: string;
  name: string;
  status: string;
}

const columns: DataTableColumnDef<Service>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Service" />
    ),
  },
  { accessorKey: "status", header: "Status" },
];

export function Example({ data }: { data: Service[] }) {
  return (
    <DataTable
      data={data}
      columns={columns}
      getRowId={(row) => row.id}
      searchable
    />
  );
}`,
  hero: {
    description:
      "Enterprise data table powered by TanStack Table v9 with search, multi-select faceted filtering, sortable headers, column visibility toggles, row selection with contextual bulk actions, and compact pagination.",
    layout: "padded",
    expandable: true,
    code: `import * as React from "react";
import { ArrowsClockwiseIcon, PauseIcon, PlusIcon } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DataTable,
  DataTableColumnHeader,
  type DataTableColumnDef,
} from "@/components/ui/data-table";

const columns: DataTableColumnDef<Deployment>[] = [
  {
    accessorKey: "service",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Service" />
    ),
    meta: { label: "Service" },
  },
  {
    accessorKey: "status",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
    meta: { label: "Status" },
    cell: ({ row }) => (
      <Badge appearance="dot" variant={statusBadgeVariant[row.original.status]}>
        {row.original.status}
      </Badge>
    ),
  },
  {
    accessorKey: "region",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Region" />
    ),
    meta: { label: "Region" },
  },
  {
    accessorKey: "latencyMs",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Avg Latency" align="right" />
    ),
    meta: { label: "Avg Latency", headerClassName: "text-right", cellClassName: "text-right" },
    cell: ({ row }) => \`\${row.original.latencyMs} ms\`,
  },
];

export function DeploymentsTable({ rows }: { rows: Deployment[] }) {
  return (
    <DataTable
      data={rows}
      columns={columns}
      getRowId={(row) => row.id}
      searchable
      searchPlaceholder="Search services or regions…"
      facetedFilter={{
        columnId: "status",
        title: "Status",
        options: [
          { label: "Live", value: "Live" },
          { label: "Degraded", value: "Degraded" },
          { label: "Deploying", value: "Deploying" },
          { label: "Paused", value: "Paused" },
        ],
      }}
      enableColumnVisibility
      enableRowSelection
      pageSize={6}
      pageSizeOptions={[6, 10, 20]}
      toolbarActions={
        <Button variant="primary" size="sm" icon={<PlusIcon aria-hidden />}>
          Deploy
        </Button>
      }
      bulkActions={(selected, clearSelection) => (
        <>
          <Button variant="secondary" size="xs" icon={<ArrowsClockwiseIcon aria-hidden />} onClick={clearSelection}>
            Redeploy ({selected.length})
          </Button>
          <Button variant="secondary" size="xs" icon={<PauseIcon aria-hidden />} onClick={clearSelection}>
            Pause
          </Button>
        </>
      )}
    />
  );
}`,
    render: () => <DeploymentsHeroDemo />,
  },
  examples: [
    {
      id: "compact-no-chrome",
      title: "Compact Density Without Chrome",
      description:
        "Disable pagination and omit toolbar props for a clean, sortable compact data table suitable for cards and detail panels.",
      layout: "padded",
      code: `<DataTable
  data={quotaRows}
  columns={quotaColumns}
  getRowId={(row) => row.id}
  density="compact"
  enablePagination={false}
  aria-label="Workspace quota summary"
/>`,
      render: () => <CompactNoChromeDemo />,
    },
    {
      id: "faceted-filter-selection",
      title: "Faceted Filter & Row Selection",
      description:
        "Combine a multi-select faceted dropdown filter with row checkboxes and a contextual bulk-actions bar.",
      layout: "padded",
      code: `<DataTable
  data={items}
  columns={columns}
  getRowId={(row) => row.id}
  density="compact"
  facetedFilter={{
    columnId: "status",
    title: "Status",
    options: [
      { label: "Live", value: "Live" },
      { label: "Degraded", value: "Degraded" },
      { label: "Deploying", value: "Deploying" },
      { label: "Paused", value: "Paused" },
    ],
  }}
  enableRowSelection
  enablePagination={false}
  bulkActions={(selected, clearSelection) => (
    <>
      <Button variant="secondary" size="xs" onClick={clearSelection}>
        Mark Live
      </Button>
      <Button variant="secondary-destructive" size="xs" onClick={clearSelection}>
        Remove
      </Button>
    </>
  )}
/>`,
      render: () => <FacetedSelectionDemo />,
    },
  ],
  exports: ["DataTable", "DataTableColumnHeader", "dataTableFeatures"],
  api: [
    {
      name: "DataTable",
      description:
        "Generic client-side data table block backed by TanStack Table v9 (`useTable` + `dataTableFeatures`) and Kumi Table primitives.",
      props: [
        {
          name: "data",
          type: "TData[]",
          description: "Array of row records displayed in the table.",
        },
        {
          name: "columns",
          type: "ReadonlyArray<DataTableColumnDef<TData, TValue>>",
          description:
            "TanStack Table v9 column definitions scoped to `DataTableFeatures`.",
        },
        {
          name: "density",
          type: '"default" | "compact"',
          default: '"default"',
          description: "Row padding density forwarded to the underlying Kumi Table.",
        },
        {
          name: "searchable",
          type: "boolean",
          default: "false",
          description:
            "Renders a toolbar search input with clear button wired to global or column filtering.",
        },
        {
          name: "searchPlaceholder",
          type: "string",
          default: '"Filter rows…"',
          description:
            "Placeholder and accessible aria-label for the search input.",
        },
        {
          name: "searchColumn",
          type: "string",
          description:
            "Optional column id to target with the search input instead of global search across all columns.",
        },
        {
          name: "facetedFilter",
          type: "DataTableFacetedFilterConfig",
          description:
            "Multi-select dropdown filter (`{ columnId, title, options }`) with active count badge, per-option counts, and clear action.",
        },
        {
          name: "enableColumnVisibility",
          type: "boolean",
          default: "false",
          description:
            "Adds a Columns dropdown menu to toggle visibility of hideable leaf columns.",
        },
        {
          name: "enableRowSelection",
          type: "boolean",
          default: "false",
          description:
            "Prepends a checkbox selection column with select-all, indeterminate state, and selected row highlighting.",
        },
        {
          name: "bulkActions",
          type: "(selectedRows: TData[], clearSelection: () => void) => React.ReactNode",
          description:
            "Contextual action bar displayed above the table whenever 1 or more rows are selected.",
        },
        {
          name: "enablePagination",
          type: "boolean",
          default: "true",
          description:
            "Enables client-side pagination and renders rows-per-page, page indicator, and previous/next controls.",
        },
        {
          name: "pageSize",
          type: "number",
          default: "10",
          description: "Initial rows displayed per page when pagination is enabled.",
        },
        {
          name: "pageSizeOptions",
          type: "number[]",
          default: "[5, 10, 20, 50]",
          description:
            "Choices shown in the footer rows-per-page menu. Pass an empty array to hide the selector.",
        },
        {
          name: "emptyTitle",
          type: "string",
          default: '"No results"',
          description: "Heading shown inside the Empty state when zero rows match.",
        },
        {
          name: "emptyDescription",
          type: "string",
          description:
            "Supporting message shown inside the Empty state (defaults adapt to whether filters are active).",
        },
        {
          name: "toolbarActions",
          type: "React.ReactNode",
          description:
            "Custom trailing toolbar controls (such as a primary Create or Deploy button).",
        },
        {
          name: "getRowId",
          type: "(row: TData, index: number) => string",
          description:
            "Derives a stable string id per row so row selection persists cleanly across sorting and filtering.",
        },
      ],
    },
    {
      name: "DataTableColumnHeader",
      description:
        "Header helper for sortable columns with Phosphor CaretUpDown, ArrowUp, and ArrowDown indicators.",
      props: [
        {
          name: "column",
          type: "DataTableColumn<TData, TValue>",
          description:
            "TanStack column instance provided by the column definition `header` render callback.",
        },
        {
          name: "title",
          type: "string",
          description: "Visible header text.",
        },
        {
          name: "align",
          type: '"left" | "right"',
          default: '"left"',
          description:
            "Aligns the header button flush with left-aligned text or right-aligned numeric cells.",
        },
      ],
    },
    {
      name: "DataTableColumnMeta",
      description:
        "Type-safe `meta` object supported on `DataTableColumnDef` via TanStack Table v9 `columnMeta`.",
      props: [
        {
          name: "label",
          type: "string",
          description:
            "Display name shown in the Columns visibility menu when `header` is a render function.",
        },
        {
          name: "className",
          type: "string",
          description: "Classes merged onto both `<TableHead>` and `<TableCell>`.",
        },
        {
          name: "headerClassName",
          type: "string",
          description: "Classes merged onto `<TableHead>` only.",
        },
        {
          name: "cellClassName",
          type: "string",
          description: "Classes merged onto `<TableCell>` only.",
        },
      ],
    },
  ],
  notes: [
    "Built natively on TanStack Table v9 (`useTable` + `tableFeatures`) with tree-shakeable row models (`createFilteredRowModel`, `createSortedRowModel`, `createPaginatedRowModel`) and built-in `columnMeta` typing.",
    "`aria-sort` (`none`, `ascending`, `descending`) is applied directly to the semantic `<th>` element (`TableHead`) rather than inner buttons, keeping keyboard and screen-reader output standards-compliant.",
    "Always provide `getRowId` when enabling `enableRowSelection` so selected rows remain tracked accurately across filtering, sorting, and data updates.",
    "Columns targeted by `facetedFilter` automatically default to the built-in multi-value `faceted` filter function (supporting both scalar and array cell values) unless you supply an explicit `filterFn`.",
    "All dropdown triggers compose with Base UI's `render` prop (`<DropdownMenuTrigger render={<Button ... />} />`) — never Radix `asChild`.",
  ],
};

export default doc;

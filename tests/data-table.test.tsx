import * as React from "react";
import { renderToString } from "react-dom/server";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import { Button } from "@/components/ui/button";
import {
  DataTable,
  DataTableColumnHeader,
  type DataTableColumnDef,
} from "@/components/ui/data-table";

interface ServiceRow {
  id: string;
  name: string;
  status: "Live" | "Degraded" | "Paused";
  region: string;
  latencyMs: number;
}

const sampleServices: ServiceRow[] = [
  { id: "s1", name: "api-gateway", status: "Live", region: "Global", latencyMs: 18 },
  { id: "s2", name: "auth-service", status: "Live", region: "US East", latencyMs: 9 },
  { id: "s3", name: "billing-webhooks", status: "Degraded", region: "US East", latencyMs: 142 },
  { id: "s4", name: "media-proxy", status: "Live", region: "EU West", latencyMs: 22 },
  { id: "s5", name: "usage-aggregator", status: "Paused", region: "US West", latencyMs: 67 },
  { id: "s6", name: "search-indexer", status: "Degraded", region: "EU Central", latencyMs: 95 },
  { id: "s7", name: "edge-router", status: "Live", region: "Global", latencyMs: 11 },
];

const sampleColumns: DataTableColumnDef<ServiceRow>[] = [
  {
    accessorKey: "name",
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
  },
  {
    accessorKey: "region",
    header: "Region",
  },
  {
    accessorKey: "latencyMs",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Latency" align="right" />
    ),
    meta: {
      label: "Latency",
      headerClassName: "text-right",
      cellClassName: "text-right",
    },
    cell: ({ row }) => `${row.original.latencyMs} ms`,
  },
];

const statusFacetOptions = [
  { label: "Live", value: "Live" },
  { label: "Degraded", value: "Degraded" },
  { label: "Paused", value: "Paused" },
];

describe("DataTable", () => {
  it("renders cleanly on the server via renderToString", () => {
    const html = renderToString(
      <DataTable
        data={sampleServices}
        columns={sampleColumns}
        getRowId={(row) => row.id}
        searchable
        searchPlaceholder="Search services…"
        facetedFilter={{
          columnId: "status",
          title: "Status",
          options: statusFacetOptions,
        }}
        enableColumnVisibility
        enableRowSelection
        pageSize={5}
        aria-label="Services table"
      />,
    );

    expect(html).toContain('data-slot="data-table"');
    expect(html).toContain('data-slot="data-table-toolbar"');
    expect(html).toContain('data-slot="data-table-footer"');
    expect(html).toContain("api-gateway");
    expect(html).toContain("0 of 7 row(s) selected");
    expect(html).toContain("Page 1 of 2");
  });

  it("filters rows via global search and supports clearing search", async () => {
    const user = userEvent.setup();

    render(
      <DataTable
        data={sampleServices}
        columns={sampleColumns}
        getRowId={(row) => row.id}
        searchable
        searchPlaceholder="Search services"
        enablePagination={false}
      />,
    );

    const searchInput = screen.getByRole("textbox", {
      name: "Search services",
    });

    await user.type(searchInput, "billing");

    expect(screen.getByText("billing-webhooks")).toBeInTheDocument();
    expect(screen.queryByText("api-gateway")).not.toBeInTheDocument();
    expect(screen.queryByText("auth-service")).not.toBeInTheDocument();

    const clearBtn = screen.getByRole("button", { name: "Clear search" });
    await user.click(clearBtn);

    expect(searchInput).toHaveValue("");
    expect(screen.getByText("api-gateway")).toBeInTheDocument();
    expect(screen.getByText("billing-webhooks")).toBeInTheDocument();
  });

  it("filters rows via column-specific search when searchColumn is provided", async () => {
    const user = userEvent.setup();

    render(
      <DataTable
        data={sampleServices}
        columns={sampleColumns}
        getRowId={(row) => row.id}
        searchable
        searchColumn="region"
        searchPlaceholder="Search regions"
        enablePagination={false}
      />,
    );

    const searchInput = screen.getByRole("textbox", { name: "Search regions" });
    await user.type(searchInput, "EU West");

    expect(screen.getByText("media-proxy")).toBeInTheDocument();
    expect(screen.queryByText("api-gateway")).not.toBeInTheDocument();
  });

  it("toggles column sorting and updates aria-sort on table headers", async () => {
    const user = userEvent.setup();

    render(
      <DataTable
        data={sampleServices.slice(0, 4)}
        columns={sampleColumns}
        getRowId={(row) => row.id}
        enablePagination={false}
      />,
    );

    const serviceSortBtn = screen.getByRole("button", { name: "Service" });
    const serviceHeaderCell = serviceSortBtn.closest("th");
    expect(serviceHeaderCell).toHaveAttribute("aria-sort", "none");

    // 1st click: ascending (string column defaults to asc first)
    await user.click(serviceSortBtn);
    expect(serviceHeaderCell).toHaveAttribute("aria-sort", "ascending");

    const getRenderedServiceNames = () => {
      const rows = screen.getAllByRole("row").slice(1);
      return rows.map((row) => within(row).getAllByRole("cell")[0].textContent);
    };

    expect(getRenderedServiceNames()).toEqual([
      "api-gateway",
      "auth-service",
      "billing-webhooks",
      "media-proxy",
    ]);

    // 2nd click: descending
    await user.click(serviceSortBtn);
    expect(serviceHeaderCell).toHaveAttribute("aria-sort", "descending");
    expect(getRenderedServiceNames()).toEqual([
      "media-proxy",
      "billing-webhooks",
      "auth-service",
      "api-gateway",
    ]);

    // 3rd click: back to unsorted
    await user.click(serviceSortBtn);
    expect(serviceHeaderCell).toHaveAttribute("aria-sort", "none");
  });

  it("filters rows using the multi-select faceted filter dropdown with badge count and clear", async () => {
    const user = userEvent.setup();

    const { container } = render(
      <DataTable
        data={sampleServices}
        columns={sampleColumns}
        getRowId={(row) => row.id}
        facetedFilter={{
          columnId: "status",
          title: "Status",
          options: statusFacetOptions,
        }}
        enablePagination={false}
      />,
    );

    const toolbar = container.querySelector<HTMLElement>(
      '[data-slot="data-table-toolbar"]',
    )!;
    const filterTrigger = within(toolbar).getByRole("button", {
      name: /Status/i,
    });
    await user.click(filterTrigger);

    const degradedItem = await screen.findByRole("menuitemcheckbox", {
      name: /Degraded/i,
    });
    await user.click(degradedItem);

    expect(screen.getByText("billing-webhooks")).toBeInTheDocument();
    expect(screen.getByText("search-indexer")).toBeInTheDocument();
    expect(screen.queryByText("api-gateway")).not.toBeInTheDocument();

    // Multi-select a second facet value while menu stays open
    const pausedItem = screen.getByRole("menuitemcheckbox", {
      name: /Paused/i,
    });
    await user.click(pausedItem);

    expect(screen.getByText("usage-aggregator")).toBeInTheDocument();
    expect(filterTrigger).toHaveTextContent("2");

    // Clear via menu item
    const clearItem = screen.getByRole("menuitem", { name: "Clear filter" });
    await user.click(clearItem);

    expect(screen.getByText("api-gateway")).toBeInTheDocument();
    expect(filterTrigger).not.toHaveTextContent("2");
  });

  it("toggles column visibility from the Columns dropdown menu", async () => {
    const user = userEvent.setup();

    render(
      <DataTable
        data={sampleServices.slice(0, 3)}
        columns={sampleColumns}
        getRowId={(row) => row.id}
        enableColumnVisibility
        enablePagination={false}
      />,
    );

    expect(
      screen.getByRole("columnheader", { name: "Region" }),
    ).toBeInTheDocument();

    const columnsTrigger = screen.getByRole("button", { name: "Columns" });
    await user.click(columnsTrigger);

    const regionOption = await screen.findByRole("menuitemcheckbox", {
      name: "Region",
    });
    expect(regionOption).toHaveAttribute("aria-checked", "true");

    await user.click(regionOption);

    expect(
      screen.queryByRole("columnheader", { name: "Region" }),
    ).not.toBeInTheDocument();

    // Toggle back on
    await user.click(regionOption);
    expect(
      screen.getByRole("columnheader", { name: "Region" }),
    ).toBeInTheDocument();
  });

  it("supports row selection, indeterminate select-all, and bulkActions callback", async () => {
    const user = userEvent.setup();
    const onBulkRestart = vi.fn();

    render(
      <DataTable
        data={sampleServices.slice(0, 3)}
        columns={sampleColumns}
        getRowId={(row) => row.id}
        enableRowSelection
        enablePagination={false}
        bulkActions={(selectedRows, clearSelection) => (
          <Button
            size="xs"
            onClick={() => {
              onBulkRestart(selectedRows.map((r) => r.id));
              clearSelection();
            }}
          >
            Restart selected
          </Button>
        )}
      />,
    );

    expect(screen.getByText("0 of 3 row(s) selected")).toBeInTheDocument();
    expect(
      screen.queryByRole("region", { name: "Bulk actions" }),
    ).not.toBeInTheDocument();

    const selectAll = screen.getByRole("checkbox", { name: "Select all rows" });
    const row1Checkbox = screen.getByRole("checkbox", { name: "Select row 1" });

    // Select single row -> indeterminate select-all + bulk bar visible
    await user.click(row1Checkbox);
    expect(screen.getByText("1 of 3 row(s) selected")).toBeInTheDocument();
    expect(selectAll).toHaveAttribute("data-indeterminate");
    expect(
      screen.getByRole("region", { name: "Bulk actions" }),
    ).toBeInTheDocument();

    // Select all rows
    await user.click(selectAll);
    expect(screen.getByText("3 of 3 row(s) selected")).toBeInTheDocument();
    expect(selectAll).toHaveAttribute("aria-checked", "true");

    // Trigger bulk action and verify selected rows + clearSelection
    await user.click(screen.getByRole("button", { name: "Restart selected" }));
    expect(onBulkRestart).toHaveBeenCalledTimes(1);
    expect(onBulkRestart).toHaveBeenCalledWith(["s1", "s2", "s3"]);
    expect(screen.getByText("0 of 3 row(s) selected")).toBeInTheDocument();
    expect(
      screen.queryByRole("region", { name: "Bulk actions" }),
    ).not.toBeInTheDocument();
  });

  it("paginates rows across pages via next and previous controls", async () => {
    const user = userEvent.setup();

    render(
      <DataTable
        data={sampleServices}
        columns={sampleColumns}
        getRowId={(row) => row.id}
        pageSize={3}
        pageSizeOptions={[3, 5, 10]}
      />,
    );

    const prevBtn = screen.getByRole("button", { name: "Previous page" });
    const nextBtn = screen.getByRole("button", { name: "Next page" });

    expect(screen.getByText("Page 1 of 3")).toBeInTheDocument();
    expect(prevBtn).toBeDisabled();
    expect(nextBtn).toBeEnabled();
    expect(screen.getByText("api-gateway")).toBeInTheDocument();
    expect(screen.queryByText("media-proxy")).not.toBeInTheDocument();

    // Go to page 2
    await user.click(nextBtn);
    expect(screen.getByText("Page 2 of 3")).toBeInTheDocument();
    expect(prevBtn).toBeEnabled();
    expect(screen.getByText("media-proxy")).toBeInTheDocument();
    expect(screen.queryByText("api-gateway")).not.toBeInTheDocument();

    // Go to page 3 (last page)
    await user.click(nextBtn);
    expect(screen.getByText("Page 3 of 3")).toBeInTheDocument();
    expect(nextBtn).toBeDisabled();
    expect(screen.getByText("edge-router")).toBeInTheDocument();

    // Go back to page 2
    await user.click(prevBtn);
    expect(screen.getByText("Page 2 of 3")).toBeInTheDocument();
    expect(screen.getByText("media-proxy")).toBeInTheDocument();
  });

  it("renders empty state for empty data and zero-match filters", async () => {
    const user = userEvent.setup();

    const { rerender } = render(
      <DataTable
        data={[]}
        columns={sampleColumns}
        emptyTitle="No services deployed"
        emptyDescription="Deploy your first service to see live metrics."
      />,
    );

    expect(screen.getByText("No services deployed")).toBeInTheDocument();
    expect(
      screen.getByText("Deploy your first service to see live metrics."),
    ).toBeInTheDocument();

    // Re-render with data and search for a non-existent value
    rerender(
      <DataTable
        data={sampleServices}
        columns={sampleColumns}
        getRowId={(row) => row.id}
        searchable
        searchPlaceholder="Search services"
      />,
    );

    await user.type(
      screen.getByRole("textbox", { name: "Search services" }),
      "nonexistent-xyz",
    );

    expect(screen.getByText("No results")).toBeInTheDocument();
    const clearFiltersBtn = screen.getByRole("button", {
      name: "Clear filters",
    });
    await user.click(clearFiltersBtn);
    expect(screen.getByText("api-gateway")).toBeInTheDocument();
  });

  it("has zero axe accessibility violations with all features enabled", async () => {
    const user = userEvent.setup();

    const { container } = render(
      <DataTable
        data={sampleServices}
        columns={sampleColumns}
        getRowId={(row) => row.id}
        searchable
        searchPlaceholder="Search services"
        facetedFilter={{
          columnId: "status",
          title: "Status",
          options: statusFacetOptions,
        }}
        enableColumnVisibility
        enableRowSelection
        pageSize={5}
        aria-label="Deployments table"
        bulkActions={(_rows, clear) => (
          <Button size="xs" onClick={clear}>
            Archive
          </Button>
        )}
      />,
    );

    expect(await axe(container)).toHaveNoViolations();

    // Also verify with a row selected (bulk actions bar visible) and a sorted column
    await user.click(screen.getByRole("checkbox", { name: "Select row 1" }));
    await user.click(screen.getByRole("button", { name: "Service" }));

    expect(await axe(container)).toHaveNoViolations();
  });
});

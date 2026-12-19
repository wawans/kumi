"use client";

import * as React from "react";
import {
  ArrowsLeftRightIcon,
  CaretRightIcon,
  ClockIcon,
  CodeIcon,
  CubeIcon,
  GlobeIcon,
  InfoIcon,
  MagnifyingGlassIcon,
  XIcon,
} from "@phosphor-icons/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CodeHighlighted,
  ShikiProvider,
} from "@/components/ui/code-highlighted";
import { DiffViewer, type DiffFile } from "@/components/ui/diff-viewer";
import { Empty } from "@/components/ui/empty";
import { InlineCopyText } from "@/components/ui/inline-copy-text";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  ResourceList,
  ResourceListContent,
  ResourceListFooter,
  ResourceListHeader,
  ResourceListToolbar,
} from "@/components/ui/resource-list";
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  type SheetContentProps,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

/* Types -------------------------------------------------------------------- */

export type InspectorResourceStatus =
  | "healthy"
  | "degraded"
  | "deploying"
  | "paused";

export type InspectorTab = "overview" | "config" | "diff";

export interface InspectorResourceMetric {
  label: string;
  value: string;
}

export interface InspectorResource {
  /** Unique resource identifier rendered as a copyable ID in the inspector. */
  id: string;
  /** Human-readable resource name. */
  name: string;
  /** Resource kind (e.g. "Gateway", "Database", "Worker", "Queue"). */
  kind: string;
  /** Operational health state mapped to semantic Badge variants. */
  status: InspectorResourceStatus;
  /** Deployment region or edge topology (e.g. "us-east-1", "global-edge"). */
  region: string;
  /** Relative or formatted last-updated timestamp (e.g. "2m ago"). */
  updatedAt: string;
  /** Short summary shown in the drawer header. */
  description?: string;
  /** Owning team or environment label shown in Overview metadata. */
  owner?: string;
  /** Optional runtime metrics shown in the Overview tab. */
  metrics?: InspectorResourceMetric[];
  /** Optional raw configuration source rendered via CodeHighlighted in the Config tab. */
  config?: string;
  /** Shiki language identifier for Config tab (defaults to "json"). */
  configLang?: string;
  /** Optional filename header for the Config code block. */
  configFilename?: string;
  /** Optional configuration change files rendered via DiffViewer in the Diff tab. */
  diff?: DiffFile[];
  /** Optional short description of the latest configuration revision. */
  revisionSummary?: string;
}

export interface ResourceInspectorProps
  extends Omit<React.ComponentProps<"div">, "children" | "title"> {
  /** Resources displayed in the master list (defaults to `[]`). */
  resources?: InspectorResource[];
  /** Heading rendered in ResourceListHeader. */
  title?: React.ReactNode;
  /** Subtitle rendered in ResourceListHeader. */
  description?: React.ReactNode;
  /** Optional right-aligned header actions. */
  actions?: React.ReactNode;
  /** Controlled selected resource ID (`null` closes the Sheet drawer). */
  selectedId?: string | null;
  /** Initial uncontrolled selected resource ID. */
  defaultSelectedId?: string | null;
  /** Called when a resource is selected or the drawer is closed. */
  onSelectedIdChange?: (id: string | null) => void;
  /** Controlled active tab inside the Sheet drawer. */
  tab?: InspectorTab;
  /** Initial uncontrolled tab inside the Sheet drawer (defaults to `"overview"`). */
  defaultTab?: InspectorTab;
  /** Called when the user switches tabs inside the drawer. */
  onTabChange?: (tab: InspectorTab) => void;
  /** Placeholder text for the search InputGroup. */
  searchPlaceholder?: string;
  /** Optional custom drawer body renderer; return `undefined` to use the built-in Overview/Config/Diff tabs. */
  renderDetails?: (resource: InspectorResource) => React.ReactNode | undefined;
  /** Optional primary action invoked from the Sheet footer for the selected resource. */
  onPrimaryAction?: (resource: InspectorResource) => void;
  /** Label for the optional Sheet footer primary action button. */
  primaryActionLabel?: string;
  /** Drawer width preset passed to SheetContent (defaults to `"xl"`). */
  sheetSize?: NonNullable<SheetContentProps["size"]>;
}

/* Helpers ------------------------------------------------------------------ */

function statusBadgeVariant(status: InspectorResourceStatus) {
  switch (status) {
    case "healthy":
      return "success" as const;
    case "degraded":
      return "warning" as const;
    case "deploying":
      return "info" as const;
    case "paused":
    default:
      return "neutral" as const;
  }
}

function statusLabel(status: InspectorResourceStatus): string {
  switch (status) {
    case "healthy":
      return "Healthy";
    case "degraded":
      return "Degraded";
    case "deploying":
      return "Deploying";
    case "paused":
      return "Paused";
  }
}

/* ResourceInspector -------------------------------------------------------- */

/**
 * Master-detail resource inspector block composing ResourceList, InputGroup
 * search filtering, compact Table, and a right-hand Sheet drawer with
 * Overview metadata, CodeHighlighted configuration, DiffViewer revisions, or
 * a custom `renderDetails` drawer body.
 */
function ResourceInspector({
  resources = [],
  title = "Resources",
  description = "Inspect service metadata, active configuration manifests, and recent revision diffs.",
  actions,
  selectedId: controlledSelectedId,
  defaultSelectedId = null,
  onSelectedIdChange,
  tab: controlledTab,
  defaultTab = "overview",
  onTabChange,
  searchPlaceholder = "Filter by name, ID, kind, or region…",
  renderDetails,
  onPrimaryAction,
  primaryActionLabel = "Redeploy",
  sheetSize = "xl",
  className,
  ...props
}: ResourceInspectorProps) {
  const [query, setQuery] = React.useState("");
  const [internalSelectedId, setInternalSelectedId] = React.useState<
    string | null
  >(defaultSelectedId);
  const [internalTab, setInternalTab] = React.useState<InspectorTab>(defaultTab);

  const selectedId =
    controlledSelectedId !== undefined
      ? controlledSelectedId
      : internalSelectedId;
  const activeTab = controlledTab !== undefined ? controlledTab : internalTab;

  const setSelectedId = React.useCallback(
    (next: string | null) => {
      if (controlledSelectedId === undefined) {
        setInternalSelectedId(next);
      }
      onSelectedIdChange?.(next);
    },
    [controlledSelectedId, onSelectedIdChange],
  );

  const setActiveTab = React.useCallback(
    (next: InspectorTab) => {
      if (controlledTab === undefined) {
        setInternalTab(next);
      }
      onTabChange?.(next);
    },
    [controlledTab, onTabChange],
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredResources = React.useMemo(() => {
    if (!normalizedQuery) return resources;
    return resources.filter((item) =>
      `${item.name} ${item.id} ${item.kind} ${item.region} ${item.status} ${item.owner ?? ""}`
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [resources, normalizedQuery]);

  const selectedResource = React.useMemo(
    () =>
      selectedId
        ? (resources.find((item) => item.id === selectedId) ?? null)
        : null,
    [resources, selectedId],
  );

  const handleOpenResource = React.useCallback(
    (id: string) => {
      if (controlledTab === undefined && id !== selectedId) {
        setInternalTab(defaultTab);
      }
      setSelectedId(id);
    },
    [controlledTab, defaultTab, selectedId, setSelectedId],
  );

  const customDetails = selectedResource
    ? renderDetails?.(selectedResource)
    : undefined;

  return (
    <ShikiProvider languages={["json", "yaml", "toml", "typescript"]}>
      <div
        data-slot="resource-inspector"
        className={cn("min-w-0", className)}
        {...props}
      >
        <ResourceList>
          <ResourceListHeader
            icon={<CubeIcon aria-hidden />}
            title={title}
            description={description}
            actions={actions}
          />

          <ResourceListToolbar>
            <InputGroup className="w-full max-w-sm">
              <InputGroupAddon>
                <MagnifyingGlassIcon aria-hidden />
              </InputGroupAddon>
              <InputGroupInput
                size="sm"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label="Filter resources"
              />
              {query && (
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  shape="square"
                  aria-label="Clear search"
                  className="mr-1 size-6 text-muted-foreground hover:text-foreground"
                  onClick={() => setQuery("")}
                >
                  <XIcon aria-hidden />
                </Button>
              )}
            </InputGroup>

            <span className="text-xs text-muted-foreground tabular-nums">
              {filteredResources.length} of {resources.length}{" "}
              {resources.length === 1 ? "resource" : "resources"}
            </span>
          </ResourceListToolbar>

          <ResourceListContent>
            {filteredResources.length === 0 ? (
              <Empty
                icon={<MagnifyingGlassIcon aria-hidden />}
                title={
                  query.trim() ? "No matching resources" : "No resources yet"
                }
                description={
                  query.trim()
                    ? `No resources matched "${query.trim()}". Try another name, ID, or region.`
                    : "No resources are available to inspect yet."
                }
              >
                {query.trim() && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setQuery("")}
                  >
                    Reset filter
                  </Button>
                )}
              </Empty>
            ) : (
              <Table density="compact">
                <TableHeader>
                  <TableRow>
                    <TableHead>Resource</TableHead>
                    <TableHead>Kind</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Region</TableHead>
                    <TableHead>Updated</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredResources.map((resource) => {
                    const isSelected = selectedResource?.id === resource.id;
                    return (
                      <TableRow
                        key={resource.id}
                        data-slot="resource-inspector-row"
                        data-resource-id={resource.id}
                        data-state={isSelected ? "selected" : undefined}
                        onClick={() => handleOpenResource(resource.id)}
                        className="cursor-pointer"
                      >
                        <TableCell>
                          <div className="grid min-w-0 gap-0.5">
                            <span className="truncate font-mono text-xs font-medium text-foreground">
                              {resource.name}
                            </span>
                            <span className="truncate font-mono text-xs text-muted-foreground">
                              {resource.id}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {resource.kind}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={statusBadgeVariant(resource.status)}
                            appearance="dot"
                          >
                            {statusLabel(resource.status)}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-mono text-xs text-muted-foreground">
                          {resource.region}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {resource.updatedAt}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            type="button"
                            variant="secondary"
                            size="xs"
                            aria-label={`Inspect ${resource.name}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenResource(resource.id);
                            }}
                          >
                            Inspect
                            <CaretRightIcon aria-hidden />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
          </ResourceListContent>

          <ResourceListFooter>
            <span>
              Showing {filteredResources.length} of {resources.length}{" "}
              {resources.length === 1 ? "resource" : "resources"}
            </span>
            <span>Select a row to open configuration &amp; diff details</span>
          </ResourceListFooter>
        </ResourceList>

        <Sheet
          open={selectedResource !== null}
          onOpenChange={(open) => {
            if (!open) setSelectedId(null);
          }}
        >
          <SheetContent
            side="right"
            size={sheetSize}
            closeLabel="Close inspector"
          >
            {selectedResource && (
              <>
                <SheetHeader>
                  <div className="flex flex-wrap items-center gap-2">
                    <SheetTitle className="font-mono">
                      {selectedResource.name}
                    </SheetTitle>
                    <Badge
                      variant={statusBadgeVariant(selectedResource.status)}
                      appearance="dot"
                    >
                      {statusLabel(selectedResource.status)}
                    </Badge>
                  </div>
                  <SheetDescription>
                    {selectedResource.description ??
                      `${selectedResource.kind} deployed in ${selectedResource.region}.`}
                  </SheetDescription>
                </SheetHeader>

                <SheetBody className="flex flex-col gap-4">
                  {customDetails !== undefined ? (
                    customDetails
                  ) : (
                    <Tabs
                      value={activeTab}
                      onValueChange={(value) =>
                        setActiveTab(value as InspectorTab)
                      }
                    >
                      <TabsList variant="underline" size="sm">
                        <TabsTrigger value="overview">
                          <InfoIcon aria-hidden />
                          Overview
                        </TabsTrigger>
                        <TabsTrigger value="config">
                          <CodeIcon aria-hidden />
                          Config
                        </TabsTrigger>
                        <TabsTrigger value="diff">
                          <ArrowsLeftRightIcon aria-hidden />
                          Diff
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="overview" className="grid gap-4">
                        <dl
                          data-slot="resource-inspector-metadata"
                          className="grid grid-cols-1 gap-3 rounded-lg bg-elevated p-3.5 ring-1 ring-border sm:grid-cols-2"
                        >
                          <div className="grid gap-1 sm:col-span-2">
                            <dt className="text-xs font-medium text-muted-foreground">
                              Resource ID
                            </dt>
                            <dd>
                              <InlineCopyText
                                text={selectedResource.id}
                                copyLabel={`Copy ${selectedResource.id}`}
                              />
                            </dd>
                          </div>

                          <div className="grid gap-1">
                            <dt className="text-xs font-medium text-muted-foreground">
                              Status
                            </dt>
                            <dd>
                              <Badge
                                variant={statusBadgeVariant(
                                  selectedResource.status,
                                )}
                                appearance="dot"
                              >
                                {statusLabel(selectedResource.status)}
                              </Badge>
                            </dd>
                          </div>

                          <div className="grid gap-1">
                            <dt className="text-xs font-medium text-muted-foreground">
                              Kind
                            </dt>
                            <dd className="text-sm text-foreground">
                              {selectedResource.kind}
                            </dd>
                          </div>

                          <div className="grid gap-1">
                            <dt className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
                              <GlobeIcon className="size-3.5" aria-hidden />
                              Region
                            </dt>
                            <dd className="font-mono text-sm text-foreground">
                              {selectedResource.region}
                            </dd>
                          </div>

                          <div className="grid gap-1">
                            <dt className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
                              <ClockIcon className="size-3.5" aria-hidden />
                              Updated
                            </dt>
                            <dd className="text-sm text-foreground">
                              {selectedResource.updatedAt}
                            </dd>
                          </div>

                          {selectedResource.owner && (
                            <div className="grid gap-1 sm:col-span-2">
                              <dt className="text-xs font-medium text-muted-foreground">
                                Owner
                              </dt>
                              <dd className="font-mono text-sm text-foreground">
                                {selectedResource.owner}
                              </dd>
                            </div>
                          )}
                        </dl>

                        {selectedResource.metrics &&
                          selectedResource.metrics.length > 0 && (
                            <div className="grid gap-2">
                              <h3 className="text-xs font-medium text-muted-foreground">
                                Runtime snapshot
                              </h3>
                              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                                {selectedResource.metrics.map((metric) => (
                                  <div
                                    key={metric.label}
                                    className="grid gap-0.5 rounded-lg bg-card p-3 ring-1 ring-border"
                                  >
                                    <span className="text-xs text-muted-foreground">
                                      {metric.label}
                                    </span>
                                    <span className="text-sm font-semibold text-foreground tabular-nums">
                                      {metric.value}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                        {selectedResource.revisionSummary && (
                          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted p-3 ring-1 ring-border">
                            <div className="grid min-w-0 gap-0.5">
                              <span className="text-xs font-medium text-foreground">
                                Latest configuration change
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {selectedResource.revisionSummary}
                              </span>
                            </div>
                            <Button
                              type="button"
                              variant="secondary"
                              size="xs"
                              onClick={() => setActiveTab("diff")}
                            >
                              View diff
                            </Button>
                          </div>
                        )}
                      </TabsContent>

                      <TabsContent value="config" className="grid gap-3">
                        {selectedResource.config ? (
                          <CodeHighlighted
                            title={
                              selectedResource.configFilename ??
                              `${selectedResource.name}.${selectedResource.configLang ?? "json"}`
                            }
                            lang={selectedResource.configLang ?? "json"}
                            code={selectedResource.config}
                            showLineNumbers
                            showCopyButton
                          />
                        ) : (
                          <Empty
                            icon={<CodeIcon aria-hidden />}
                            title="No configuration manifest"
                            description="This resource does not expose a raw configuration file."
                          />
                        )}
                      </TabsContent>

                      <TabsContent value="diff" className="grid gap-3">
                        {selectedResource.revisionSummary && (
                          <p className="text-xs text-muted-foreground">
                            {selectedResource.revisionSummary}
                          </p>
                        )}
                        <DiffViewer
                          files={selectedResource.diff ?? []}
                          showViewToggle
                          emptyTitle="No recent configuration changes"
                          emptyDescription="This resource matches its last deployed revision."
                        />
                      </TabsContent>
                    </Tabs>
                  )}
                </SheetBody>

                <SheetFooter>
                  <SheetClose
                    render={
                      <Button type="button" variant="secondary" size="sm">
                        Close
                      </Button>
                    }
                  />
                  {onPrimaryAction && (
                    <Button
                      type="button"
                      variant="primary"
                      size="sm"
                      onClick={() => onPrimaryAction(selectedResource)}
                    >
                      {primaryActionLabel}
                    </Button>
                  )}
                </SheetFooter>
              </>
            )}
          </SheetContent>
        </Sheet>
      </div>
    </ShikiProvider>
  );
}

export { ResourceInspector };

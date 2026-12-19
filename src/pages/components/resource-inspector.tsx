import * as React from "react";
import { PlusIcon } from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import {
  ResourceInspector,
  type InspectorResource,
  type InspectorTab,
} from "@/components/ui/resource-inspector";

const SAMPLE_INSPECTOR_RESOURCES: InspectorResource[] = [
  {
    id: "res-gw-01f8a",
    name: "edge-api-gateway",
    kind: "Gateway",
    status: "healthy",
    region: "global-edge",
    updatedAt: "2m ago",
    owner: "platform-core",
    description:
      "Primary TLS termination and rate-limiting ingress across 310 edge PoPs.",
    metrics: [
      { label: "Requests / min", value: "148.2k" },
      { label: "P95 latency", value: "14 ms" },
      { label: "Error rate", value: "0.02%" },
    ],
    configLang: "json",
    configFilename: "gateway.config.json",
    config: `{
  "service": "edge-api-gateway",
  "compatibilityDate": "2026-09-01",
  "routing": {
    "tier": "global-edge",
    "timeoutMs": 5000,
    "retryAttempts": 2
  },
  "rateLimit": {
    "requestsPerMinute": 12000,
    "burst": 2500
  }
}`,
    revisionSummary: "rev #48 · Raised edge burst limit and timeout budget",
    diff: [
      {
        path: "gateway.config.json",
        status: "modified",
        lines: [
          { type: "hunk", content: "@@ -3,9 +3,10 @@" },
          { type: "context", oldLine: 3, newLine: 3, content: '  "routing": {' },
          {
            type: "context",
            oldLine: 4,
            newLine: 4,
            content: '    "tier": "global-edge",',
          },
          { type: "del", oldLine: 5, content: '    "timeoutMs": 3000,' },
          { type: "add", newLine: 5, content: '    "timeoutMs": 5000,' },
          {
            type: "context",
            oldLine: 6,
            newLine: 6,
            content: '    "retryAttempts": 2',
          },
          { type: "context", oldLine: 7, newLine: 7, content: "  }," },
          {
            type: "context",
            oldLine: 8,
            newLine: 8,
            content: '  "rateLimit": {',
          },
          {
            type: "del",
            oldLine: 9,
            content: '    "requestsPerMinute": 8000,',
          },
          {
            type: "add",
            newLine: 9,
            content: '    "requestsPerMinute": 12000,',
          },
          { type: "add", newLine: 10, content: '    "burst": 2500' },
        ],
      },
    ],
  },
  {
    id: "res-db-02b9c",
    name: "billing-postgres-primary",
    kind: "Database",
    status: "healthy",
    region: "us-east-1",
    updatedAt: "14m ago",
    owner: "billing-infra",
    description:
      "Transactional PostgreSQL 17 primary cluster with synchronous standby replication.",
    metrics: [
      { label: "Active connections", value: "184 / 400" },
      { label: "Replication lag", value: "3 ms" },
      { label: "Storage used", value: "312 GB" },
    ],
    configLang: "yaml",
    configFilename: "postgres-cluster.yaml",
    config: `cluster: billing-postgres-primary
engine: postgres-17
region: us-east-1
pooler:
  mode: transaction
  maxConnections: 400
  idleTimeoutSeconds: 300
backups:
  retentionDays: 30
  pointInTimeRecovery: true`,
    revisionSummary: "rev #19 · Extended connection pool ceiling to 400",
    diff: [
      {
        path: "postgres-cluster.yaml",
        status: "modified",
        lines: [
          { type: "hunk", content: "@@ -4,5 +4,6 @@" },
          { type: "context", oldLine: 4, newLine: 4, content: "pooler:" },
          {
            type: "context",
            oldLine: 5,
            newLine: 5,
            content: "  mode: transaction",
          },
          { type: "del", oldLine: 6, content: "  maxConnections: 250" },
          { type: "add", newLine: 6, content: "  maxConnections: 400" },
          { type: "add", newLine: 7, content: "  idleTimeoutSeconds: 300" },
        ],
      },
    ],
  },
  {
    id: "res-wk-03d4e",
    name: "webhook-dispatcher",
    kind: "Worker",
    status: "degraded",
    region: "eu-west-1",
    updatedAt: "38m ago",
    owner: "integrations",
    description:
      "Signed outbound webhook delivery worker with exponential backoff and DLQ replay.",
    metrics: [
      { label: "Delivery rate", value: "96.4%" },
      { label: "Retry queue", value: "1,284" },
      { label: "Memory", value: "192 MB" },
    ],
    configLang: "json",
    configFilename: "dispatcher.json",
    config: `{
  "worker": "webhook-dispatcher",
  "region": "eu-west-1",
  "concurrency": 64,
  "backoff": {
    "initialMs": 500,
    "maxAttempts": 6
  },
  "deadLetterQueue": "webhook-dlq-eu"
}`,
    revisionSummary: "rev #31 · Increased max retry attempts during partner outage",
    diff: [
      {
        path: "dispatcher.json",
        status: "modified",
        lines: [
          { type: "hunk", content: "@@ -4,6 +4,7 @@" },
          {
            type: "context",
            oldLine: 4,
            newLine: 4,
            content: '  "concurrency": 64,',
          },
          { type: "context", oldLine: 5, newLine: 5, content: '  "backoff": {' },
          {
            type: "context",
            oldLine: 6,
            newLine: 6,
            content: '    "initialMs": 500,',
          },
          { type: "del", oldLine: 7, content: '    "maxAttempts": 4' },
          { type: "add", newLine: 7, content: '    "maxAttempts": 6' },
          { type: "context", oldLine: 8, newLine: 8, content: "  }," },
        ],
      },
    ],
  },
  {
    id: "res-qu-04e7a",
    name: "analytics-ingest-queue",
    kind: "Queue",
    status: "deploying",
    region: "ap-southeast-1",
    updatedAt: "1h ago",
    owner: "data-pipeline",
    description:
      "Partitioned event ingestion queue feeding ClickHouse rollup consumers.",
    metrics: [
      { label: "Messages / sec", value: "9,420" },
      { label: "Consumer lag", value: "410 ms" },
      { label: "Partitions", value: "16" },
    ],
    configLang: "json",
    configFilename: "ingest-queue.json",
    config: `{
  "queue": "analytics-ingest-queue",
  "region": "ap-southeast-1",
  "partitions": 16,
  "batchSize": 250,
  "retentionHours": 72
}`,
    revisionSummary: "rev #12 · Scaled consumer partitions from 8 to 16",
    diff: [
      {
        path: "ingest-queue.json",
        status: "modified",
        lines: [
          { type: "hunk", content: "@@ -2,5 +2,5 @@" },
          {
            type: "context",
            oldLine: 2,
            newLine: 2,
            content: '  "queue": "analytics-ingest-queue",',
          },
          {
            type: "context",
            oldLine: 3,
            newLine: 3,
            content: '  "region": "ap-southeast-1",',
          },
          { type: "del", oldLine: 4, content: '  "partitions": 8,' },
          { type: "add", newLine: 4, content: '  "partitions": 16,' },
          {
            type: "context",
            oldLine: 5,
            newLine: 5,
            content: '  "batchSize": 250,',
          },
        ],
      },
    ],
  },
];

function ControlledInspectorDemo() {
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [tab, setTab] = React.useState<InspectorTab>("overview");
  const [lastDeployed, setLastDeployed] = React.useState<string | null>(null);

  return (
    <div className="grid gap-3">
      {lastDeployed && (
        <Banner
          variant="success"
          size="sm"
          title={`Queued redeploy for ${lastDeployed}`}
          action={
            <Banner.Action
              type="button"
              variant="ghost"
              size="xs"
              onClick={() => setLastDeployed(null)}
            >
              Dismiss
            </Banner.Action>
          }
        />
      )}
      <ResourceInspector
        title="Edge Control Plane"
        description="Controlled selection and tab state wired to a primary Redeploy action inside the drawer footer."
        resources={SAMPLE_INSPECTOR_RESOURCES}
        selectedId={selectedId}
        onSelectedIdChange={setSelectedId}
        tab={tab}
        onTabChange={setTab}
        primaryActionLabel="Redeploy"
        onPrimaryAction={(resource) => {
          setLastDeployed(resource.name);
          setSelectedId(null);
        }}
        actions={
          <Button
            type="button"
            variant="primary"
            size="sm"
            icon={<PlusIcon aria-hidden />}
            onClick={() => {
              setSelectedId(SAMPLE_INSPECTOR_RESOURCES[0].id);
              setTab("config");
            }}
          >
            Inspect gateway config
          </Button>
        }
      />
    </div>
  );
}

const customResources: InspectorResource[] = [
  {
    id: "res-cache-91a",
    name: "session-redis-eu",
    kind: "Cache",
    status: "paused",
    region: "eu-central-1",
    updatedAt: "3d ago",
    owner: "auth-team",
    description: "Read-through Redis cache currently paused during migration.",
    metrics: [
      { label: "Hit ratio", value: "98.1%" },
      { label: "Memory", value: "640 MB" },
      { label: "Evictions", value: "0" },
    ],
    configLang: "json",
    configFilename: "redis.json",
    config: `{
  "cluster": "session-redis-eu",
  "maxMemoryMb": 1024,
  "evictionPolicy": "allkeys-lru",
  "tls": true
}`,
    diff: [],
  },
];

const doc: ComponentDoc = {
  slug: "resource-inspector",
  usage: `import {
  ResourceInspector,
  type InspectorResource,
} from "@/components/ui/resource-inspector";

export function Example({ resources }: { resources: InspectorResource[] }) {
  return (
    <ResourceInspector
      title="Production Resources"
      resources={resources}
    />
  );
}`,
  hero: {
    description:
      "Master-detail resource inspector block composing ResourceList, search InputGroup, compact Table, and a right-hand Sheet drawer with Overview metadata, syntax-highlighted Config, revision DiffViewer, or a custom renderDetails drawer.",
    layout: "padded",
    expandable: true,
    code: `import {
  ResourceInspector,
  type InspectorResource,
} from "@/components/ui/resource-inspector";

export function ProductionResourcesView({
  resources,
}: {
  resources: InspectorResource[];
}) {
  return (
    <ResourceInspector
      title="Production Resources"
      description="Inspect live service metadata, active configuration manifests, and recent revision diffs."
      resources={resources}
    />
  );
}`,
    render: () => (
      <ResourceInspector
        title="Production Resources"
        resources={SAMPLE_INSPECTOR_RESOURCES}
      />
    ),
  },
  examples: [
    {
      id: "controlled-with-action",
      title: "Controlled Selection & Primary Drawer Action",
      description:
        "Control selectedId and active tab from parent state, and wire onPrimaryAction to expose a single primary button inside the Sheet footer.",
      layout: "padded",
      expandable: true,
      code: `import * as React from "react";
import { PlusIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
  ResourceInspector,
  type InspectorResource,
  type InspectorTab,
} from "@/components/ui/resource-inspector";

export function ControlledInspector({
  resources,
}: {
  resources: InspectorResource[];
}) {
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [tab, setTab] = React.useState<InspectorTab>("overview");

  return (
    <ResourceInspector
      title="Edge Control Plane"
      resources={resources}
      selectedId={selectedId}
      onSelectedIdChange={setSelectedId}
      tab={tab}
      onTabChange={setTab}
      primaryActionLabel="Redeploy"
      onPrimaryAction={(resource) => {
        console.log("Redeploying", resource.id);
        setSelectedId(null);
      }}
      actions={
        <Button
          variant="primary"
          size="sm"
          icon={<PlusIcon aria-hidden />}
          onClick={() => {
            if (resources[0]) {
              setSelectedId(resources[0].id);
              setTab("config");
            }
          }}
        >
          Inspect gateway config
        </Button>
      }
    />
  );
}`,
      render: () => <ControlledInspectorDemo />,
    },
    {
      id: "custom-dataset",
      title: "Custom Resource Dataset & Empty Diff State",
      description:
        "Pass your own resources array; resources without pending changes cleanly render DiffViewer's empty state inside the Diff tab.",
      layout: "padded",
      code: `import {
  ResourceInspector,
  type InspectorResource,
} from "@/components/ui/resource-inspector";

const resources: InspectorResource[] = [
  {
    id: "res-cache-91a",
    name: "session-redis-eu",
    kind: "Cache",
    status: "paused",
    region: "eu-central-1",
    updatedAt: "3d ago",
    config: '{ "cluster": "session-redis-eu", "tls": true }',
    diff: [],
  },
];

export function CustomInspector() {
  return (
    <ResourceInspector
      title="Paused Staging Resources"
      description="Archived or paused workloads awaiting cleanup."
      resources={resources}
      sheetSize="lg"
    />
  );
}`,
      render: () => (
        <ResourceInspector
          title="Paused Staging Resources"
          description="Archived or paused workloads awaiting cleanup."
          resources={customResources}
          sheetSize="lg"
        />
      ),
    },
  ],
  exports: [
    "ResourceInspector",
    "ResourceInspectorProps",
    "InspectorResource",
    "InspectorResourceStatus",
    "InspectorResourceMetric",
    "InspectorTab",
  ],
  api: [
    {
      name: "ResourceInspector",
      description:
        "Master-detail console block combining searchable ResourceList rows with a right-hand Sheet inspector drawer.",
      props: [
        {
          name: "resources",
          type: "InspectorResource[]",
          default: "[]",
          description:
            "Array of resources rendered in the table and inspected in the drawer.",
        },
        {
          name: "title",
          type: "React.ReactNode",
          default: '"Resources"',
          description: "Primary heading rendered in ResourceListHeader.",
        },
        {
          name: "description",
          type: "React.ReactNode",
          description: "Supporting subtitle rendered beneath the heading.",
        },
        {
          name: "actions",
          type: "React.ReactNode",
          description: "Optional right-aligned actions in ResourceListHeader.",
        },
        {
          name: "selectedId",
          type: "string | null",
          description:
            "Controlled ID of the currently inspected resource; null closes the Sheet drawer.",
        },
        {
          name: "defaultSelectedId",
          type: "string | null",
          default: "null",
          description: "Initial selected resource ID in uncontrolled mode.",
        },
        {
          name: "onSelectedIdChange",
          type: "(id: string | null) => void",
          description:
            "Called when a resource row is opened or the inspector Sheet is closed.",
        },
        {
          name: "tab",
          type: '"overview" | "config" | "diff"',
          description: "Controlled active tab inside the Sheet drawer.",
        },
        {
          name: "defaultTab",
          type: '"overview" | "config" | "diff"',
          default: '"overview"',
          description: "Initial active tab in uncontrolled mode.",
        },
        {
          name: "onTabChange",
          type: '(tab: "overview" | "config" | "diff") => void',
          description: "Called when the user switches drawer tabs.",
        },
        {
          name: "renderDetails",
          type: "(resource: InspectorResource) => React.ReactNode | undefined",
          description:
            "Optional custom drawer body renderer; return undefined to use the built-in Overview/Config/Diff tabs.",
        },
        {
          name: "searchPlaceholder",
          type: "string",
          default: '"Filter by name, ID, kind, or region…"',
          description: "Placeholder text for the toolbar search InputGroup.",
        },
        {
          name: "onPrimaryAction",
          type: "(resource: InspectorResource) => void",
          description:
            "When provided, renders a primary CTA button in the Sheet footer for the active resource.",
        },
        {
          name: "primaryActionLabel",
          type: "string",
          default: '"Redeploy"',
          description:
            "Label for the optional Sheet footer primary action button.",
        },
        {
          name: "sheetSize",
          type: '"sm" | "base" | "lg" | "xl" | "full"',
          default: '"xl"',
          description: "Width preset forwarded to SheetContent.",
        },
      ],
    },
    {
      name: "InspectorResource",
      description:
        "Shape of each inspectable resource entry consumed by ResourceInspector.",
      props: [
        {
          name: "id",
          type: "string",
          description:
            "Unique resource ID displayed via InlineCopyText in Overview.",
        },
        {
          name: "name",
          type: "string",
          description:
            "Human-readable resource name shown in the table and drawer header.",
        },
        {
          name: "kind",
          type: "string",
          description:
            "Resource category (e.g. Gateway, Database, Worker, Queue).",
        },
        {
          name: "status",
          type: '"healthy" | "degraded" | "deploying" | "paused"',
          description:
            "Operational state mapped to semantic dot Badge variants.",
        },
        {
          name: "region",
          type: "string",
          description: "Region or edge deployment target.",
        },
        {
          name: "updatedAt",
          type: "string",
          description: "Relative or formatted last-updated timestamp.",
        },
        {
          name: "config",
          type: "string",
          description:
            "Optional raw manifest source highlighted via CodeHighlighted.",
        },
        {
          name: "configLang",
          type: "string",
          default: '"json"',
          description: "Shiki grammar identifier for the Config tab.",
        },
        {
          name: "diff",
          type: "DiffFile[]",
          description:
            "Optional configuration diff files rendered via DiffViewer.",
        },
      ],
    },
  ],
  notes: [
    "ResourceInspector ships zero hardcoded fixture data: pass your own resources array (or an empty array to show the built-in Empty state).",
    "Clicking any table row or its explicit keyboard-accessible Inspect button opens the right-hand Sheet drawer without nesting interactive elements.",
    "Pass renderDetails to replace the default Overview/Config/Diff tabs with custom inspector panels for domain-specific resources.",
    "ShikiProvider wraps the block with preloaded JSON, YAML, TOML, and TypeScript grammars so switching to the Config tab highlights immediately with zero WASM overhead.",
  ],
};

export default doc;

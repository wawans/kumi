import * as React from "react";
import { PlusIcon } from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import {
  DEFAULT_INSPECTOR_RESOURCES,
  ResourceInspector,
  type InspectorResource,
  type InspectorTab,
} from "@/components/ui/resource-inspector";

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
              setSelectedId(DEFAULT_INSPECTOR_RESOURCES[0].id);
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
  usage: `import { ResourceInspector } from "@/components/ui/resource-inspector";

export function Example() {
  return <ResourceInspector />;
}`,
  hero: {
    description:
      "Master-detail resource inspector block composing ResourceList, search InputGroup, compact Table, and a right-hand Sheet drawer with Overview metadata, syntax-highlighted Config, and revision DiffViewer.",
    layout: "padded",
    expandable: true,
    code: `import { ResourceInspector } from "@/components/ui/resource-inspector";

export function ProductionResourcesView() {
  return (
    <ResourceInspector
      title="Production Resources"
      description="Inspect live service metadata, active configuration manifests, and recent revision diffs."
    />
  );
}`,
    render: () => <ResourceInspector />,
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
  DEFAULT_INSPECTOR_RESOURCES,
  ResourceInspector,
  type InspectorTab,
} from "@/components/ui/resource-inspector";

export function ControlledInspector() {
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [tab, setTab] = React.useState<InspectorTab>("overview");

  return (
    <ResourceInspector
      title="Edge Control Plane"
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
            setSelectedId(DEFAULT_INSPECTOR_RESOURCES[0].id);
            setTab("config");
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
    "DEFAULT_INSPECTOR_RESOURCES",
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
          default: "DEFAULT_INSPECTOR_RESOURCES",
          description: "Array of resources rendered in the table and inspected in the drawer.",
        },
        {
          name: "title",
          type: "React.ReactNode",
          default: '"Production Resources"',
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
          description: "Label for the optional Sheet footer primary action button.",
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
          description: "Unique resource ID displayed via InlineCopyText in Overview.",
        },
        {
          name: "name",
          type: "string",
          description: "Human-readable resource name shown in the table and drawer header.",
        },
        {
          name: "kind",
          type: "string",
          description: "Resource category (e.g. Gateway, Database, Worker, Queue).",
        },
        {
          name: "status",
          type: '"healthy" | "degraded" | "deploying" | "paused"',
          description: "Operational state mapped to semantic dot Badge variants.",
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
          description: "Raw manifest source highlighted via CodeHighlighted.",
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
          description: "Latest configuration diff files rendered via DiffViewer.",
        },
      ],
    },
  ],
  notes: [
    "Clicking any table row or its explicit keyboard-accessible Inspect button opens the right-hand Sheet drawer without nesting interactive elements.",
    "Row Inspect buttons use secondary emphasis so only one primary CTA (either in the header or inside the Sheet footer) appears per view.",
    "ShikiProvider wraps the block with preloaded JSON, YAML, TOML, and TypeScript grammars so switching to the Config tab highlights immediately with zero WASM overhead.",
    "Both row selection and active drawer tab support controlled and uncontrolled usage, making URL query-param synchronization straightforward.",
  ],
};

export default doc;

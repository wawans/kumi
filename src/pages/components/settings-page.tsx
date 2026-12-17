import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import {
  DEFAULT_API_TOKENS,
  SettingsPage,
  type SettingsApiToken,
} from "@/components/ui/settings-page";

const customTokens: SettingsApiToken[] = [
  {
    id: "tok-staging-1",
    name: "Preview Deploy Bot",
    prefix: "kumi_live_77be",
    secret: "kumi_live_77be4012a98c31d5e6f402b8a19c7d30",
    scope: "Deploy",
    status: "Active",
    createdAt: "Apr 2, 2026",
    lastUsed: "12m ago",
  },
  {
    id: "tok-staging-2",
    name: "Grafana Metrics Scraper",
    prefix: "kumi_ro_19c4",
    secret: "kumi_ro_19c488f2d10a63b7e491c52d0a8f3e12",
    scope: "Read Only",
    status: "Active",
    createdAt: "Mar 21, 2026",
    lastUsed: "1m ago",
  },
];

function SettingsTokensStartDemo() {
  const [lastEvent, setLastEvent] = React.useState<string | null>(null);

  return (
    <div className="grid gap-3">
      <SettingsPage
        workspaceName="Northstar Staging"
        workspaceSlug="northstar-staging"
        defaultRegion="fra1 (EU Central)"
        defaultTab="tokens"
        initialTokens={customTokens}
        onCreateToken={(token) =>
          setLastEvent(`Created token "${token.name}" (${token.scope})`)
        }
        onRevokeToken={(tokenId) =>
          setLastEvent(`Revoked token ID: ${tokenId}`)
        }
      />
      {lastEvent && (
        <p className="text-xs text-muted-foreground">
          Callback log:{" "}
          <span className="font-mono text-foreground">{lastEvent}</span>
        </p>
      )}
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "settings-page",
  usage: `import { SettingsPage } from "@/components/ui/settings-page";

export function WorkspaceSettingsRoute() {
  return (
    <SettingsPage
      workspaceName="Acme Cloud"
      workspaceSlug="acme-cloud"
      onSaveGeneral={(values) => console.log("Saved", values)}
      onDeleteWorkspace={() => console.log("Deleted")}
    />
  );
}`,
  hero: {
    title: "Workspace Settings & API Tokens",
    description:
      "Full settings workspace block composing PageHeader, underline Tabs (General, API Tokens, Danger Zone), LayerCard, Field, Input, Switch, SensitiveInput, ClipboardText, InlineCopyText, Banner, and DeleteResourceDialog.",
    layout: "padded",
    expandable: true,
    code: `import { SettingsPage } from "@/components/ui/settings-page";

export function WorkspaceSettings() {
  return (
    <SettingsPage
      workspaceName="Acme Cloud"
      workspaceSlug="acme-cloud"
      defaultRegion="iad1 (US East)"
    />
  );
}`,
    render: () => (
      <SettingsPage
        workspaceName="Acme Cloud"
        workspaceSlug="acme-cloud"
        defaultRegion="iad1 (US East)"
      />
    ),
  },
  examples: [
    {
      id: "api-tokens-tab",
      title: "API Tokens Management & Callbacks",
      description:
        "Open directly on the API Tokens tab with custom initialTokens and wire onCreateToken / onRevokeToken callbacks to your backend.",
      layout: "padded",
      expandable: true,
      code: `import { SettingsPage, DEFAULT_API_TOKENS } from "@/components/ui/settings-page";

export function ApiTokensSettings() {
  return (
    <SettingsPage
      workspaceName="Northstar Staging"
      workspaceSlug="northstar-staging"
      defaultRegion="fra1 (EU Central)"
      defaultTab="tokens"
      initialTokens={DEFAULT_API_TOKENS}
      onCreateToken={(token) => console.log("Created", token.id)}
      onRevokeToken={(id) => console.log("Revoked", id)}
    />
  );
}`,
      render: () => <SettingsTokensStartDemo />,
    },
    {
      id: "danger-zone-tab",
      title: "Danger Zone Confirmation Flow",
      description:
        "Start on the Danger Zone tab to showcase the high-impact Banner and typed-confirmation DeleteResourceDialog.",
      layout: "padded",
      code: `import { SettingsPage } from "@/components/ui/settings-page";

export function DangerZoneSettings() {
  return (
    <SettingsPage
      workspaceName="Sandbox Org"
      workspaceSlug="sandbox-org"
      defaultTab="danger"
      initialTokens={DEFAULT_API_TOKENS.slice(0, 1)}
    />
  );
}`,
      render: () => (
        <SettingsPage
          workspaceName="Sandbox Org"
          workspaceSlug="sandbox-org"
          defaultTab="danger"
          initialTokens={DEFAULT_API_TOKENS.slice(0, 1)}
        />
      ),
    },
  ],
  exports: [
    "SettingsPage",
    "DEFAULT_API_TOKENS",
    "SettingsPageProps",
    "SettingsApiToken",
    "SettingsGeneralValues",
    "SettingsTabId",
  ],
  api: [
    {
      name: "SettingsPage",
      description:
        "Interactive settings workspace block with General profile & runtime switches, API token creation/reveal/copy/revocation, and a Danger Zone backed by DeleteResourceDialog.",
      props: [
        {
          name: "workspaceName",
          type: "string",
          default: '"Acme Cloud"',
          description: "Initial workspace display name shown in PageHeader and the General form.",
        },
        {
          name: "workspaceSlug",
          type: "string",
          default: '"acme-cloud"',
          description:
            "Copyable workspace ID and exact confirmation string required by DeleteResourceDialog.",
        },
        {
          name: "defaultRegion",
          type: "string",
          default: '"iad1 (US East)"',
          description: "Initial primary deployment region value.",
        },
        {
          name: "defaultSigningSecret",
          type: "string",
          description: "Initial webhook signing secret displayed inside SensitiveInput.",
        },
        {
          name: "initialTokens",
          type: "SettingsApiToken[]",
          default: "DEFAULT_API_TOKENS",
          description: "Initial array of API tokens displayed in the API Tokens tab.",
        },
        {
          name: "activeTab",
          type: '"general" | "tokens" | "danger"',
          description: "Controlled active settings tab.",
        },
        {
          name: "defaultTab",
          type: '"general" | "tokens" | "danger"',
          default: '"general"',
          description: "Initial active tab when uncontrolled.",
        },
        {
          name: "onTabChange",
          type: '(tab: "general" | "tokens" | "danger") => void',
          description: "Callback fired when the active settings tab changes.",
        },
        {
          name: "onSaveGeneral",
          type: "(values: SettingsGeneralValues) => void",
          description: "Callback fired when the General settings form is submitted.",
        },
        {
          name: "onCreateToken",
          type: "(token: SettingsApiToken) => void",
          description: "Callback fired when a new API token is generated.",
        },
        {
          name: "onRevokeToken",
          type: "(tokenId: string) => void",
          description: "Callback fired when an API token is revoked.",
        },
        {
          name: "onDeleteWorkspace",
          type: "() => void | Promise<void>",
          description:
            "Callback fired after typed confirmation succeeds in DeleteResourceDialog.",
        },
      ],
    },
  ],
  notes: [
    "Every Input, SensitiveInput, and Switch is wrapped in Kumi's Base UI Field primitive so labels, descriptions, and validation states are wired automatically.",
    "Active API tokens render masked inside ClipboardText with built-in reveal/hide and clipboard copy controls, while token prefixes and the workspace slug use InlineCopyText.",
    "The Danger Zone tab composes DeleteResourceDialog so destructive workspace deletion stays disabled until the exact workspaceSlug is typed.",
    "All status banners, badges, cards, and inputs use semantic design tokens with zero raw Tailwind colors or dark: utility classes.",
  ],
};

export default doc;

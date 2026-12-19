import * as React from "react";
import {
  ArrowCounterClockwiseIcon,
  GearSixIcon,
  KeyIcon,
  PlusIcon,
  ShieldWarningIcon,
  TrashIcon,
  XIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { ClipboardText } from "@/components/ui/clipboard-text";
import { DeleteResourceDialog } from "@/components/ui/delete-resource";
import { Field } from "@/components/ui/field";
import { InlineCopyText } from "@/components/ui/inline-copy-text";
import { Input } from "@/components/ui/input";
import {
  SettingsPage,
  SettingsRow,
  SettingsSection,
  SettingsTabPanel,
  SettingsTabs,
} from "@/components/ui/settings-page";
import { Switch } from "@/components/ui/switch";

interface DemoToken {
  id: string;
  name: string;
  prefix: string;
  previewValue: string;
  scope: "Read & Write" | "Read Only" | "Deploy";
  status: "Active" | "Revoked";
  lastUsed: string;
}

const INITIAL_DEMO_TOKENS: DemoToken[] = [
  {
    id: "tok-ci",
    name: "GitHub Actions Deploy",
    prefix: "demo_deploy_94af",
    previewValue: "demo_deploy_94af_example_placeholder_01",
    scope: "Deploy",
    status: "Active",
    lastUsed: "4m ago",
  },
  {
    id: "tok-cli",
    name: "Local CLI Workstation",
    prefix: "demo_rw_3c7e",
    previewValue: "demo_rw_3c7e_example_placeholder_02",
    scope: "Read & Write",
    status: "Active",
    lastUsed: "2h ago",
  },
];

function WorkspaceSettingsDemo() {
  const [workspaceName, setWorkspaceName] = React.useState("Acme Cloud");
  const [region, setRegion] = React.useState("iad1 (US East)");
  const [enforceSso, setEnforceSso] = React.useState(true);
  const [autoPreviews, setAutoPreviews] = React.useState(true);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);

  const [tokens, setTokens] = React.useState<DemoToken[]>(INITIAL_DEMO_TOKENS);
  const [newTokenName, setNewTokenName] = React.useState("");
  const [deleted, setDeleted] = React.useState(false);

  const activeTokenCount = tokens.filter((t) => t.status === "Active").length;

  const handleSaveGeneral = (event: React.FormEvent) => {
    event.preventDefault();
    setSavedNotice(`Saved settings for "${workspaceName}" in ${region}.`);
  };

  const handleCreateToken = (event: React.FormEvent) => {
    event.preventDefault();
    const label = newTokenName.trim();
    if (!label) return;
    const seq = tokens.length + 1;
    setTokens((prev) => [
      {
        id: `tok-${seq}`,
        name: label,
        prefix: `demo_rw_0${seq}f2`,
        previewValue: `demo_rw_0${seq}f2_example_placeholder_0${seq}`,
        scope: "Read & Write",
        status: "Active",
        lastUsed: "Never",
      },
      ...prev,
    ]);
    setNewTokenName("");
  };

  return (
    <SettingsPage
      title="Workspace Settings"
      badge={
        <Badge variant={deleted ? "danger" : "success"} appearance="dot">
          {deleted ? "Pending deletion" : "Active"}
        </Badge>
      }
      description="Manage general workspace metadata, API tokens, and high-impact lifecycle controls."
      actions={
        <div className="flex items-center gap-1.5 rounded-md bg-elevated px-2.5 py-1 text-xs text-muted-foreground ring-1 ring-border">
          <span>Workspace ID:</span>
          <InlineCopyText text="acme-cloud" copyLabel="Copy workspace ID" />
        </div>
      }
    >
      <SettingsTabs
        defaultValue="general"
        tabs={[
          {
            id: "general",
            label: "General",
            icon: <GearSixIcon aria-hidden />,
          },
          {
            id: "tokens",
            label: "API Tokens",
            icon: <KeyIcon aria-hidden />,
            badge: activeTokenCount,
          },
          {
            id: "danger",
            label: "Danger Zone",
            icon: <ShieldWarningIcon aria-hidden />,
          },
        ]}
      >
        <SettingsTabPanel value="general">
          {savedNotice && (
            <Banner
              variant="success"
              title="Settings saved"
              description={savedNotice}
              action={
                <Banner.Action
                  variant="ghost"
                  aria-label="Dismiss save confirmation"
                  icon={<XIcon aria-hidden />}
                  onClick={() => setSavedNotice(null)}
                />
              }
            />
          )}

          <form onSubmit={handleSaveGeneral} className="grid gap-4">
            <SettingsSection
              title="Workspace Profile"
              meta="Applied across CLI & deployments"
              footer={
                <>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    icon={<ArrowCounterClockwiseIcon aria-hidden />}
                    onClick={() => {
                      setWorkspaceName("Acme Cloud");
                      setRegion("iad1 (US East)");
                      setSavedNotice(null);
                    }}
                  >
                    Reset
                  </Button>
                  <Button type="submit" variant="primary" size="sm">
                    Save changes
                  </Button>
                </>
              }
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Workspace name"
                  description="Displayed in the console switcher and invoices."
                  required
                >
                  <Input
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                    required
                  />
                </Field>
                <Field
                  label="Primary region"
                  description="Default execution region for new services."
                  required
                >
                  <Input
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    required
                  />
                </Field>
              </div>
            </SettingsSection>

            <SettingsSection
              title="Security & Runtime Defaults"
              meta={<Badge variant="outline">Team plan</Badge>}
            >
              <SettingsRow
                label="Enforce SAML SSO"
                description="Require all workspace members to authenticate via your configured identity provider."
                control={
                  <Switch
                    aria-label="Enforce SAML SSO"
                    checked={enforceSso}
                    onCheckedChange={(checked) => setEnforceSso(Boolean(checked))}
                  />
                }
              />
              <SettingsRow
                label="Automatic preview deployments"
                description="Build and publish isolated preview URLs on every pull request."
                control={
                  <Switch
                    aria-label="Automatic preview deployments"
                    checked={autoPreviews}
                    onCheckedChange={(checked) =>
                      setAutoPreviews(Boolean(checked))
                    }
                  />
                }
              />
            </SettingsSection>
          </form>
        </SettingsTabPanel>

        <SettingsTabPanel value="tokens">
          <SettingsSection
            title="Create API Token"
            meta="Scoped to acme-cloud"
          >
            <form onSubmit={handleCreateToken} className="grid gap-3">
              <Field
                label="Token name"
                description="Give this credential a descriptive label (e.g. Release Pipeline)."
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <Input
                    value={newTokenName}
                    onChange={(e) => setNewTokenName(e.target.value)}
                    placeholder="e.g. Release Pipeline"
                    className="sm:flex-1"
                  />
                  <Button
                    type="submit"
                    variant="primary"
                    icon={<PlusIcon aria-hidden />}
                    disabled={newTokenName.trim().length === 0}
                    className="shrink-0"
                  >
                    Create token
                  </Button>
                </div>
              </Field>
            </form>
          </SettingsSection>

          <SettingsSection
            title="Personal & Automation Tokens"
            meta={`${activeTokenCount} active · ${tokens.length} total`}
          >
            <div className="grid gap-3">
              {tokens.map((token) => {
                const isRevoked = token.status === "Revoked";
                return (
                  <div
                    key={token.id}
                    className="grid gap-2.5 rounded-md bg-elevated p-3 ring-1 ring-border"
                  >
                    <SettingsRow
                      label={
                        <span className="flex flex-wrap items-center gap-2">
                          <span>{token.name}</span>
                          <Badge variant="outline">{token.scope}</Badge>
                          <Badge
                            appearance="dot"
                            variant={isRevoked ? "danger" : "success"}
                          >
                            {token.status}
                          </Badge>
                        </span>
                      }
                      description={`Prefix ${token.prefix} · Last used ${token.lastUsed}`}
                      control={
                        <Button
                          type="button"
                          variant="secondary-destructive"
                          size="xs"
                          disabled={isRevoked}
                          onClick={() =>
                            setTokens((prev) =>
                              prev.map((item) =>
                                item.id === token.id
                                  ? { ...item, status: "Revoked" }
                                  : item,
                              ),
                            )
                          }
                        >
                          {isRevoked ? "Revoked" : "Revoke"}
                        </Button>
                      }
                    />
                    {!isRevoked && (
                      <ClipboardText
                        text={token.previewValue}
                        masked
                        copyLabel={`Copy ${token.name} token`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </SettingsSection>
        </SettingsTabPanel>

        <SettingsTabPanel value="danger">
          {deleted && (
            <Banner
              variant="error"
              title='Workspace "acme-cloud" scheduled for deletion'
              description="Interactive preview only — restore to test again."
              action={
                <Banner.Action
                  variant="secondary"
                  onClick={() => setDeleted(false)}
                >
                  Restore workspace
                </Banner.Action>
              }
            />
          )}

          <SettingsSection
            title="Delete Workspace"
            tone="danger"
            meta={<Badge variant="danger">Irreversible</Badge>}
          >
            <SettingsRow
              label="Permanently delete acme-cloud"
              description="Removes all services, routes, and active API tokens. Typed confirmation is required."
              control={
                <DeleteResourceDialog
                  resourceName="acme-cloud"
                  resourceType="workspace"
                  title="Delete workspace"
                  description='This permanently removes "acme-cloud" and all associated deployments and tokens.'
                  confirmLabel="Delete workspace"
                  onConfirm={() => setDeleted(true)}
                  trigger={
                    <Button
                      variant="destructive"
                      size="sm"
                      disabled={deleted}
                      icon={<TrashIcon aria-hidden />}
                    >
                      Delete workspace
                    </Button>
                  }
                />
              }
            />
          </SettingsSection>
        </SettingsTabPanel>
      </SettingsTabs>
    </SettingsPage>
  );
}

function SimpleAccountSettingsDemo() {
  const [digestEnabled, setDigestEnabled] = React.useState(true);
  const [releaseAlerts, setReleaseAlerts] = React.useState(false);

  return (
    <SettingsPage
      title="Notification Preferences"
      description="Stack SettingsSection blocks directly without tabs for focused single-category settings routes."
    >
      <SettingsSection
        title="Email Notifications"
        meta="Updated immediately"
      >
        <SettingsRow
          label="Weekly deployment digest"
          description="Receive a Monday summary of production deploys, latency trends, and incidents."
          control={
            <Switch
              aria-label="Weekly deployment digest"
              checked={digestEnabled}
              onCheckedChange={(checked) => setDigestEnabled(Boolean(checked))}
            />
          }
        />
        <SettingsRow
          label="Failed rollout alerts"
          description="Send an immediate email when a canary deployment rolls back automatically."
          control={
            <Switch
              aria-label="Failed rollout alerts"
              checked={releaseAlerts}
              onCheckedChange={(checked) => setReleaseAlerts(Boolean(checked))}
            />
          }
        />
      </SettingsSection>
    </SettingsPage>
  );
}

const doc: ComponentDoc = {
  slug: "settings-page",
  usage: `import {
  SettingsPage,
  SettingsRow,
  SettingsSection,
} from "@/components/ui/settings-page";
import { Switch } from "@/components/ui/switch";

export function AccountSettingsPage() {
  return (
    <SettingsPage
      title="Account Settings"
      description="Manage profile defaults and notification preferences."
    >
      <SettingsSection title="Notifications">
        <SettingsRow
          label="Weekly digest"
          description="Receive a summary every Monday."
          control={<Switch aria-label="Weekly digest" defaultChecked />}
        />
      </SettingsSection>
    </SettingsPage>
  );
}`,
  hero: {
    title: "Composable Settings Page Shell",
    description:
      "Lightweight settings workspace primitives (SettingsPage, SettingsTabs, SettingsTabPanel, SettingsSection, SettingsRow) with zero hardcoded domain data or secrets — compose General, API Tokens, Billing, or Danger Zone views cleanly.",
    layout: "padded",
    expandable: true,
    code: `import { GearSixIcon, KeyIcon, ShieldWarningIcon } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  SettingsPage,
  SettingsRow,
  SettingsSection,
  SettingsTabPanel,
  SettingsTabs,
} from "@/components/ui/settings-page";
import { Switch } from "@/components/ui/switch";

export function WorkspaceSettings() {
  return (
    <SettingsPage
      title="Workspace Settings"
      badge={<Badge variant="success" appearance="dot">Active</Badge>}
      description="Manage workspace defaults, tokens, and lifecycle controls."
    >
      <SettingsTabs
        defaultValue="general"
        tabs={[
          { id: "general", label: "General", icon: <GearSixIcon aria-hidden /> },
          { id: "tokens", label: "API Tokens", icon: <KeyIcon aria-hidden />, badge: 2 },
          { id: "danger", label: "Danger Zone", icon: <ShieldWarningIcon aria-hidden /> },
        ]}
      >
        <SettingsTabPanel value="general">
          <SettingsSection
            title="Security Defaults"
            footer={<Button variant="primary" size="sm">Save changes</Button>}
          >
            <SettingsRow
              label="Enforce SAML SSO"
              description="Require identity provider login for all members."
              control={<Switch aria-label="Enforce SAML SSO" defaultChecked />}
            />
          </SettingsSection>
        </SettingsTabPanel>
      </SettingsTabs>
    </SettingsPage>
  );
}`,
    render: () => <WorkspaceSettingsDemo />,
  },
  examples: [
    {
      id: "tabless-settings",
      title: "Single-Column Settings (Without Tabs)",
      description:
        "Omit SettingsTabs for focused settings routes and stack SettingsSection + SettingsRow directly inside SettingsPage.",
      layout: "padded",
      code: `import {
  SettingsPage,
  SettingsRow,
  SettingsSection,
} from "@/components/ui/settings-page";
import { Switch } from "@/components/ui/switch";

export function NotificationSettings() {
  return (
    <SettingsPage
      title="Notification Preferences"
      description="Control which operational updates are emailed to you."
    >
      <SettingsSection title="Email Notifications" meta="Updated immediately">
        <SettingsRow
          label="Weekly deployment digest"
          description="Summary of production deploys and latency trends."
          control={<Switch aria-label="Weekly deployment digest" defaultChecked />}
        />
      </SettingsSection>
    </SettingsPage>
  );
}`,
      render: () => <SimpleAccountSettingsDemo />,
    },
  ],
  exports: [
    "SettingsPage",
    "SettingsTabs",
    "SettingsTabPanel",
    "SettingsSection",
    "SettingsRow",
    "SettingsPageProps",
    "SettingsTabsProps",
    "SettingsTabItem",
    "SettingsTabPanelProps",
    "SettingsSectionProps",
    "SettingsRowProps",
  ],
  api: [
    {
      name: "SettingsPage",
      description:
        "Root settings layout shell pairing PageHeader (title, badge, description, actions, breadcrumbs) with a stacked content grid.",
      props: [
        {
          name: "title",
          type: "React.ReactNode",
          description: "Primary heading rendered inside PageHeaderTitle.",
        },
        {
          name: "description",
          type: "React.ReactNode",
          description: "Optional supporting subtitle below the heading.",
        },
        {
          name: "badge",
          type: "React.ReactNode",
          description: "Optional status badge rendered beside the title.",
        },
        {
          name: "actions",
          type: "React.ReactNode",
          description: "Optional right-aligned controls in PageHeaderActions.",
        },
        {
          name: "breadcrumbs",
          type: "React.ReactNode",
          description: "Optional Breadcrumbs slot above the title row.",
        },
        {
          name: "children",
          type: "React.ReactNode",
          description: "SettingsTabs or directly stacked SettingsSection blocks.",
        },
      ],
    },
    {
      name: "SettingsTabs / SettingsTabPanel",
      description:
        "Optional Base UI Tabs wrapper for multi-category settings pages with icons and count badges.",
      props: [
        {
          name: "tabs",
          type: "SettingsTabItem[]",
          description: "Ordered list of { id, label, icon?, badge?, disabled? }.",
        },
        {
          name: "value / defaultValue / onValueChange",
          type: "string / (tabId: string) => void",
          description: "Controlled or uncontrolled active tab ID.",
        },
        {
          name: "variant",
          type: '"underline" | "default" | "outline"',
          default: '"underline"',
          description: "Tab list visual variant.",
        },
      ],
    },
    {
      name: "SettingsSection / SettingsRow",
      description:
        "LayerCard-backed settings card with optional danger tone and footer bar, plus a responsive two-column SettingsRow.",
      props: [
        {
          name: "title / description / meta",
          type: "React.ReactNode",
          description: "Section heading, helper copy, and right-aligned header metadata.",
        },
        {
          name: "tone",
          type: '"default" | "danger"',
          default: '"default"',
          description: "Applies destructive semantic ring and heading emphasis for Danger Zone cards.",
        },
        {
          name: "footer",
          type: "React.ReactNode",
          description: "Optional hairline-separated footer bar for Reset / Save buttons.",
        },
        {
          name: "label / description / control",
          type: "React.ReactNode",
          description: "SettingsRow left-side copy paired with a right-aligned switch, input, or button.",
        },
      ],
    },
  ],
  notes: [
    "SettingsPage ships only 5 lightweight registry dependencies (utils, badge, layer-card, page-header, tabs) and zero hardcoded domain data or placeholder secrets.",
    "Compose any combination of Field, Switch, SensitiveInput, ClipboardText, Banner, or DeleteResourceDialog inside SettingsSection and SettingsRow.",
    "Use tone=\"danger\" on SettingsSection for irreversible Danger Zone cards using semantic destructive tokens with zero dark: overrides.",
  ],
};

export default doc;

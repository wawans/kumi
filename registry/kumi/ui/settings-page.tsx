"use client";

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

import { Badge } from "@/components/ui/badge";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { ClipboardText } from "@/components/ui/clipboard-text";
import { DeleteResourceDialog } from "@/components/ui/delete-resource";
import { Field } from "@/components/ui/field";
import { InlineCopyText } from "@/components/ui/inline-copy-text";
import { Input } from "@/components/ui/input";
import { LayerCard } from "@/components/ui/layer-card";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header";
import { SensitiveInput } from "@/components/ui/sensitive-input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export type SettingsTabId = "general" | "tokens" | "danger";

export interface SettingsApiToken {
  id: string;
  name: string;
  prefix: string;
  secret: string;
  scope: "Read & Write" | "Read Only" | "Deploy";
  status: "Active" | "Revoked";
  createdAt: string;
  lastUsed: string;
}

export interface SettingsGeneralValues {
  workspaceName: string;
  workspaceSlug: string;
  region: string;
  signingSecret: string;
  enforceSso: boolean;
  autoPreviewDeploys: boolean;
  auditLogsEnabled: boolean;
}

export interface SettingsPageProps
  extends Omit<React.ComponentProps<"section">, "children"> {
  /** Initial workspace display name (default `"Acme Cloud"`). */
  workspaceName?: string;
  /** Workspace slug used as the unique ID and DeleteResourceDialog confirmation target. */
  workspaceSlug?: string;
  /** Initial primary deployment region (default `"iad1 (US East)"`). */
  defaultRegion?: string;
  /** Initial webhook signing secret displayed inside SensitiveInput. */
  defaultSigningSecret?: string;
  /** Initial list of API tokens. Defaults to `DEFAULT_API_TOKENS`. */
  initialTokens?: SettingsApiToken[];
  /** Controlled active tab (`"general" | "tokens" | "danger"`). */
  activeTab?: SettingsTabId;
  /** Initial active tab when uncontrolled (default `"general"`). */
  defaultTab?: SettingsTabId;
  /** Callback fired when switching settings tabs. */
  onTabChange?: (tab: SettingsTabId) => void;
  /** Callback fired when General settings are saved. */
  onSaveGeneral?: (values: SettingsGeneralValues) => void;
  /** Callback fired when a new API token is created. */
  onCreateToken?: (token: SettingsApiToken) => void;
  /** Callback fired when an API token is revoked. */
  onRevokeToken?: (tokenId: string) => void;
  /** Callback fired when workspace deletion is confirmed via DeleteResourceDialog. */
  onDeleteWorkspace?: () => void | Promise<void>;
}

export const DEFAULT_API_TOKENS: SettingsApiToken[] = [
  {
    id: "tok-prod-ci",
    name: "GitHub Actions Production",
    prefix: "kumi_live_94af",
    secret: "kumi_live_94af82d1e0c4b7391a65f0284e19c3d7",
    scope: "Deploy",
    status: "Active",
    createdAt: "Mar 12, 2026",
    lastUsed: "4m ago",
  },
  {
    id: "tok-cli-local",
    name: "Local CLI Workstation",
    prefix: "kumi_live_3c7e",
    secret: "kumi_live_3c7e50b8a19d42f68c019e73b5a2f104",
    scope: "Read & Write",
    status: "Active",
    createdAt: "Feb 28, 2026",
    lastUsed: "2h ago",
  },
  {
    id: "tok-metrics-ro",
    name: "Datadog Telemetry Export",
    prefix: "kumi_ro_71b2",
    secret: "kumi_ro_71b2d409f6e81a3c5b20d9847c12e6f0",
    scope: "Read Only",
    status: "Active",
    createdAt: "Jan 19, 2026",
    lastUsed: "18m ago",
  },
];

function createTokenSecret(sequence: number, readWrite: boolean): {
  prefix: string;
  secret: string;
} {
  const tag = (0xa100 + sequence * 4099).toString(16).slice(0, 4);
  const body = (0x8f3a19c2 + sequence * 2654435761)
    .toString(16)
    .padStart(8, "0");
  const tail = (0x4c9e217b + sequence * 1597334677)
    .toString(16)
    .padStart(8, "0");
  const namespace = readWrite ? "kumi_live" : "kumi_ro";
  const prefix = `${namespace}_${tag}`;
  return {
    prefix,
    secret: `${prefix}${body}${tail}`,
  };
}

/**
 * Full settings & API tokens workspace block composing PageHeader, Tabs
 * (General, API Tokens, Danger Zone), LayerCard, Field, Input, Switch,
 * SensitiveInput, ClipboardText, InlineCopyText, Badge, Button, Banner, and
 * DeleteResourceDialog.
 */
function SettingsPage({
  workspaceName: initialWorkspaceName = "Acme Cloud",
  workspaceSlug = "acme-cloud",
  defaultRegion = "iad1 (US East)",
  defaultSigningSecret = "whsec_kumi_8f2a9c41e7b03d56a218f9c04e71b3d2",
  initialTokens = DEFAULT_API_TOKENS,
  activeTab: controlledTab,
  defaultTab = "general",
  onTabChange,
  onSaveGeneral,
  onCreateToken,
  onRevokeToken,
  onDeleteWorkspace,
  className,
  ...props
}: SettingsPageProps) {
  const [uncontrolledTab, setUncontrolledTab] =
    React.useState<SettingsTabId>(defaultTab);

  // General form state
  const [workspaceName, setWorkspaceName] =
    React.useState(initialWorkspaceName);
  const [region, setRegion] = React.useState(defaultRegion);
  const [signingSecret, setSigningSecret] =
    React.useState(defaultSigningSecret);
  const [enforceSso, setEnforceSso] = React.useState(true);
  const [autoPreviewDeploys, setAutoPreviewDeploys] = React.useState(true);
  const [auditLogsEnabled, setAuditLogsEnabled] = React.useState(false);
  const [savedBanner, setSavedBanner] = React.useState<string | null>(null);

  // API Tokens state
  const [tokens, setTokens] = React.useState<SettingsApiToken[]>(initialTokens);
  const [newTokenName, setNewTokenName] = React.useState("");
  const [newTokenWriteScope, setNewTokenWriteScope] = React.useState(true);
  const [createdToken, setCreatedToken] =
    React.useState<SettingsApiToken | null>(null);
  const [tokenFeedback, setTokenFeedback] = React.useState<string | null>(null);
  const tokenCounterRef = React.useRef(initialTokens.length + 1);

  // Danger zone state
  const [workspaceDeleted, setWorkspaceDeleted] = React.useState(false);

  const isTabControlled = controlledTab !== undefined;
  const activeTab = isTabControlled ? controlledTab : uncontrolledTab;

  const handleTabChange = (next: SettingsTabId) => {
    if (!isTabControlled) {
      setUncontrolledTab(next);
    }
    onTabChange?.(next);
  };

  const handleSaveGeneral = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = workspaceName.trim() || initialWorkspaceName;
    const trimmedRegion = region.trim() || defaultRegion;
    setWorkspaceName(trimmedName);
    setRegion(trimmedRegion);
    const values: SettingsGeneralValues = {
      workspaceName: trimmedName,
      workspaceSlug,
      region: trimmedRegion,
      signingSecret,
      enforceSso,
      autoPreviewDeploys,
      auditLogsEnabled,
    };
    setSavedBanner(
      `Saved settings for "${trimmedName}" in ${trimmedRegion}.`,
    );
    onSaveGeneral?.(values);
  };

  const handleResetGeneral = () => {
    setWorkspaceName(initialWorkspaceName);
    setRegion(defaultRegion);
    setSigningSecret(defaultSigningSecret);
    setEnforceSso(true);
    setAutoPreviewDeploys(true);
    setAuditLogsEnabled(false);
    setSavedBanner(null);
  };

  const handleCreateToken = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = newTokenName.trim();
    if (!trimmed) return;

    const seq = tokenCounterRef.current;
    tokenCounterRef.current += 1;
    const { prefix, secret } = createTokenSecret(seq, newTokenWriteScope);

    const token: SettingsApiToken = {
      id: `tok-custom-${seq}`,
      name: trimmed,
      prefix,
      secret,
      scope: newTokenWriteScope ? "Read & Write" : "Read Only",
      status: "Active",
      createdAt: "Just now",
      lastUsed: "Never",
    };

    setTokens((prev) => [token, ...prev]);
    setCreatedToken(token);
    setTokenFeedback(null);
    setNewTokenName("");
    onCreateToken?.(token);
  };

  const handleRevokeToken = (token: SettingsApiToken) => {
    setTokens((prev) =>
      prev.map((item) =>
        item.id === token.id ? { ...item, status: "Revoked" } : item,
      ),
    );
    if (createdToken?.id === token.id) {
      setCreatedToken(null);
    }
    setTokenFeedback(
      `Revoked "${token.name}". Existing requests using ${token.prefix}… will fail immediately.`,
    );
    onRevokeToken?.(token.id);
  };

  const handleConfirmDeleteWorkspace = async () => {
    await onDeleteWorkspace?.();
    setWorkspaceDeleted(true);
  };

  const activeTokenCount = tokens.filter((t) => t.status === "Active").length;

  return (
    <section
      data-slot="settings-page"
      data-tab={activeTab}
      className={cn("grid min-w-0 gap-5", className)}
      {...props}
    >
      <PageHeader>
        <PageHeaderRow>
          <PageHeaderHeading>
            <PageHeaderTitle>
              <span>Workspace Settings</span>
              <Badge variant={workspaceDeleted ? "danger" : "success"} appearance="dot">
                {workspaceDeleted ? "Pending deletion" : "Active"}
              </Badge>
            </PageHeaderTitle>
            <PageHeaderDescription>
              Manage general workspace metadata, personal and CI API tokens, and
              high-impact lifecycle controls for{" "}
              <span className="font-medium text-foreground">{workspaceName}</span>.
            </PageHeaderDescription>
          </PageHeaderHeading>
          <PageHeaderActions>
            <div className="flex items-center gap-1.5 rounded-md bg-elevated px-2.5 py-1 text-xs text-muted-foreground ring-1 ring-border">
              <span>Workspace ID:</span>
              <InlineCopyText
                text={workspaceSlug}
                copyLabel="Copy workspace ID"
              />
            </div>
          </PageHeaderActions>
        </PageHeaderRow>
      </PageHeader>

      <Tabs
        value={activeTab}
        onValueChange={(value) => handleTabChange(String(value) as SettingsTabId)}
      >
        <TabsList variant="underline" className="w-full">
          <TabsTrigger value="general">
            <GearSixIcon aria-hidden />
            <span>General</span>
          </TabsTrigger>
          <TabsTrigger value="tokens">
            <KeyIcon aria-hidden />
            <span>API Tokens</span>
            <Badge variant="neutral" className="ml-0.5 px-1.5 py-0 text-[11px] tabular-nums">
              {activeTokenCount}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="danger">
            <ShieldWarningIcon aria-hidden />
            <span>Danger Zone</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="grid gap-4 pt-2">
          {savedBanner && (
            <Banner
              variant="success"
              title="Settings saved"
              description={savedBanner}
              action={
                <Banner.Action
                  variant="ghost"
                  aria-label="Dismiss save confirmation"
                  icon={<XIcon aria-hidden />}
                  onClick={() => setSavedBanner(null)}
                />
              }
            />
          )}

          <form onSubmit={handleSaveGeneral} className="grid gap-4">
            <LayerCard>
              <LayerCard.Secondary className="justify-between">
                <h2 className="text-sm font-medium text-foreground">
                  Workspace Profile
                </h2>
                <span className="text-xs font-normal text-muted-foreground">
                  Applied across CLI &amp; deployments
                </span>
              </LayerCard.Secondary>
              <LayerCard.Primary className="gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Workspace name"
                    description="Displayed in the console switcher, audit trails, and invoices."
                    required
                  >
                    <Input
                      name="workspaceName"
                      value={workspaceName}
                      onChange={(e) => setWorkspaceName(e.target.value)}
                      placeholder="Acme Cloud"
                      required
                    />
                  </Field>

                  <Field
                    label="Primary region"
                    description="Default execution region for new services (e.g. iad1, fra1, sin1)."
                    required
                  >
                    <Input
                      name="region"
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      placeholder="iad1 (US East)"
                      required
                    />
                  </Field>
                </div>

                <Field
                  label="Webhook signing secret"
                  description="Used to verify HMAC-SHA256 signatures on outgoing deployment webhooks."
                >
                  <SensitiveInput
                    name="signingSecret"
                    value={signingSecret}
                    onChange={(e) => setSigningSecret(e.target.value)}
                    toggleLabel="Toggle webhook signing secret visibility"
                    className="font-mono text-xs"
                  />
                </Field>
              </LayerCard.Primary>
            </LayerCard>

            <LayerCard>
              <LayerCard.Secondary className="justify-between">
                <h2 className="text-sm font-medium text-foreground">
                  Security &amp; Runtime Defaults
                </h2>
                <Badge variant="outline">Team plan</Badge>
              </LayerCard.Secondary>
              <LayerCard.Primary className="gap-4">
                <Field
                  controlFirst
                  label="Enforce SAML SSO"
                  description="Require all workspace members to authenticate via your configured identity provider."
                >
                  <Switch
                    checked={enforceSso}
                    onCheckedChange={(checked) => setEnforceSso(Boolean(checked))}
                  />
                </Field>

                <Field
                  controlFirst
                  label="Automatic preview deployments"
                  description="Build and publish isolated preview URLs on every pull request."
                >
                  <Switch
                    checked={autoPreviewDeploys}
                    onCheckedChange={(checked) =>
                      setAutoPreviewDeploys(Boolean(checked))
                    }
                  />
                </Field>

                <Field
                  controlFirst
                  label="Extended audit log retention"
                  description="Retain immutable API and deployment audit records for 90 days."
                >
                  <Switch
                    checked={auditLogsEnabled}
                    onCheckedChange={(checked) =>
                      setAuditLogsEnabled(Boolean(checked))
                    }
                  />
                </Field>
              </LayerCard.Primary>
            </LayerCard>

            <div className="flex flex-wrap items-center justify-end gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                icon={<ArrowCounterClockwiseIcon aria-hidden />}
                onClick={handleResetGeneral}
              >
                Reset
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Save changes
              </Button>
            </div>
          </form>
        </TabsContent>

        <TabsContent value="tokens" className="grid gap-4 pt-2">
          {createdToken && (
            <Banner
              variant="success"
              title={`API token "${createdToken.name}" created`}
              description="Copy and store this token now. You can reveal or copy active tokens below while they remain valid."
              action={
                <Banner.Action
                  variant="ghost"
                  aria-label="Dismiss new token banner"
                  icon={<XIcon aria-hidden />}
                  onClick={() => setCreatedToken(null)}
                />
              }
            />
          )}

          {tokenFeedback && (
            <Banner
              variant="secondary"
              title="Token updated"
              description={tokenFeedback}
              action={
                <Banner.Action
                  variant="ghost"
                  aria-label="Dismiss token notice"
                  icon={<XIcon aria-hidden />}
                  onClick={() => setTokenFeedback(null)}
                />
              }
            />
          )}

          <LayerCard>
            <LayerCard.Secondary className="justify-between">
              <h2 className="text-sm font-medium text-foreground">
                Create API Token
              </h2>
              <span className="text-xs font-normal text-muted-foreground">
                Scoped to {workspaceSlug}
              </span>
            </LayerCard.Secondary>
            <LayerCard.Primary>
              <form
                onSubmit={handleCreateToken}
                className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end"
              >
                <div className="grid gap-3">
                  <Field
                    label="Token name"
                    description="Give this token a descriptive label (e.g. CI Deployer or Staging Monitor)."
                  >
                    <Input
                      name="newTokenName"
                      value={newTokenName}
                      onChange={(e) => setNewTokenName(e.target.value)}
                      placeholder="e.g. Release Pipeline"
                    />
                  </Field>
                  <Field
                    controlFirst
                    label="Allow write & deploy permissions"
                    description="Turn off to restrict this credential to read-only telemetry endpoints."
                  >
                    <Switch
                      checked={newTokenWriteScope}
                      onCheckedChange={(checked) =>
                        setNewTokenWriteScope(Boolean(checked))
                      }
                    />
                  </Field>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  icon={<PlusIcon aria-hidden />}
                  disabled={newTokenName.trim().length === 0}
                >
                  Create token
                </Button>
              </form>
            </LayerCard.Primary>
          </LayerCard>

          <LayerCard>
            <LayerCard.Secondary className="justify-between">
              <h2 className="text-sm font-medium text-foreground">
                Personal &amp; Automation Tokens
              </h2>
              <span className="text-xs font-normal text-muted-foreground tabular-nums">
                {activeTokenCount} active · {tokens.length} total
              </span>
            </LayerCard.Secondary>
            <LayerCard.Primary className="gap-3">
              {tokens.map((token) => {
                const isRevoked = token.status === "Revoked";
                return (
                  <div
                    key={token.id}
                    data-slot="settings-token-row"
                    data-status={token.status.toLowerCase()}
                    className="grid gap-2.5 rounded-md bg-elevated p-3 ring-1 ring-border"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="grid min-w-0 gap-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium text-foreground">
                            {token.name}
                          </span>
                          <Badge variant="outline">{token.scope}</Badge>
                          <Badge
                            appearance="dot"
                            variant={isRevoked ? "danger" : "success"}
                          >
                            {token.status}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <span>Prefix:</span>
                            <InlineCopyText
                              text={token.prefix}
                              copyLabel={`Copy ${token.name} prefix`}
                            />
                          </span>
                          <span>Created {token.createdAt}</span>
                          <span>Last used {token.lastUsed}</span>
                        </div>
                      </div>

                      <Button
                        type="button"
                        variant="secondary-destructive"
                        size="xs"
                        disabled={isRevoked}
                        onClick={() => handleRevokeToken(token)}
                      >
                        {isRevoked ? "Revoked" : "Revoke"}
                      </Button>
                    </div>

                    {!isRevoked && (
                      <ClipboardText
                        text={token.secret}
                        masked
                        copyLabel={`Copy ${token.name} token`}
                        copiedLabel={`Copied ${token.name} token`}
                      />
                    )}
                  </div>
                );
              })}
            </LayerCard.Primary>
          </LayerCard>
        </TabsContent>

        <TabsContent value="danger" className="grid gap-4 pt-2">
          {workspaceDeleted ? (
            <Banner
              variant="error"
              title={`Workspace "${workspaceSlug}" scheduled for deletion`}
              description="All active services and API tokens have been frozen. You can undo this action in the interactive preview."
              action={
                <Banner.Action
                  variant="secondary"
                  onClick={() => setWorkspaceDeleted(false)}
                >
                  Restore workspace
                </Banner.Action>
              }
            />
          ) : (
            <Banner
              variant="alert"
              title="High-impact workspace actions"
              description="Deleting a workspace permanently destroys deployments, environment secrets, and active API tokens."
            />
          )}

          <LayerCard>
            <LayerCard.Secondary className="justify-between">
              <h2 className="text-sm font-medium text-foreground">
                Delete Workspace
              </h2>
              <Badge variant="danger">Irreversible</Badge>
            </LayerCard.Secondary>
            <LayerCard.Primary className="gap-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="grid gap-1">
                  <p className="text-sm font-medium text-foreground">
                    Permanently delete{" "}
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                      {workspaceSlug}
                    </code>
                  </p>
                  <p className="max-w-xl text-xs leading-relaxed text-muted-foreground">
                    Removes all services, edge routes, KV namespaces, and{" "}
                    {activeTokenCount} active API{" "}
                    {activeTokenCount === 1 ? "token" : "tokens"}. Typed
                    confirmation is required before proceeding.
                  </p>
                </div>

                <DeleteResourceDialog
                  resourceName={workspaceSlug}
                  resourceType="workspace"
                  title="Delete workspace"
                  description={`This permanently removes "${workspaceSlug}" and all associated deployments, secrets, and API tokens.`}
                  confirmLabel="Delete workspace"
                  onConfirm={handleConfirmDeleteWorkspace}
                  trigger={
                    <Button
                      variant="destructive"
                      size="sm"
                      disabled={workspaceDeleted}
                      icon={<TrashIcon aria-hidden />}
                    >
                      Delete workspace
                    </Button>
                  }
                >
                  <ul className="grid gap-1 rounded-md bg-elevated p-3 text-xs text-muted-foreground ring-1 ring-border">
                    <li>• Revokes {activeTokenCount} active API tokens immediately</li>
                    <li>• Releases custom domains and TLS certificates</li>
                    <li>• Cannot be recovered after confirmation</li>
                  </ul>
                </DeleteResourceDialog>
              </div>
            </LayerCard.Primary>
          </LayerCard>
        </TabsContent>
      </Tabs>
    </section>
  );
}

export { SettingsPage };

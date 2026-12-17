import * as React from "react";
import { TrashIcon } from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DeleteResource,
  DeleteResourceDialog,
} from "@/components/ui/delete-resource";
import { Switch } from "@/components/ui/switch";
import { useToastManager } from "@/components/ui/toast";

function StandardDeleteDemo() {
  const toast = useToastManager();
  const [deleted, setDeleted] = React.useState(false);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <DeleteResourceDialog
        resourceName="api-gateway-prod"
        resourceType="service"
        onConfirm={() => {
          setDeleted(true);
          toast.add({
            type: "info",
            title: "Service deleted",
            description: "api-gateway-prod and its routes were scheduled for removal.",
          });
        }}
        trigger={
          <Button
            variant="secondary-destructive"
            size="sm"
            icon={<TrashIcon aria-hidden />}
          >
            Delete service…
          </Button>
        }
      >
        <Alert variant="warning" title="Active routes attached">
          3 custom hostnames currently route live traffic to this service.
        </Alert>
      </DeleteResourceDialog>

      {deleted && (
        <div className="flex items-center gap-2">
          <Badge variant="danger">Deleted</Badge>
          <Button size="xs" variant="ghost" onClick={() => setDeleted(false)}>
            Restore demo
          </Button>
        </div>
      )}
    </div>
  );
}

function AsyncLockAndErrorDemo() {
  const [open, setOpen] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [simulateError, setSimulateError] = React.useState(true);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const toast = useToastManager();

  const handleConfirm = async () => {
    setErrorMessage(null);
    setIsDeleting(true);
    await new Promise((resolve) => window.setTimeout(resolve, 1400));
    if (simulateError) {
      setIsDeleting(false);
      setErrorMessage(
        "Cannot delete database while 2 read replicas are still attached. Remove replicas first and retry.",
      );
      return;
    }
    setIsDeleting(false);
    setOpen(false);
    toast.add({
      type: "success",
      title: "Database deleted",
      description: "analytics-primary was permanently removed.",
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      <DeleteResourceDialog
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) setErrorMessage(null);
        }}
        resourceName="analytics-primary"
        resourceType="database"
        isDeleting={isDeleting}
        errorMessage={errorMessage}
        onConfirm={handleConfirm}
        trigger={
          <Button variant="secondary-destructive" size="sm">
            Delete with async lock…
          </Button>
        }
      />

      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Switch
          id="simulate-delete-error"
          checked={simulateError}
          onCheckedChange={setSimulateError}
        />
        <label htmlFor="simulate-delete-error" className="cursor-pointer select-none">
          Simulate API failure
        </label>
      </div>
    </div>
  );
}

function CaseInsensitiveAndAliasDemo() {
  const toast = useToastManager();

  return (
    <div className="flex flex-wrap items-center gap-3">
      <DeleteResource
        resourceName="Production-DB"
        resourceType="cluster"
        caseSensitive={false}
        onConfirm={() => {
          toast.add({
            type: "info",
            title: "Cluster deleted",
            description: 'Matched "Production-DB" case-insensitively.',
          });
        }}
        trigger={
          <Button variant="secondary-destructive" size="sm">
            Case-insensitive confirm…
          </Button>
        }
      />

      <DeleteResource
        resourceName="temp-preview-token"
        resourceType="API token"
        requireConfirmation={false}
        confirmLabel="Revoke token"
        onConfirm={() => {
          toast.add({
            type: "info",
            title: "Token revoked",
            description: "temp-preview-token can no longer authenticate.",
          });
        }}
        trigger={
          <Button variant="outline" size="sm">
            Quick confirm (no typing)…
          </Button>
        }
      />
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "delete-resource",
  usage: `import { Button } from "@/components/ui/button";
import { DeleteResourceDialog } from "@/components/ui/delete-resource";

export function Example() {
  return (
    <DeleteResourceDialog
      resourceName="api-gateway-prod"
      resourceType="service"
      onConfirm={async () => {
        await deleteService("api-gateway-prod");
      }}
      trigger={<Button variant="secondary-destructive">Delete service</Button>}
    />
  );
}`,
  hero: {
    description:
      "High-impact destructive confirmation dialog with typed resource verification, an inline copy button for the target name, async loading locks, and inline error feedback.",
    code: `import { TrashIcon } from "@phosphor-icons/react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { DeleteResourceDialog } from "@/components/ui/delete-resource";

export function DeleteServiceDemo() {
  return (
    <DeleteResourceDialog
      resourceName="api-gateway-prod"
      resourceType="service"
      onConfirm={() => console.log("Deleted api-gateway-prod")}
      trigger={
        <Button
          variant="secondary-destructive"
          size="sm"
          icon={<TrashIcon aria-hidden />}
        >
          Delete service…
        </Button>
      }
    >
      <Alert variant="warning" title="Active routes attached">
        3 custom hostnames currently route live traffic to this service.
      </Alert>
    </DeleteResourceDialog>
  );
}`,
    render: () => <StandardDeleteDemo />,
  },
  examples: [
    {
      id: "async-lock-and-error",
      title: "Async Loading Lock & Inline Error Banner",
      description:
        "Pass controlled isDeleting and errorMessage props to lock dismissal during network requests and display server errors without closing the dialog.",
      code: `import * as React from "react";
import { Button } from "@/components/ui/button";
import { DeleteResourceDialog } from "@/components/ui/delete-resource";

export function ControlledDeleteDemo() {
  const [open, setOpen] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const handleConfirm = async () => {
    setErrorMessage(null);
    setIsDeleting(true);
    try {
      await deleteDatabase("analytics-primary");
      setOpen(false);
    } catch {
      setErrorMessage("Cannot delete database while read replicas are attached.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <DeleteResourceDialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setErrorMessage(null);
      }}
      resourceName="analytics-primary"
      resourceType="database"
      isDeleting={isDeleting}
      errorMessage={errorMessage}
      onConfirm={handleConfirm}
      trigger={<Button variant="secondary-destructive" size="sm">Delete with async lock…</Button>}
    />
  );
}`,
      render: () => <AsyncLockAndErrorDemo />,
    },
    {
      id: "case-insensitive-and-alias",
      title: "Case-Insensitive Matching & DeleteResource Alias",
      description:
        "Set caseSensitive={false} for mixed-case names, disable typed verification with requireConfirmation={false}, or import the shorthand DeleteResource alias.",
      code: `import { Button } from "@/components/ui/button";
import { DeleteResource } from "@/components/ui/delete-resource";

export function DeleteOptionsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <DeleteResource
        resourceName="Production-DB"
        resourceType="cluster"
        caseSensitive={false}
        trigger={<Button variant="secondary-destructive" size="sm">Case-insensitive confirm…</Button>}
      />
      <DeleteResource
        resourceName="temp-preview-token"
        resourceType="API token"
        requireConfirmation={false}
        confirmLabel="Revoke token"
        trigger={<Button variant="outline" size="sm">Quick confirm (no typing)…</Button>}
      />
    </div>
  );
}`,
      render: () => <CaseInsensitiveAndAliasDemo />,
    },
  ],
  exports: ["DeleteResourceDialog", "DeleteResource"],
  api: [
    {
      name: "DeleteResourceDialog",
      description:
        "Destructive alert dialog composing LayerDialog.Alert, Field, InlineCopyText, Input, and Alert. Also exported under the shorthand alias DeleteResource.",
      props: [
        {
          name: "resourceName",
          type: "string",
          description:
            "Exact resource identifier displayed inside an InlineCopyText pill and required in the confirmation input.",
        },
        {
          name: "resourceType",
          type: "string",
          default: '"resource"',
          description:
            'Human-readable resource noun (e.g. "project", "database", "API token") used in default title and button labels.',
        },
        {
          name: "title",
          type: "string",
          description:
            "Custom dialog heading. Defaults to `Delete ${resourceType}`.",
        },
        {
          name: "description",
          type: "string",
          description:
            'Custom subtitle warning. Defaults to `This permanently deletes "${resourceName}" and cannot be undone.`.',
        },
        {
          name: "confirmLabel",
          type: "string",
          description:
            "Custom text for the destructive action button. Defaults to `Delete ${resourceType}`.",
        },
        {
          name: "requireConfirmation",
          type: "boolean",
          default: "true",
          description:
            "When true, keeps the destructive submit button disabled until the input matches resourceName.",
        },
        {
          name: "caseSensitive",
          type: "boolean",
          default: "true",
          description:
            "Requires exact casing when verifying typed input. Set to false to allow case-insensitive matches.",
        },
        {
          name: "size",
          type: '"sm" | "base"',
          default: '"sm"',
          description:
            "Dialog width preset forwarded to LayerDialog.Content.",
        },
        {
          name: "isDeleting",
          type: "boolean",
          description:
            "Controlled loading state. When omitted, returning a Promise from onConfirm drives the loading spinner and dismissal lock automatically.",
        },
        {
          name: "errorMessage",
          type: "React.ReactNode",
          description:
            "Renders an inline destructive Alert inside the dialog body when deletion fails.",
        },
        {
          name: "trigger",
          type: "React.ReactElement",
          description:
            "Interactive trigger element passed to LayerDialog.Trigger via Base UI's render prop.",
        },
        {
          name: "open",
          type: "boolean",
          description: "Controlled open state of the dialog.",
        },
        {
          name: "onOpenChange",
          type: "(open: boolean) => void",
          description:
            "Called when the dialog opens or closes. Closing is blocked while deletion is in progress.",
        },
        {
          name: "onConfirm",
          type: "() => void | Promise<void>",
          description:
            "Invoked when the user clicks the destructive confirmation button.",
        },
        {
          name: "children",
          type: "React.ReactNode",
          description:
            "Optional impact warnings or resource summaries rendered inside the dialog body above the input.",
        },
      ],
    },
  ],
  notes: [
    "DeleteResource is exported as a direct shorthand alias for DeleteResourceDialog—both symbols are identical and accept the same props.",
    "The confirmation prompt embeds InlineCopyText around resourceName so users can copy complex or hyphenated identifiers with one click instead of retyping error-prone strings.",
    "Built on LayerDialog.Alert (Base UI AlertDialog), so backdrop clicks do not accidentally dismiss the modal and dismissDisabled locks Escape and Cancel while isDeleting or an async onConfirm promise is pending.",
    "Closing the dialog automatically resets the typed input so reopening always starts clean.",
  ],
};

export default doc;

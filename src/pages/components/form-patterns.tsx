import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import {
  FormPatterns,
  validateServiceConfig,
  type ServiceConfigErrors,
  type ServiceConfigValues,
} from "@/components/ui/form-patterns";

function AsyncSaveDemo() {
  const [lastPayload, setLastPayload] =
    React.useState<ServiceConfigValues | null>(null);

  return (
    <div className="grid gap-4">
      <FormPatterns
        onSubmit={async (values) => {
          await new Promise((resolve) => setTimeout(resolve, 400));
          setLastPayload(values);
        }}
      />
      {lastPayload && (
        <pre className="overflow-x-auto rounded-lg bg-elevated p-3 font-mono text-xs text-muted-foreground ring-1 ring-border">
          {JSON.stringify(
            {
              ...lastPayload,
              signingSecret: `${lastPayload.signingSecret.slice(0, 6)}••••`,
            },
            null,
            2,
          )}
        </pre>
      )}
    </div>
  );
}

function PrefilledEditDemo() {
  const strictValidator = React.useCallback(
    (values: ServiceConfigValues): ServiceConfigErrors => {
      const base = validateServiceConfig(values);
      if (values.environment === "production" && !values.strictMtls) {
        return {
          ...base,
          signingSecret:
            base.signingSecret ??
            (values.signingSecret.startsWith("whsec_")
              ? undefined
              : 'Production signing secrets must start with "whsec_".'),
        };
      }
      return base;
    },
    [],
  );

  return (
    <FormPatterns
      defaultValues={{
        serviceName: "billing-webhooks",
        environment: "production",
        region: "eu-west-1",
        endpointUrl: "https://hooks.acme.dev/billing",
        description:
          "Delivers signed invoice and subscription lifecycle events to regional billing workers.",
        tags: ["billing", "pci", "eu"],
        signingSecret: "whsec_live_9a4f2c8d1e7b",
        canaryRollouts: true,
        strictMtls: true,
      }}
      validate={strictValidator}
      submitLabel="Update service"
      successMessage="Production service policy updated with zero downtime."
      onSubmit={async () => {
        await new Promise((resolve) => setTimeout(resolve, 300));
      }}
    />
  );
}

const doc: ComponentDoc = {
  slug: "form-patterns",
  usage: `import { FormPatterns } from "@/components/ui/form-patterns";

export function Example() {
  return (
    <FormPatterns
      onSubmit={async (values) => {
        await fetch("/api/services", {
          method: "POST",
          body: JSON.stringify(values),
        });
      }}
    />
  );
}`,
  hero: {
    description:
      "Multi-section service configuration form block with declarative schema validation, inline Field errors, top-level Banner summary with focus-first-invalid behavior, async submit loading, and a dirty-state Reset / Save footer.",
    layout: "padded",
    expandable: true,
    code: `import * as React from "react";
import {
  FormPatterns,
  type ServiceConfigValues,
} from "@/components/ui/form-patterns";

export function ServiceConfigForm() {
  const handleSubmit = async (values: ServiceConfigValues) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    console.log("Saved service config:", values);
  };

  return <FormPatterns onSubmit={handleSubmit} />;
}`,
    render: () => <AsyncSaveDemo />,
  },
  examples: [
    {
      id: "prefilled-custom-validator",
      title: "Pre-filled Edit Mode & Custom Schema Validator",
      description:
        "Pass defaultValues for edit flows and supply a custom validate function (directly compatible with Zod safeParse flatten or React Hook Form).",
      layout: "padded",
      expandable: true,
      code: `import {
  FormPatterns,
  validateServiceConfig,
  type ServiceConfigErrors,
  type ServiceConfigValues,
} from "@/components/ui/form-patterns";

// Works directly with Zod:
// const validateWithZod = (values: ServiceConfigValues): ServiceConfigErrors => {
//   const parsed = serviceSchema.safeParse(values);
//   if (parsed.success) return {};
//   const fieldErrors = parsed.error.flatten().fieldErrors;
//   return Object.fromEntries(
//     Object.entries(fieldErrors).map(([k, msgs]) => [k, msgs?.[0]]),
//   );
// };

function strictValidator(values: ServiceConfigValues): ServiceConfigErrors {
  const errors = validateServiceConfig(values);
  if (
    values.environment === "production" &&
    !errors.signingSecret &&
    !values.signingSecret.startsWith("whsec_")
  ) {
    errors.signingSecret = 'Production signing secrets must start with "whsec_".';
  }
  return errors;
}

export function EditServiceForm() {
  return (
    <FormPatterns
      defaultValues={{
        serviceName: "billing-webhooks",
        environment: "production",
        region: "eu-west-1",
        endpointUrl: "https://hooks.acme.dev/billing",
        tags: ["billing", "pci", "eu"],
        signingSecret: "whsec_live_9a4f2c8d1e7b",
        canaryRollouts: true,
        strictMtls: true,
      }}
      validate={strictValidator}
      submitLabel="Update service"
    />
  );
}`,
      render: () => <PrefilledEditDemo />,
    },
  ],
  exports: [
    "FormPatterns",
    "validateServiceConfig",
    "FormPatternsProps",
    "ServiceConfigValues",
    "ServiceConfigErrors",
    "ServiceConfigField",
    "ServiceEnvironment",
    "ServiceRegion",
  ],
  api: [
    {
      name: "FormPatterns",
      description:
        "Multi-section console form block composing LayerCard, Field, Input, Textarea, Select, Switch, TagInput, SensitiveInput, Banner, and Button.",
      props: [
        {
          name: "defaultValues",
          type: "Partial<ServiceConfigValues>",
          description:
            "Initial values merged over defaults; Reset always restores this baseline.",
        },
        {
          name: "validate",
          type: "(values: ServiceConfigValues) => ServiceConfigErrors",
          default: "validateServiceConfig",
          description:
            "Pure validator returning a per-field error map. Directly compatible with Zod safeParse flatten output.",
        },
        {
          name: "onSubmit",
          type: "(values: ServiceConfigValues) => void | Promise<void>",
          description:
            "Called only after validation succeeds. Promises automatically toggle the submit button loading spinner.",
        },
        {
          name: "onReset",
          type: "(values: ServiceConfigValues) => void",
          description:
            "Optional callback invoked after Reset restores initial values and clears errors.",
        },
        {
          name: "submitLabel",
          type: "string",
          default: '"Save configuration"',
          description: "Label on the single primary submit button.",
        },
        {
          name: "resetLabel",
          type: "string",
          default: '"Reset"',
          description: "Label on the secondary Reset button in the footer bar.",
        },
        {
          name: "successMessage",
          type: "string",
          default: '"Service configuration saved and queued for rollout."',
          description: "Description displayed in the confirmation Banner after save.",
        },
      ],
    },
    {
      name: "validateServiceConfig",
      description:
        "Zero-dependency pure validator function exported for standalone unit testing or composition with custom rules.",
      props: [
        {
          name: "values",
          type: "ServiceConfigValues",
          description:
            "Checks serviceName slug, environment, region, HTTPS endpointUrl, description length (<= 240), non-empty tags, and signingSecret (>= 12 chars).",
        },
      ],
    },
  ],
  notes: [
    "Submitting with invalid fields displays both a top-level role=\"alert\" error Banner (with clickable field jump links) and per-field errors wired through Field's error prop, while moving focus to the first invalid control.",
    "Because validation is a plain (values) => Partial<Record<Field, string>> function, you can plug in Zod safeParse().error.flatten().fieldErrors or wrap with React Hook Form without changing any Kumi primitives.",
    "The footer action bar follows Kumi's single-primary rule: Reset uses variant=\"secondary\" and Save configuration is the sole variant=\"primary\" action.",
    "All form sections sit inside LayerCard surfaces and rely strictly on semantic tokens so light and dark themes stay balanced without mode-override utility prefixes.",
  ],
};

export default doc;

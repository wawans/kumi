"use client";

import * as React from "react";
import {
  ArrowCounterClockwiseIcon,
  CloudIcon,
  FloppyDiskIcon,
  KeyIcon,
  ShieldCheckIcon,
} from "@phosphor-icons/react";

import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { LayerCard } from "@/components/ui/layer-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SensitiveInput } from "@/components/ui/sensitive-input";
import { Switch } from "@/components/ui/switch";
import { TagInput } from "@/components/ui/tag-input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

/* Types -------------------------------------------------------------------- */

export type ServiceEnvironment = "production" | "staging" | "development";

export type ServiceRegion =
  | "us-east-1"
  | "eu-west-1"
  | "ap-southeast-1"
  | "global-edge";

export interface ServiceConfigValues {
  /** Lowercase slug identifier for the service (e.g. "billing-api"). */
  serviceName: string;
  /** Target deployment environment. */
  environment: ServiceEnvironment | "";
  /** Primary execution region. */
  region: ServiceRegion | "";
  /** HTTPS webhook or service ingress URL. */
  endpointUrl: string;
  /** Optional operational description (max 240 characters). */
  description: string;
  /** Routing or ownership tags (at least 1 tag required). */
  tags: string[];
  /** Outbound signing secret (minimum 12 characters). */
  signingSecret: string;
  /** Enable progressive zero-downtime canary rollouts. */
  canaryRollouts: boolean;
  /** Require mutual TLS client certificates on incoming requests. */
  strictMtls: boolean;
}

export type ServiceConfigField = keyof ServiceConfigValues;

export type ServiceConfigErrors = Partial<Record<ServiceConfigField, string>>;

export interface FormPatternsProps
  extends Omit<
    React.ComponentProps<"form">,
    "children" | "onSubmit" | "onReset" | "title"
  > {
  /** Initial form field values merged over the built-in defaults. */
  defaultValues?: Partial<ServiceConfigValues>;
  /**
   * Declarative validator returning a per-field error map.
   * Defaults to `validateServiceConfig` and directly matches Zod `safeParse`
   * flattened field errors or React Hook Form resolvers.
   */
  validate?: (values: ServiceConfigValues) => ServiceConfigErrors;
  /** Async or sync submit handler invoked only when validation passes. */
  onSubmit?: (values: ServiceConfigValues) => void | Promise<void>;
  /** Optional callback fired after Reset restores initial values. */
  onReset?: (values: ServiceConfigValues) => void;
  /** Primary submit button label (defaults to "Save configuration"). */
  submitLabel?: string;
  /** Secondary reset button label (defaults to "Reset"). */
  resetLabel?: string;
  /** Success banner message shown after submission resolves. */
  successMessage?: string;
}

/* Constants & Validation --------------------------------------------------- */

const DEFAULT_VALUES: ServiceConfigValues = {
  serviceName: "",
  environment: "production",
  region: "us-east-1",
  endpointUrl: "",
  description: "",
  tags: ["edge", "api"],
  signingSecret: "",
  canaryRollouts: true,
  strictMtls: false,
};

const ENVIRONMENT_OPTIONS: { value: ServiceEnvironment; label: string }[] = [
  { value: "production", label: "Production" },
  { value: "staging", label: "Staging" },
  { value: "development", label: "Development" },
];

const REGION_OPTIONS: { value: ServiceRegion; label: string }[] = [
  { value: "us-east-1", label: "US East (us-east-1)" },
  { value: "eu-west-1", label: "EU West (eu-west-1)" },
  { value: "ap-southeast-1", label: "Asia Pacific (ap-southeast-1)" },
  { value: "global-edge", label: "Global Edge" },
];

const FIELD_ORDER: ServiceConfigField[] = [
  "serviceName",
  "environment",
  "region",
  "endpointUrl",
  "description",
  "tags",
  "signingSecret",
];

const FIELD_LABELS: Record<ServiceConfigField, string> = {
  serviceName: "Service name",
  environment: "Environment",
  region: "Primary region",
  endpointUrl: "Endpoint URL",
  description: "Description",
  tags: "Routing tags",
  signingSecret: "Signing secret",
  canaryRollouts: "Canary rollouts",
  strictMtls: "Strict mTLS",
};

const SERVICE_SLUG_PATTERN = /^[a-z0-9](?:[a-z0-9-]{1,46}[a-z0-9])?$/;

/**
 * Pure declarative validator for `ServiceConfigValues`.
 * Returns an object mapping invalid field keys to human-readable error strings,
 * matching the same contract as a Zod `safeParse` flatten adapter.
 */
function validateServiceConfig(
  values: ServiceConfigValues,
): ServiceConfigErrors {
  const errors: ServiceConfigErrors = {};

  const trimmedName = values.serviceName.trim();
  if (!trimmedName) {
    errors.serviceName = "Service name is required.";
  } else if (!SERVICE_SLUG_PATTERN.test(trimmedName)) {
    errors.serviceName =
      "Use 3–48 lowercase letters, numbers, or hyphens (e.g. billing-api).";
  }

  if (!values.environment) {
    errors.environment = "Select a deployment environment.";
  }

  if (!values.region) {
    errors.region = "Select a primary region.";
  }

  const trimmedUrl = values.endpointUrl.trim();
  if (!trimmedUrl) {
    errors.endpointUrl = "Endpoint URL is required.";
  } else {
    let validHttps = false;
    try {
      const parsed = new URL(trimmedUrl);
      validHttps = parsed.protocol === "https:" && Boolean(parsed.hostname);
    } catch {
      validHttps = false;
    }
    if (!validHttps) {
      errors.endpointUrl =
        "Enter a valid HTTPS URL (e.g. https://api.acme.dev/hooks).";
    }
  }

  if (values.description.trim().length > 240) {
    errors.description = "Description must be 240 characters or fewer.";
  }

  if (values.tags.length === 0) {
    errors.tags = "Add at least one routing tag.";
  }

  const trimmedSecret = values.signingSecret.trim();
  if (!trimmedSecret) {
    errors.signingSecret = "Signing secret is required.";
  } else if (trimmedSecret.length < 12) {
    errors.signingSecret = "Signing secret must be at least 12 characters.";
  }

  return errors;
}

function areValuesEqual(
  a: ServiceConfigValues,
  b: ServiceConfigValues,
): boolean {
  return (
    a.serviceName === b.serviceName &&
    a.environment === b.environment &&
    a.region === b.region &&
    a.endpointUrl === b.endpointUrl &&
    a.description === b.description &&
    a.signingSecret === b.signingSecret &&
    a.canaryRollouts === b.canaryRollouts &&
    a.strictMtls === b.strictMtls &&
    a.tags.length === b.tags.length &&
    a.tags.every((tag, idx) => tag === b.tags[idx])
  );
}

/* FormPatterns ------------------------------------------------------------- */

/**
 * Multi-section service configuration form block demonstrating declarative
 * validation (Zod / RHF compatible), Field inline errors, top-level error
 * summary Banner with focus-first-invalid behavior, async submission state,
 * and a dirty-state Reset / Save footer bar.
 */
function FormPatterns({
  defaultValues,
  validate = validateServiceConfig,
  onSubmit,
  onReset,
  submitLabel = "Save configuration",
  resetLabel = "Reset",
  successMessage = "Service configuration saved and queued for rollout.",
  className,
  ...props
}: FormPatternsProps) {
  const initialValues = React.useMemo<ServiceConfigValues>(
    () => ({
      ...DEFAULT_VALUES,
      ...defaultValues,
      tags: defaultValues?.tags
        ? [...defaultValues.tags]
        : [...DEFAULT_VALUES.tags],
    }),
    [defaultValues],
  );

  const [values, setValues] = React.useState<ServiceConfigValues>(initialValues);
  const [errors, setErrors] = React.useState<ServiceConfigErrors>({});
  const [hasSubmitted, setHasSubmitted] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [submittedServiceName, setSubmittedServiceName] = React.useState<
    string | null
  >(null);

  const tagsInputId = React.useId();

  const serviceNameRef = React.useRef<HTMLInputElement>(null);
  const environmentRef = React.useRef<HTMLButtonElement>(null);
  const regionRef = React.useRef<HTMLButtonElement>(null);
  const endpointUrlRef = React.useRef<HTMLInputElement>(null);
  const descriptionRef = React.useRef<HTMLTextAreaElement>(null);
  const tagsContainerRef = React.useRef<HTMLDivElement>(null);
  const signingSecretRef = React.useRef<HTMLInputElement>(null);

  const isDirty = React.useMemo(
    () => !areValuesEqual(values, initialValues),
    [values, initialValues],
  );

  const orderedErrorFields = React.useMemo(
    () => FIELD_ORDER.filter((field) => Boolean(errors[field])),
    [errors],
  );

  const focusField = React.useCallback((field: ServiceConfigField) => {
    switch (field) {
      case "serviceName":
        serviceNameRef.current?.focus();
        break;
      case "environment":
        environmentRef.current?.focus();
        break;
      case "region":
        regionRef.current?.focus();
        break;
      case "endpointUrl":
        endpointUrlRef.current?.focus();
        break;
      case "description":
        descriptionRef.current?.focus();
        break;
      case "tags":
        tagsContainerRef.current?.querySelector("input")?.focus();
        break;
      case "signingSecret":
        signingSecretRef.current?.focus();
        break;
      default:
        break;
    }
  }, []);

  const updateField = React.useCallback(
    <K extends ServiceConfigField>(field: K, nextValue: ServiceConfigValues[K]) => {
      setValues((prev) => {
        const next = { ...prev, [field]: nextValue };
        if (hasSubmitted || errors[field]) {
          const nextValidation = validate(next);
          setErrors((prevErrors) => {
            const updated = { ...prevErrors };
            if (nextValidation[field]) {
              updated[field] = nextValidation[field];
            } else {
              delete updated[field];
            }
            return updated;
          });
        }
        return next;
      });
      setSubmittedServiceName(null);
      setSubmitError(null);
    },
    [errors, hasSubmitted, validate],
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setHasSubmitted(true);
    setSubmitError(null);
    setSubmittedServiceName(null);

    const validationErrors = validate(values);
    const invalidFields = FIELD_ORDER.filter((field) =>
      Boolean(validationErrors[field]),
    );

    if (invalidFields.length > 0) {
      setErrors(validationErrors);
      focusField(invalidFields[0]);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      await onSubmit?.(values);
      setSubmittedServiceName(values.serviceName.trim() || "Service");
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Unable to save configuration. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues({
      ...initialValues,
      tags: [...initialValues.tags],
    });
    setErrors({});
    setHasSubmitted(false);
    setSubmitError(null);
    setSubmittedServiceName(null);
    onReset?.(initialValues);
  };

  const canReset =
    !isSubmitting &&
    (isDirty ||
      orderedErrorFields.length > 0 ||
      submitError !== null ||
      submittedServiceName !== null);

  return (
    <form
      noValidate
      data-slot="form-patterns"
      data-dirty={isDirty ? "" : undefined}
      onSubmit={handleSubmit}
      className={cn("grid gap-4", className)}
      {...props}
    >
      {orderedErrorFields.length > 0 && (
        <Banner
          data-slot="form-patterns-error-banner"
          variant="error"
          title={`Fix ${orderedErrorFields.length} validation ${
            orderedErrorFields.length === 1 ? "error" : "errors"
          } before saving`}
        >
          <ul className="mt-1 grid gap-1 text-xs">
            {orderedErrorFields.map((field) => (
              <li key={field} className="flex flex-wrap items-baseline gap-1.5">
                <button
                  type="button"
                  onClick={() => focusField(field)}
                  className="cursor-pointer font-medium underline underline-offset-2 outline-none focus-visible:ring-[1.5px] focus-visible:ring-ring/50"
                >
                  {FIELD_LABELS[field]}
                </button>
                <span>— {errors[field]}</span>
              </li>
            ))}
          </ul>
        </Banner>
      )}

      {submitError && orderedErrorFields.length === 0 && (
        <Banner
          data-slot="form-patterns-submit-error"
          variant="error"
          title="Save failed"
          description={submitError}
        />
      )}

      {submittedServiceName && (
        <Banner
          data-slot="form-patterns-success-banner"
          variant="success"
          title={`${submittedServiceName} updated`}
          description={successMessage}
          action={
            <Banner.Action
              type="button"
              variant="ghost"
              size="xs"
              onClick={() => setSubmittedServiceName(null)}
            >
              Dismiss
            </Banner.Action>
          }
        />
      )}

      {/* Section 1: Service identity & routing */}
      <LayerCard>
        <LayerCard.Secondary className="justify-between">
          <span className="flex items-center gap-2 text-foreground">
            <CloudIcon className="size-4 text-muted-foreground" aria-hidden />
            Service Identity &amp; Routing
          </span>
          <span className="text-xs font-normal text-muted-foreground">
            Required fields marked with *
          </span>
        </LayerCard.Secondary>

        <LayerCard.Primary className="gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              label="Service name"
              required
              description="Lowercase slug used in edge DNS and logs."
              error={errors.serviceName}
            >
              <Input
                ref={serviceNameRef}
                name="serviceName"
                value={values.serviceName}
                onChange={(e) => updateField("serviceName", e.target.value)}
                placeholder="billing-api"
                autoComplete="off"
              />
            </Field>

            <Field
              label="Environment"
              required
              description="Deployment ring that receives this configuration."
              error={errors.environment}
            >
              <Select
                value={values.environment}
                onValueChange={(next) =>
                  updateField(
                    "environment",
                    (next ?? "") as ServiceConfigValues["environment"],
                  )
                }
                items={ENVIRONMENT_OPTIONS}
              >
                <SelectTrigger
                  ref={environmentRef}
                  aria-invalid={Boolean(errors.environment) || undefined}
                >
                  <SelectValue placeholder="Select environment…" />
                </SelectTrigger>
                <SelectContent>
                  {ENVIRONMENT_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              label="Primary region"
              required
              description="Primary cluster location for state and failover."
              error={errors.region}
            >
              <Select
                value={values.region}
                onValueChange={(next) =>
                  updateField(
                    "region",
                    (next ?? "") as ServiceConfigValues["region"],
                  )
                }
                items={REGION_OPTIONS}
              >
                <SelectTrigger
                  ref={regionRef}
                  aria-invalid={Boolean(errors.region) || undefined}
                >
                  <SelectValue placeholder="Select region…" />
                </SelectTrigger>
                <SelectContent>
                  {REGION_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field
              label="Endpoint URL"
              required
              description="HTTPS origin receiving signed traffic."
              error={errors.endpointUrl}
            >
              <Input
                ref={endpointUrlRef}
                name="endpointUrl"
                type="url"
                value={values.endpointUrl}
                onChange={(e) => updateField("endpointUrl", e.target.value)}
                placeholder="https://api.acme.dev/hooks"
                autoComplete="off"
              />
            </Field>
          </div>

          <Field
            label="Description"
            required={false}
            description={`${values.description.trim().length}/240 characters. Shown in audit trails and service catalogs.`}
            error={errors.description}
          >
            <Textarea
              ref={descriptionRef}
              name="description"
              value={values.description}
              onValueChange={(next) => updateField("description", next)}
              placeholder="Handles invoice webhooks and real-time usage metering…"
            />
          </Field>
        </LayerCard.Primary>
      </LayerCard>

      {/* Section 2: Tags & credentials */}
      <LayerCard>
        <LayerCard.Secondary>
          <span className="flex items-center gap-2 text-foreground">
            <KeyIcon className="size-4 text-muted-foreground" aria-hidden />
            Tags &amp; Credentials
          </span>
        </LayerCard.Secondary>

        <LayerCard.Primary className="gap-4">
          <Field
            label="Routing tags"
            required
            description="Press Enter or comma to add tags for policy targeting."
            error={errors.tags}
          >
            <div ref={tagsContainerRef}>
              <TagInput
                id={tagsInputId}
                name="tags"
                value={values.tags}
                onValueChange={(next) => updateField("tags", next)}
                placeholder="Add routing tag…"
                aria-label="Routing tags"
                aria-invalid={Boolean(errors.tags) || undefined}
              />
            </div>
          </Field>

          <Field
            label="Signing secret"
            required
            description="Minimum 12 characters. Used to compute HMAC-SHA256 request signatures."
            error={errors.signingSecret}
          >
            <SensitiveInput
              ref={signingSecretRef}
              name="signingSecret"
              value={values.signingSecret}
              onChange={(e) => updateField("signingSecret", e.target.value)}
              placeholder="whsec_live_…"
              autoComplete="new-password"
              toggleLabel="Toggle signing secret visibility"
            />
          </Field>
        </LayerCard.Primary>
      </LayerCard>

      {/* Section 3: Rollout & security policies */}
      <LayerCard>
        <LayerCard.Secondary>
          <span className="flex items-center gap-2 text-foreground">
            <ShieldCheckIcon
              className="size-4 text-muted-foreground"
              aria-hidden
            />
            Rollout &amp; Security Policies
          </span>
        </LayerCard.Secondary>

        <LayerCard.Primary className="gap-4">
          <Field
            label="Canary rollouts"
            description="Gradually shift 10% of traffic to new revisions before promoting globally."
            controlFirst
          >
            <Switch
              name="canaryRollouts"
              checked={values.canaryRollouts}
              onCheckedChange={(checked) =>
                updateField("canaryRollouts", checked)
              }
            />
          </Field>

          <Field
            label="Strict mTLS"
            description="Reject requests that do not present a trusted workspace client certificate."
            controlFirst
          >
            <Switch
              name="strictMtls"
              checked={values.strictMtls}
              onCheckedChange={(checked) => updateField("strictMtls", checked)}
            />
          </Field>
        </LayerCard.Primary>
      </LayerCard>

      {/* Dirty-state action bar */}
      <div
        data-slot="form-patterns-footer"
        className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-elevated px-4 py-3 ring-1 ring-border"
      >
        <div
          data-slot="form-patterns-dirty-status"
          className="flex items-center gap-2 text-xs text-muted-foreground"
        >
          <span
            aria-hidden
            className={cn(
              "size-2 shrink-0 rounded-full",
              isDirty ? "bg-warning" : "bg-success",
            )}
          />
          <span>{isDirty ? "Unsaved changes" : "No unsaved changes"}</span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={!canReset}
            icon={<ArrowCounterClockwiseIcon aria-hidden />}
            onClick={handleReset}
          >
            {resetLabel}
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            loading={isSubmitting}
            icon={<FloppyDiskIcon aria-hidden />}
          >
            {submitLabel}
          </Button>
        </div>
      </div>
    </form>
  );
}

export { FormPatterns, validateServiceConfig };

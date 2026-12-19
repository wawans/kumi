"use client";

import * as React from "react";

import { Badge } from "@/components/ui/badge";
import { LayerCard } from "@/components/ui/layer-card";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

/* Types -------------------------------------------------------------------- */

export interface SettingsPageProps
  extends Omit<React.ComponentProps<"section">, "title"> {
  /** Primary page heading rendered in PageHeaderTitle. */
  title: React.ReactNode;
  /** Optional supporting subtitle rendered beneath the heading. */
  description?: React.ReactNode;
  /** Optional status badge or pill rendered beside the page title. */
  badge?: React.ReactNode;
  /** Optional right-aligned header controls (e.g. copyable ID or CTA). */
  actions?: React.ReactNode;
  /** Optional breadcrumbs slot rendered above the title row inside PageHeader. */
  breadcrumbs?: React.ReactNode;
}

export interface SettingsTabItem {
  /** Unique tab identifier matching a `<SettingsTabPanel value={id}>`. */
  id: string;
  /** Visible tab label. */
  label: string;
  /** Optional leading icon rendered inside the tab trigger. */
  icon?: React.ReactNode;
  /** Optional trailing count or status badge rendered inside the tab trigger. */
  badge?: React.ReactNode;
  /** Disable selection for this tab. */
  disabled?: boolean;
}

export interface SettingsTabsProps {
  /** Ordered tab triggers rendered inside the tab bar. */
  tabs: SettingsTabItem[];
  /** Controlled active tab ID. */
  value?: string;
  /** Initial active tab ID when uncontrolled (defaults to the first tab). */
  defaultValue?: string;
  /** Callback fired when the active tab changes. */
  onValueChange?: (tabId: string) => void;
  /** Visual style of the tab bar (defaults to `"underline"`). */
  variant?: "underline" | "default" | "outline";
  /** Optional class names merged onto the root `<Tabs>` container. */
  className?: string;
  /** Optional class names merged onto `<TabsList>`. */
  listClassName?: string;
  /** One or more `<SettingsTabPanel>` elements. */
  children: React.ReactNode;
}

export interface SettingsTabPanelProps
  extends React.ComponentProps<typeof TabsContent> {}

export interface SettingsSectionProps
  extends Omit<React.ComponentProps<typeof LayerCard>, "title"> {
  /** Section title rendered in the elevated LayerCard header strip. */
  title: React.ReactNode;
  /** Optional short helper copy rendered inside the primary card body above children. */
  description?: React.ReactNode;
  /** Optional right-aligned header metadata (badge, plan tag, or hint text). */
  meta?: React.ReactNode;
  /** Optional footer bar (e.g. Reset / Save actions or hint copy) separated by a hairline border. */
  footer?: React.ReactNode;
  /** Visual tone for high-impact/destructive sections (defaults to `"default"`). */
  tone?: "default" | "danger";
  /** Optional class names merged onto `LayerCard.Primary`. */
  bodyClassName?: string;
}

export interface SettingsRowProps extends React.ComponentProps<"div"> {
  /** Setting label or title shown on the left. */
  label: React.ReactNode;
  /** Optional helper description shown beneath the label. */
  description?: React.ReactNode;
  /** Interactive control or action rendered on the right (alternatively pass `children`). */
  control?: React.ReactNode;
}

/* Components --------------------------------------------------------------- */

/**
 * Composable settings page shell combining `PageHeader` with a stacked
 * workspace layout for `SettingsTabs`, `SettingsSection`, and `SettingsRow`.
 */
function SettingsPage({
  title,
  description,
  badge,
  actions,
  breadcrumbs,
  className,
  children,
  ...props
}: SettingsPageProps) {
  return (
    <section
      data-slot="settings-page"
      className={cn("grid min-w-0 gap-5", className)}
      {...props}
    >
      <PageHeader>
        {breadcrumbs}
        <PageHeaderRow className="flex-wrap gap-3">
          <PageHeaderHeading className="min-w-0">
            <PageHeaderTitle className="flex-wrap">
              <span>{title}</span>
              {badge}
            </PageHeaderTitle>
            {description && (
              <PageHeaderDescription>{description}</PageHeaderDescription>
            )}
          </PageHeaderHeading>
          {actions && (
            <PageHeaderActions className="flex-wrap">
              {actions}
            </PageHeaderActions>
          )}
        </PageHeaderRow>
      </PageHeader>

      <div data-slot="settings-page-content" className="grid min-w-0 gap-4">
        {children}
      </div>
    </section>
  );
}

/**
 * Underline or segmented tab navigation tailored for multi-category settings
 * pages. Compose with `<SettingsTabPanel value={tab.id}>`.
 */
function SettingsTabs({
  tabs,
  value,
  defaultValue,
  onValueChange,
  variant = "underline",
  className,
  listClassName,
  children,
}: SettingsTabsProps) {
  const initialValue = defaultValue ?? tabs[0]?.id;

  return (
    <Tabs
      data-slot="settings-tabs"
      value={value}
      defaultValue={value === undefined ? initialValue : undefined}
      onValueChange={(next) => onValueChange?.(String(next))}
      className={cn("min-w-0", className)}
    >
      <div
        data-slot="settings-tabs-scroll"
        className="max-w-full overflow-x-auto pb-px scrollbar-hide"
      >
        <TabsList
          variant={variant}
          className={cn(
            variant === "underline" && "w-max min-w-full",
            listClassName,
          )}
        >
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              disabled={tab.disabled}
              className="shrink-0"
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.badge !== undefined && tab.badge !== null && (
                <Badge
                  variant="neutral"
                  className="ml-0.5 px-1.5 py-0 text-[11px] tabular-nums"
                >
                  {tab.badge}
                </Badge>
              )}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {children}
    </Tabs>
  );
}

/**
 * Content panel paired with `<SettingsTabs>` for a single settings category.
 */
function SettingsTabPanel({ className, ...props }: SettingsTabPanelProps) {
  return (
    <TabsContent
      data-slot="settings-tab-panel"
      className={cn("grid min-w-0 gap-4 pt-2", className)}
      {...props}
    />
  );
}

/**
 * Layered card container for a logical settings group with optional header
 * metadata, destructive tone framing, and bottom action footer.
 */
function SettingsSection({
  title,
  description,
  meta,
  footer,
  tone = "default",
  className,
  bodyClassName,
  children,
  ...props
}: SettingsSectionProps) {
  const isDanger = tone === "danger";

  return (
    <LayerCard
      data-slot="settings-section"
      data-tone={tone}
      className={cn(isDanger && "ring-destructive/30", className)}
      {...props}
    >
      <LayerCard.Secondary className="flex-wrap justify-between gap-2">
        <h2
          className={cn(
            "text-sm font-medium",
            isDanger ? "text-destructive-tint-foreground" : "text-foreground",
          )}
        >
          {title}
        </h2>
        {meta && (
          <div className="flex shrink-0 items-center gap-2 text-xs font-normal text-muted-foreground">
            {meta}
          </div>
        )}
      </LayerCard.Secondary>

      <LayerCard.Primary className={cn("gap-4", bodyClassName)}>
        {description && (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
        {children}
        {footer && (
          <div
            data-slot="settings-section-footer"
            className="flex flex-wrap items-center justify-end gap-2 border-t border-border pt-3.5"
          >
            {footer}
          </div>
        )}
      </LayerCard.Primary>
    </LayerCard>
  );
}

/**
 * Responsive two-column setting row pairing label/description copy on the left
 * with an interactive switch, select, or action control on the right.
 */
function SettingsRow({
  label,
  description,
  control,
  className,
  children,
  ...props
}: SettingsRowProps) {
  const rightSlot = control ?? children;

  return (
    <div
      data-slot="settings-row"
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
      {...props}
    >
      <div className="grid min-w-0 gap-1">
        <div className="text-sm font-medium text-foreground">{label}</div>
        {description && (
          <p className="max-w-xl text-xs leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {rightSlot && (
        <div className="flex shrink-0 items-center gap-2">{rightSlot}</div>
      )}
    </div>
  );
}

export {
  SettingsPage,
  SettingsTabs,
  SettingsTabPanel,
  SettingsSection,
  SettingsRow,
};

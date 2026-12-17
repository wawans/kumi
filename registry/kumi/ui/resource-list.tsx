import * as React from "react";

import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

/**
 * Composable resource listing page block: page header, search/filter toolbar,
 * primary list/table content area, optional sticky usage/summary aside, and
 * pagination footer.
 */
function ResourceList({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="resource-list"
      className={cn(
        "grid grid-cols-1 gap-5 has-[>[data-slot=resource-list-aside]]:lg:grid-cols-[minmax(0,1fr)_20rem] has-[>[data-slot=resource-list-aside]]:lg:items-start",
        className,
      )}
      {...props}
    />
  );
}

export interface ResourceListHeaderProps
  extends Omit<React.ComponentProps<"header">, "title"> {
  /** Leading icon rendered beside the title. */
  icon?: React.ReactNode;
  /** Primary heading text or node. */
  title?: React.ReactNode;
  /** Subtitle description rendered beneath the title. */
  description?: React.ReactNode;
  /** Optional breadcrumbs rendered above the title row. */
  breadcrumbs?: React.ReactNode;
  /** Right-aligned primary/secondary actions. */
  actions?: React.ReactNode;
  /** Render a hairline divider below the header (default true). */
  bordered?: boolean;
}

function ResourceListHeader({
  className,
  icon,
  title,
  description,
  breadcrumbs,
  actions,
  bordered = true,
  children,
  ...props
}: ResourceListHeaderProps) {
  return (
    <header
      data-slot="resource-list-header"
      className={cn("grid gap-3 lg:col-span-full", className)}
      {...props}
    >
      {breadcrumbs}
      {(title || description || actions || icon) && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            {icon && (
              <div
                data-slot="resource-list-icon"
                className="flex size-9 shrink-0 items-center justify-center rounded-md bg-elevated text-foreground ring-1 ring-border [&_svg]:size-5"
              >
                {icon}
              </div>
            )}
            <div className="grid min-w-0 gap-1">
              {title && (
                <h1 className="text-lg font-semibold tracking-tight text-foreground">
                  {title}
                </h1>
              )}
              {description && (
                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              )}
            </div>
          </div>
          {actions && (
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {actions}
            </div>
          )}
        </div>
      )}
      {children}
      {bordered && <Separator />}
    </header>
  );
}

function ResourceListToolbar({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="resource-list-toolbar"
      className={cn(
        "flex flex-wrap items-center justify-between gap-2.5 lg:col-start-1",
        className,
      )}
      {...props}
    />
  );
}

function ResourceListContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="resource-list-content"
      className={cn("grid min-w-0 gap-3 lg:col-start-1", className)}
      {...props}
    />
  );
}

function ResourceListAside({
  className,
  ...props
}: React.ComponentProps<"aside">) {
  return (
    <aside
      data-slot="resource-list-aside"
      className={cn(
        "grid gap-4 lg:sticky lg:top-6 lg:col-start-2 lg:row-span-3 lg:row-start-2",
        className,
      )}
      {...props}
    />
  );
}

function ResourceListFooter({
  className,
  ...props
}: React.ComponentProps<"footer">) {
  return (
    <footer
      data-slot="resource-list-footer"
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-muted-foreground lg:col-start-1",
        className,
      )}
      {...props}
    />
  );
}

export {
  ResourceList,
  ResourceListHeader,
  ResourceListToolbar,
  ResourceListContent,
  ResourceListAside,
  ResourceListFooter,
};

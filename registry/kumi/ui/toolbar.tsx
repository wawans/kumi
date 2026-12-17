"use client";

import * as React from "react";
import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";

import { cn } from "@/lib/utils";

/**
 * Toolbar built on Base UI Toolbar — provides roving keyboard focus across
 * grouped action buttons, links, and inline inputs.
 */
function Toolbar({
  className,
  ...props
}: Omit<React.ComponentProps<typeof BaseToolbar.Root>, "className"> & {
  className?: string;
}) {
  return (
    <BaseToolbar.Root
      data-slot="toolbar"
      className={cn(
        "inline-flex items-center gap-1 rounded-lg bg-card p-1 text-card-foreground shadow-xs ring-1 ring-border data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
        className,
      )}
      {...props}
    />
  );
}

function ToolbarGroup({
  className,
  ...props
}: Omit<React.ComponentProps<typeof BaseToolbar.Group>, "className"> & {
  className?: string;
}) {
  return (
    <BaseToolbar.Group
      data-slot="toolbar-group"
      className={cn(
        "inline-flex items-center gap-0.5 data-[orientation=vertical]:flex-col",
        className,
      )}
      {...props}
    />
  );
}

function ToolbarButton({
  className,
  ...props
}: Omit<React.ComponentProps<typeof BaseToolbar.Button>, "className"> & {
  className?: string;
}) {
  return (
    <BaseToolbar.Button
      data-slot="toolbar-button"
      className={cn(
        "inline-flex h-7 cursor-pointer items-center justify-center gap-1.5 rounded-md px-2 text-sm font-medium text-foreground transition-colors outline-none select-none hover:bg-accent focus-visible:ring-[1.5px] focus-visible:ring-ring/50 active:bg-accent/80 aria-pressed:bg-accent aria-pressed:text-foreground disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        className,
      )}
      {...props}
    />
  );
}

function ToolbarLink({
  className,
  ...props
}: Omit<React.ComponentProps<typeof BaseToolbar.Link>, "className"> & {
  className?: string;
}) {
  return (
    <BaseToolbar.Link
      data-slot="toolbar-link"
      className={cn(
        "inline-flex h-7 items-center gap-1 rounded-md px-2 text-sm font-medium text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-[1.5px] focus-visible:ring-ring/50 [&_svg]:size-4 [&_svg]:shrink-0",
        className,
      )}
      {...props}
    />
  );
}

function ToolbarInput({
  className,
  ...props
}: Omit<React.ComponentProps<typeof BaseToolbar.Input>, "className"> & {
  className?: string;
}) {
  return (
    <BaseToolbar.Input
      data-slot="toolbar-input"
      className={cn(
        "h-7 rounded-md bg-secondary px-2 text-sm text-foreground ring-1 ring-input transition-shadow outline-none placeholder:text-muted-foreground focus-visible:ring-[1.5px] focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

function ToolbarSeparator({
  className,
  ...props
}: Omit<React.ComponentProps<typeof BaseToolbar.Separator>, "className"> & {
  className?: string;
}) {
  return (
    <BaseToolbar.Separator
      data-slot="toolbar-separator"
      className={cn(
        "mx-0.5 h-4 w-px shrink-0 bg-border data-[orientation=horizontal]:my-0.5 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full",
        className,
      )}
      {...props}
    />
  );
}

export {
  Toolbar,
  ToolbarGroup,
  ToolbarButton,
  ToolbarLink,
  ToolbarInput,
  ToolbarSeparator,
};

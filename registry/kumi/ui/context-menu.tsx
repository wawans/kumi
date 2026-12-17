"use client";

import * as React from "react";
import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import { CaretRightIcon, CheckIcon, CircleIcon } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

const ContextMenu = BaseContextMenu.Root;
const ContextMenuSub = BaseContextMenu.SubmenuRoot;

function ContextMenuTrigger({
  ...props
}: React.ComponentProps<typeof BaseContextMenu.Trigger>) {
  return (
    <BaseContextMenu.Trigger data-slot="context-menu-trigger" {...props} />
  );
}

function ContextMenuGroup({
  ...props
}: React.ComponentProps<typeof BaseContextMenu.Group>) {
  return <BaseContextMenu.Group data-slot="context-menu-group" {...props} />;
}

function ContextMenuRadioGroup({
  ...props
}: React.ComponentProps<typeof BaseContextMenu.RadioGroup>) {
  return (
    <BaseContextMenu.RadioGroup
      data-slot="context-menu-radio-group"
      {...props}
    />
  );
}

function ContextMenuContent({
  className,
  side,
  align,
  sideOffset,
  alignOffset,
  anchor,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof BaseContextMenu.Popup>,
  "side" | "align"
> &
  Pick<
    React.ComponentProps<typeof BaseContextMenu.Positioner>,
    "side" | "align" | "sideOffset" | "alignOffset" | "anchor"
  >) {
  return (
    <BaseContextMenu.Portal>
      <BaseContextMenu.Positioner
        data-slot="context-menu-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        anchor={anchor}
        className="z-50"
      >
        <BaseContextMenu.Popup
          data-slot="context-menu-content"
          className={cn(
            "max-h-[var(--available-height)] min-w-40 overflow-y-auto rounded-md bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-border outline-none transition-[opacity,transform] duration-100 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
            className,
          )}
          {...props}
        >
          {children}
        </BaseContextMenu.Popup>
      </BaseContextMenu.Positioner>
    </BaseContextMenu.Portal>
  );
}

const itemClassName =
  "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground";

function ContextMenuItem({
  className,
  variant = "default",
  inset,
  ...props
}: React.ComponentProps<typeof BaseContextMenu.Item> & {
  variant?: "default" | "danger";
  inset?: boolean;
}) {
  return (
    <BaseContextMenu.Item
      data-slot="context-menu-item"
      data-variant={variant}
      data-inset={inset || undefined}
      className={cn(
        itemClassName,
        inset && "pl-7",
        variant === "danger" &&
          "text-destructive-tint-foreground data-[highlighted]:bg-destructive-tint data-[highlighted]:text-destructive-tint-foreground [&_svg]:text-destructive-tint-foreground",
        className,
      )}
      {...props}
    />
  );
}

function ContextMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<"div"> & {
  inset?: boolean;
}) {
  // Plain div (not BaseContextMenu.GroupLabel): the Base part throws outside a
  // Group, and labels should work standalone like DropdownMenuLabel.
  return (
    <div
      data-slot="context-menu-label"
      data-inset={inset || undefined}
      className={cn(
        "px-2 py-1.5 text-xs font-medium text-muted-foreground",
        inset && "pl-7",
        className,
      )}
      {...props}
    />
  );
}

function ContextMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof BaseContextMenu.Separator>) {
  return (
    <BaseContextMenu.Separator
      data-slot="context-menu-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

function ContextMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="context-menu-shortcut"
      className={cn(
        "ml-auto pl-4 text-xs tracking-widest text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

function ContextMenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}: React.ComponentProps<typeof BaseContextMenu.CheckboxItem>) {
  return (
    <BaseContextMenu.CheckboxItem
      data-slot="context-menu-checkbox-item"
      checked={checked}
      className={cn(itemClassName, "pl-7", className)}
      {...props}
    >
      <span
        data-slot="context-menu-checkbox-item-indicator"
        className="pointer-events-none absolute left-2 flex size-4 items-center justify-center"
      >
        <BaseContextMenu.CheckboxItemIndicator>
          <CheckIcon aria-hidden className="size-4 text-foreground" />
        </BaseContextMenu.CheckboxItemIndicator>
      </span>
      {children}
    </BaseContextMenu.CheckboxItem>
  );
}

function ContextMenuRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseContextMenu.RadioItem>) {
  return (
    <BaseContextMenu.RadioItem
      data-slot="context-menu-radio-item"
      className={cn(itemClassName, "pl-7", className)}
      {...props}
    >
      <span
        data-slot="context-menu-radio-item-indicator"
        className="pointer-events-none absolute left-2 flex size-4 items-center justify-center"
      >
        <BaseContextMenu.RadioItemIndicator>
          <CircleIcon
            weight="fill"
            aria-hidden
            className="size-2 text-foreground"
          />
        </BaseContextMenu.RadioItemIndicator>
      </span>
      {children}
    </BaseContextMenu.RadioItem>
  );
}

function ContextMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof BaseContextMenu.SubmenuTrigger> & {
  inset?: boolean;
}) {
  return (
    <BaseContextMenu.SubmenuTrigger
      data-slot="context-menu-sub-trigger"
      data-inset={inset || undefined}
      className={cn(
        itemClassName,
        "justify-between data-[popup-open]:bg-accent",
        inset && "pl-7",
        className,
      )}
      {...props}
    >
      <span className="flex items-center gap-2">{children}</span>
      <CaretRightIcon aria-hidden className="ml-auto size-3.5" />
    </BaseContextMenu.SubmenuTrigger>
  );
}

function ContextMenuSubContent({
  className,
  sideOffset = 2,
  alignOffset = -4,
  children,
  ...props
}: React.ComponentProps<typeof BaseContextMenu.Popup> & {
  sideOffset?: number;
  alignOffset?: number;
}) {
  return (
    <BaseContextMenu.Portal>
      <BaseContextMenu.Positioner
        data-slot="context-menu-sub-positioner"
        side="right"
        align="start"
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        className="z-50"
      >
        <BaseContextMenu.Popup
          data-slot="context-menu-sub-content"
          className={cn(
            "max-h-[var(--available-height)] min-w-40 overflow-y-auto rounded-md bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-border outline-none transition-[opacity,transform] duration-100 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
            className,
          )}
          {...props}
        >
          {children}
        </BaseContextMenu.Popup>
      </BaseContextMenu.Positioner>
    </BaseContextMenu.Portal>
  );
}

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
  ContextMenuGroup,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
};

"use client";

import * as React from "react";
import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { CaretDownIcon, CheckIcon, XIcon } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

/**
 * Combobox built on Base UI Combobox — searchable selection control with
 * keyboard navigation, clear button, and optional multi-select chips.
 */
const Combobox = BaseCombobox.Root;
const ComboboxValue = BaseCombobox.Value;
const ComboboxCollection = BaseCombobox.Collection;
const useComboboxFilter = BaseCombobox.useFilter;

function ComboboxInput({
  className,
  inputClassName,
  showClear = false,
  showTrigger = true,
  ...props
}: Omit<React.ComponentProps<typeof BaseCombobox.Input>, "className"> & {
  className?: string;
  inputClassName?: string;
  showClear?: boolean;
  showTrigger?: boolean;
}) {
  return (
    <BaseCombobox.InputGroup
      data-slot="combobox-input-group"
      className={cn(
        "flex h-9 w-full min-w-0 items-center gap-1 rounded-md bg-secondary px-2.5 text-sm text-foreground ring-1 ring-input transition-[color,box-shadow] focus-within:ring-[1.5px] focus-within:ring-ring/50 has-[input:disabled]:pointer-events-none has-[input:disabled]:opacity-50 has-[input[aria-invalid=true]]:ring-destructive",
        className,
      )}
    >
      <BaseCombobox.Input
        data-slot="combobox-input"
        className={cn(
          "h-full min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground",
          inputClassName,
        )}
        {...props}
      />
      {showClear && (
        <BaseCombobox.Clear
          data-slot="combobox-clear"
          aria-label="Clear selection"
          className="inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-[1.5px] focus-visible:ring-ring/50 [&_svg]:size-3.5"
        >
          <XIcon aria-hidden />
        </BaseCombobox.Clear>
      )}
      {showTrigger && (
        <BaseCombobox.Trigger
          data-slot="combobox-trigger"
          aria-label="Toggle options"
          className="inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[1.5px] focus-visible:ring-ring/50 [&_svg]:size-4"
        >
          <CaretDownIcon aria-hidden />
        </BaseCombobox.Trigger>
      )}
    </BaseCombobox.InputGroup>
  );
}

function ComboboxContent({
  className,
  children,
  side = "bottom",
  align = "start",
  sideOffset = 4,
  ...props
}: Omit<
  React.ComponentProps<typeof BaseCombobox.Popup>,
  "className" | "side" | "align"
> &
  Pick<
    React.ComponentProps<typeof BaseCombobox.Positioner>,
    "side" | "align"
  > & {
    className?: string;
    sideOffset?: number;
  }) {
  return (
    <BaseCombobox.Portal>
      <BaseCombobox.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50 w-[var(--anchor-width)]"
      >
        <BaseCombobox.Popup
          data-slot="combobox-content"
          className={cn(
            "max-h-[min(var(--available-height),320px)] overflow-y-auto rounded-md bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-border outline-none transition-[opacity,transform] duration-100 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
            className,
          )}
          {...props}
        >
          {children}
        </BaseCombobox.Popup>
      </BaseCombobox.Positioner>
    </BaseCombobox.Portal>
  );
}

function ComboboxList({
  className,
  ...props
}: Omit<React.ComponentProps<typeof BaseCombobox.List>, "className"> & {
  className?: string;
}) {
  return (
    <BaseCombobox.List
      data-slot="combobox-list"
      className={cn("outline-none", className)}
      {...props}
    />
  );
}

function ComboboxEmpty({
  className,
  ...props
}: Omit<React.ComponentProps<typeof BaseCombobox.Empty>, "className"> & {
  className?: string;
}) {
  return (
    <BaseCombobox.Empty
      data-slot="combobox-empty"
      className={cn(
        "px-2.5 py-4 text-center text-xs text-muted-foreground empty:hidden",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxItem({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof BaseCombobox.Item>, "className"> & {
  className?: string;
}) {
  return (
    <BaseCombobox.Item
      data-slot="combobox-item"
      className={cn(
        "relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2.5 text-sm outline-none select-none data-[highlighted]:bg-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className,
      )}
      {...props}
    >
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <BaseCombobox.ItemIndicator
        data-slot="combobox-item-indicator"
        className="absolute right-2 flex size-4 items-center justify-center"
      >
        <CheckIcon aria-hidden className="size-4" />
      </BaseCombobox.ItemIndicator>
    </BaseCombobox.Item>
  );
}

function ComboboxGroup({
  className,
  ...props
}: Omit<React.ComponentProps<typeof BaseCombobox.Group>, "className"> & {
  className?: string;
}) {
  return (
    <BaseCombobox.Group
      data-slot="combobox-group"
      className={cn("py-0.5", className)}
      {...props}
    />
  );
}

function ComboboxGroupLabel({
  className,
  ...props
}: Omit<React.ComponentProps<typeof BaseCombobox.GroupLabel>, "className"> & {
  className?: string;
}) {
  return (
    <BaseCombobox.GroupLabel
      data-slot="combobox-group-label"
      className={cn(
        "px-2.5 py-1 text-xs font-medium text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxSeparator({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      role="separator"
      data-slot="combobox-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

function ComboboxChips({
  className,
  ...props
}: Omit<React.ComponentProps<typeof BaseCombobox.Chips>, "className"> & {
  className?: string;
}) {
  return (
    <BaseCombobox.Chips
      data-slot="combobox-chips"
      className={cn(
        "flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-md bg-secondary px-2 py-1.5 text-sm text-foreground ring-1 ring-input focus-within:ring-[1.5px] focus-within:ring-ring/50 has-[input:disabled]:pointer-events-none has-[input:disabled]:opacity-50 has-[input[aria-invalid=true]]:ring-destructive has-[input[aria-invalid=true]]:focus-within:ring-destructive/50",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxChip({
  className,
  removeLabel = "Remove",
  children,
  ...props
}: Omit<React.ComponentProps<typeof BaseCombobox.Chip>, "className"> & {
  className?: string;
  removeLabel?: string;
}) {
  return (
    <BaseCombobox.Chip
      data-slot="combobox-chip"
      className={cn(
        "inline-flex items-center gap-1 rounded-sm bg-muted px-1.5 py-0.5 text-xs font-medium text-foreground ring-1 ring-border",
        className,
      )}
      {...props}
    >
      {children}
      <BaseCombobox.ChipRemove
        data-slot="combobox-chip-remove"
        aria-label={removeLabel}
        className="inline-flex size-3.5 cursor-pointer items-center justify-center rounded-xs text-muted-foreground hover:bg-accent hover:text-foreground [&_svg]:size-3"
      >
        <XIcon aria-hidden />
      </BaseCombobox.ChipRemove>
    </BaseCombobox.Chip>
  );
}

export {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxSeparator,
  ComboboxChips,
  ComboboxChip,
  ComboboxValue,
  ComboboxCollection,
  useComboboxFilter,
};

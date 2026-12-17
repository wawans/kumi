"use client";

import * as React from "react";
import { Autocomplete as BaseAutocomplete } from "@base-ui/react/autocomplete";
import { CaretDownIcon, XIcon } from "@phosphor-icons/react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Autocomplete built on Base UI Autocomplete — free-form text input paired
 * with an optional filtered suggestion dropdown. Unlike Combobox, the input
 * value is not constrained to items in the suggestion list.
 */
const Autocomplete = BaseAutocomplete.Root;
const AutocompleteValue = BaseAutocomplete.Value;
const AutocompleteCollection = BaseAutocomplete.Collection;
const useAutocompleteFilter = BaseAutocomplete.useFilter;

const autocompleteInputVariants = cva(
  "flex w-full min-w-0 items-center gap-1 rounded-md bg-secondary text-foreground ring-1 ring-input transition-[color,box-shadow] focus-within:ring-[1.5px] focus-within:ring-ring/50 has-[input:disabled]:pointer-events-none has-[input:disabled]:opacity-50 has-[input[aria-invalid=true]]:ring-destructive has-[input[aria-invalid=true]]:focus-within:ring-destructive/50",
  {
    variants: {
      size: {
        xs: "h-6 px-2 text-xs",
        sm: "h-8 px-2.5 text-xs",
        base: "h-9 px-2.5 text-sm",
        lg: "h-10 px-3 text-sm",
      },
    },
    defaultVariants: {
      size: "base",
    },
  },
);

function AutocompleteInput({
  className,
  inputClassName,
  size,
  showClear = false,
  showTrigger = false,
  ...props
}: Omit<React.ComponentProps<typeof BaseAutocomplete.Input>, "className" | "size"> &
  VariantProps<typeof autocompleteInputVariants> & {
    className?: string;
    inputClassName?: string;
    showClear?: boolean;
    showTrigger?: boolean;
  }) {
  return (
    <BaseAutocomplete.InputGroup
      data-slot="autocomplete-input-group"
      data-size={size ?? "base"}
      className={cn(autocompleteInputVariants({ size }), className)}
    >
      <BaseAutocomplete.Input
        data-slot="autocomplete-input"
        className={cn(
          "h-full min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground",
          inputClassName,
        )}
        {...props}
      />
      {showClear && (
        <BaseAutocomplete.Clear
          data-slot="autocomplete-clear"
          aria-label="Clear input"
          className="inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-[1.5px] focus-visible:ring-ring/50 [&_svg]:size-3.5"
        >
          <XIcon aria-hidden />
        </BaseAutocomplete.Clear>
      )}
      {showTrigger && (
        <BaseAutocomplete.Trigger
          data-slot="autocomplete-trigger"
          aria-label="Toggle suggestions"
          className="inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[1.5px] focus-visible:ring-ring/50 [&_svg]:size-4"
        >
          <CaretDownIcon aria-hidden />
        </BaseAutocomplete.Trigger>
      )}
    </BaseAutocomplete.InputGroup>
  );
}

function AutocompleteContent({
  className,
  children,
  side = "bottom",
  align = "start",
  sideOffset = 4,
  ...props
}: Omit<
  React.ComponentProps<typeof BaseAutocomplete.Popup>,
  "className" | "side" | "align"
> &
  Pick<
    React.ComponentProps<typeof BaseAutocomplete.Positioner>,
    "side" | "align"
  > & {
    className?: string;
    sideOffset?: number;
  }) {
  return (
    <BaseAutocomplete.Portal>
      <BaseAutocomplete.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50 w-[var(--anchor-width)]"
      >
        <BaseAutocomplete.Popup
          data-slot="autocomplete-content"
          className={cn(
            "max-h-[min(var(--available-height),320px)] overflow-y-auto rounded-md bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-border outline-none transition-[opacity,transform] duration-100 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
            className,
          )}
          {...props}
        >
          {children}
        </BaseAutocomplete.Popup>
      </BaseAutocomplete.Positioner>
    </BaseAutocomplete.Portal>
  );
}

function AutocompleteList({
  className,
  ...props
}: Omit<React.ComponentProps<typeof BaseAutocomplete.List>, "className"> & {
  className?: string;
}) {
  return (
    <BaseAutocomplete.List
      data-slot="autocomplete-list"
      className={cn("outline-none", className)}
      {...props}
    />
  );
}

function AutocompleteEmpty({
  className,
  ...props
}: Omit<React.ComponentProps<typeof BaseAutocomplete.Empty>, "className"> & {
  className?: string;
}) {
  return (
    <BaseAutocomplete.Empty
      data-slot="autocomplete-empty"
      className={cn(
        "px-2.5 py-4 text-center text-xs text-muted-foreground empty:hidden",
        className,
      )}
      {...props}
    />
  );
}

function AutocompleteItem({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof BaseAutocomplete.Item>, "className"> & {
  className?: string;
}) {
  return (
    <BaseAutocomplete.Item
      data-slot="autocomplete-item"
      className={cn(
        "relative flex cursor-default items-center gap-2 rounded-sm px-2.5 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
    </BaseAutocomplete.Item>
  );
}

function AutocompleteGroup({
  className,
  ...props
}: Omit<React.ComponentProps<typeof BaseAutocomplete.Group>, "className"> & {
  className?: string;
}) {
  return (
    <BaseAutocomplete.Group
      data-slot="autocomplete-group"
      className={cn("py-0.5", className)}
      {...props}
    />
  );
}

function AutocompleteGroupLabel({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof BaseAutocomplete.GroupLabel>,
  "className"
> & {
  className?: string;
}) {
  return (
    <BaseAutocomplete.GroupLabel
      data-slot="autocomplete-group-label"
      className={cn(
        "px-2.5 py-1 text-xs font-medium text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

function AutocompleteSeparator({
  className,
  ...props
}: Omit<React.ComponentProps<typeof BaseAutocomplete.Separator>, "className"> & {
  className?: string;
}) {
  return (
    <BaseAutocomplete.Separator
      data-slot="autocomplete-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

export {
  Autocomplete,
  AutocompleteInput,
  AutocompleteContent,
  AutocompleteList,
  AutocompleteItem,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteSeparator,
  AutocompleteValue,
  AutocompleteCollection,
  useAutocompleteFilter,
  autocompleteInputVariants,
};

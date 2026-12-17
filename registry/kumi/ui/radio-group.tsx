"use client";

import * as React from "react";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const radioGroupVariants = cva("flex flex-col gap-2", {
  variants: {
    orientation: {
      vertical: "flex-col",
      horizontal: "flex-row items-center gap-4",
    },
  },
  defaultVariants: { orientation: "vertical" },
});

export type RadioGroupProps = Omit<
  React.ComponentProps<typeof BaseRadioGroup>,
  "className"
> &
  VariantProps<typeof radioGroupVariants> & { className?: string };

const RadioGroup = React.forwardRef<
  React.ElementRef<typeof BaseRadioGroup>,
  RadioGroupProps
>(({ className, orientation, ...props }, ref) => (
  <BaseRadioGroup
    ref={ref}
    data-slot="radio-group"
    data-orientation={orientation ?? "vertical"}
    className={cn(radioGroupVariants({ orientation }), className)}
    {...props}
  />
));
RadioGroup.displayName = "RadioGroup";

const radioVariants = cva(
  "flex shrink-0 items-center justify-center rounded-full bg-secondary ring-[1.5px] ring-input transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/50 aria-invalid:ring-destructive data-[checked]:ring-primary data-disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "size-4",
        base: "size-[18px]",
        lg: "size-5",
      },
    },
    defaultVariants: { size: "base" },
  },
);

export type RadioGroupItemProps = Omit<
  React.ComponentProps<typeof BaseRadio.Root>,
  "className"
> &
  VariantProps<typeof radioVariants> & { className?: string };

const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof BaseRadio.Root>,
  RadioGroupItemProps
>(({ className, size, children, ...props }, ref) => (
  <BaseRadio.Root
    ref={ref}
    data-slot="radio-group-item"
    data-size={size ?? "base"}
    className={cn(radioVariants({ size }), className)}
    {...props}
  >
    <BaseRadio.Indicator data-slot="radio-group-indicator">
      {/* block is required: an inline span ignores size-* and collapses */}
      <span
        data-slot="radio-group-dot"
        className={cn(
          "block rounded-full bg-primary",
          size === "sm" ? "size-[7px]" : size === "lg" ? "size-3" : "size-2.5",
        )}
      />
    </BaseRadio.Indicator>
    {children}
  </BaseRadio.Root>
));
RadioGroupItem.displayName = "RadioGroupItem";

export { RadioGroup, RadioGroupItem, radioGroupVariants, radioVariants };

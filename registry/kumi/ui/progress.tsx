"use client";

import * as React from "react";
import { Progress as BaseProgress } from "@base-ui/react/progress";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const progressIndicatorVariants = cva("h-full transition-[width] duration-300", {
  variants: {
    variant: {
      primary: "bg-primary",
      info: "bg-info",
      success: "bg-success",
      warning: "bg-warning",
      destructive: "bg-destructive",
    },
  },
  defaultVariants: { variant: "primary" },
});

export interface ProgressProps
  extends Omit<
    React.ComponentProps<typeof BaseProgress.Root>,
    "className"
  > {
  className?: string;
  /** Optional heading rendered above the track (label left, value right). */
  label?: React.ReactNode;
  indicatorClassName?: string;
  variant?: VariantProps<typeof progressIndicatorVariants>["variant"];
}

/**
 * Progress bar on Base UI Progress (aria-valuenow/min/max handled by the
 * primitive). Pass `label` for a clean label/value header above the track.
 */
const Progress = React.forwardRef<
  React.ElementRef<typeof BaseProgress.Root>,
  ProgressProps
>(
  (
    { className, label, indicatorClassName, variant, value, children, ...props },
    ref,
  ) => (
    <BaseProgress.Root
      ref={ref}
      value={value}
      data-slot="progress"
      data-variant={variant ?? "primary"}
      className={cn("flex w-full flex-col gap-1.5", className)}
      {...props}
    >
      {label != null && (
        <div className="flex items-center justify-between gap-2">
          <BaseProgress.Label
            data-slot="progress-label"
            className="text-sm font-medium"
          >
            {label}
          </BaseProgress.Label>
          <BaseProgress.Value
            data-slot="progress-value"
            className="text-xs text-muted-foreground tabular-nums"
          />
        </div>
      )}
      <BaseProgress.Track
        data-slot="progress-track"
        className="h-2 w-full overflow-hidden rounded-full bg-muted"
      >
        <BaseProgress.Indicator
          data-slot="progress-indicator"
          data-variant={variant ?? "primary"}
          className={cn(
            progressIndicatorVariants({ variant }),
            indicatorClassName,
          )}
        />
      </BaseProgress.Track>
      {children}
    </BaseProgress.Root>
  ),
);
Progress.displayName = "Progress";

export { Progress, progressIndicatorVariants };

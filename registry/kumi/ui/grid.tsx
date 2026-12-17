import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const gridVariants = cva("grid", {
  variants: {
    variant: {
      default: "grid-cols-1",
      "2up": "grid-cols-1 sm:grid-cols-2",
      "3up": "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
      "4up": "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
      "2-1": "grid-cols-1 lg:grid-cols-3 [&>*:first-child]:lg:col-span-2",
      "1-2": "grid-cols-1 lg:grid-cols-3 [&>*:last-child]:lg:col-span-2",
    },
    gap: {
      none: "gap-0",
      sm: "gap-2",
      base: "gap-4",
      lg: "gap-6",
    },
  },
  defaultVariants: {
    variant: "2up",
    gap: "base",
  },
});

export interface GridProps
  extends Omit<React.ComponentProps<"div">, "className">,
    VariantProps<typeof gridVariants> {
  className?: string;
}

/** Responsive layout preset over CSS Grid (custom composition). */
const Grid = React.forwardRef<HTMLDivElement, GridProps>(
  ({ className, variant, gap, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="grid"
      data-variant={variant ?? "2up"}
      className={cn(gridVariants({ variant, gap }), className)}
      {...props}
    />
  ),
);
Grid.displayName = "Grid";

const gridItemVariants = cva("min-w-0", {
  variants: {
    span: {
      1: "col-span-1",
      2: "sm:col-span-2",
      3: "lg:col-span-3",
      full: "col-span-full",
    },
  },
  defaultVariants: {
    span: 1,
  },
});

export interface GridItemProps
  extends Omit<React.ComponentProps<"div">, "className">,
    VariantProps<typeof gridItemVariants> {
  className?: string;
}

const GridItem = React.forwardRef<HTMLDivElement, GridItemProps>(
  ({ className, span, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="grid-item"
      className={cn(gridItemVariants({ span }), className)}
      {...props}
    />
  ),
);
GridItem.displayName = "GridItem";

export { Grid, GridItem, gridVariants, gridItemVariants };

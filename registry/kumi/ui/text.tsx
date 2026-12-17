import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const textVariants = cva("text-foreground", {
  variants: {
    variant: {
      heading1: "text-2xl font-semibold tracking-tight leading-tight",
      heading2: "text-lg font-semibold tracking-tight leading-snug",
      heading3: "text-base font-semibold leading-snug",
      body: "text-sm leading-relaxed",
      bold: "text-sm font-medium leading-relaxed",
      secondary: "text-sm leading-relaxed text-muted-foreground",
      caption: "text-xs leading-normal text-muted-foreground",
      mono: "font-mono text-xs leading-normal",
      eyebrow:
        "text-xs font-semibold tracking-wide text-muted-foreground uppercase",
    },
    size: {
      xs: "text-xs",
      sm: "text-sm",
      base: "text-base",
      lg: "text-lg",
    },
  },
  defaultVariants: {
    variant: "body",
  },
});

type TextVariant = NonNullable<VariantProps<typeof textVariants>["variant"]>;

const DEFAULT_ELEMENT: Record<TextVariant, React.ElementType> = {
  heading1: "h1",
  heading2: "h2",
  heading3: "h3",
  body: "p",
  bold: "p",
  secondary: "p",
  caption: "span",
  mono: "code",
  eyebrow: "span",
};

export interface TextProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "className">,
    VariantProps<typeof textVariants> {
  className?: string;
  /** Override the default semantic element (e.g. "span", "h2", "div"). */
  as?: React.ElementType;
}

/**
 * Typed typography primitive (custom composition). Picks a sensible semantic
 * HTML element per variant while keeping all colors token-driven.
 */
function Text({
  variant = "body",
  size,
  as,
  className,
  ...props
}: TextProps) {
  const Component = as ?? DEFAULT_ELEMENT[variant ?? "body"];
  return (
    <Component
      data-slot="text"
      data-variant={variant ?? "body"}
      className={cn(textVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Text, textVariants };

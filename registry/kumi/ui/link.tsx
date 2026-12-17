import * as React from "react";
import { ArrowSquareOutIcon } from "@phosphor-icons/react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const linkVariants = cva(
  "inline rounded-sm font-medium underline-offset-4 outline-none transition-colors focus-visible:ring-[1.5px] focus-visible:ring-ring/50 [&_svg]:inline [&_svg]:size-[0.9em] [&_svg]:shrink-0 [&_svg]:align-[-0.125em]",
  {
    variants: {
      variant: {
        inline: "text-info-tint-foreground underline hover:opacity-80",
        current: "text-current underline hover:opacity-80",
        plain: "text-info-tint-foreground no-underline hover:underline",
        // Non-breaking aliases
        default: "text-info-tint-foreground underline hover:opacity-80",
        muted: "text-muted-foreground no-underline hover:text-foreground hover:underline",
      },
    },
    defaultVariants: { variant: "inline" },
  },
);

function LinkExternalIcon({
  className,
  ...props
}: React.ComponentProps<typeof ArrowSquareOutIcon>) {
  return (
    <ArrowSquareOutIcon
      aria-hidden="true"
      data-slot="link-external-icon"
      className={cn("ml-1 inline size-[0.9em] align-[-0.125em]", className)}
      {...props}
    />
  );
}

export interface LinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "className">,
    VariantProps<typeof linkVariants> {
  className?: string;
  /** Opens in a new tab and appends an external-link icon. */
  external?: boolean;
}

/** Styled anchor (custom composition). For button-styled links use Button's render prop. */
const LinkRoot = React.forwardRef<HTMLAnchorElement, LinkProps>(
  (
    { className, variant, external = false, children, target, rel, ...props },
    ref,
  ) => (
    <a
      ref={ref}
      data-slot="link"
      data-variant={variant ?? "inline"}
      data-external={external || undefined}
      target={external ? (target ?? "_blank") : target}
      rel={external ? (rel ?? "noopener noreferrer") : rel}
      className={cn(linkVariants({ variant }), className)}
      {...props}
    >
      {children}
      {external && <LinkExternalIcon />}
    </a>
  ),
);
LinkRoot.displayName = "Link";

const Link = Object.assign(LinkRoot, {
  ExternalIcon: LinkExternalIcon,
});

export { Link, LinkExternalIcon, linkVariants };

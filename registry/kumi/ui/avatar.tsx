"use client";

import * as React from "react";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const avatarVariants = cva(
  "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted ring-1 ring-border select-none",
  {
    variants: {
      size: {
        sm: "size-7 text-[10px]",
        base: "size-9 text-xs",
        lg: "size-11 text-sm",
      },
    },
    defaultVariants: { size: "base" },
  },
);

export type AvatarProps = Omit<
  React.ComponentProps<typeof BaseAvatar.Root>,
  "className"
> &
  VariantProps<typeof avatarVariants> & { className?: string };

const Avatar = React.forwardRef<
  React.ElementRef<typeof BaseAvatar.Root>,
  AvatarProps
>(({ className, size, ...props }, ref) => (
  <BaseAvatar.Root
    ref={ref}
    data-slot="avatar"
    data-size={size ?? "base"}
    className={cn(avatarVariants({ size }), className)}
    {...props}
  />
));
Avatar.displayName = "Avatar";

const AvatarImage = React.forwardRef<
  React.ElementRef<typeof BaseAvatar.Image>,
  React.ComponentProps<typeof BaseAvatar.Image>
>(({ className, ...props }, ref) => (
  <BaseAvatar.Image
    ref={ref}
    data-slot="avatar-image"
    className={cn("aspect-square size-full object-cover", className)}
    {...props}
  />
));
AvatarImage.displayName = "AvatarImage";

const AvatarFallback = React.forwardRef<
  React.ElementRef<typeof BaseAvatar.Fallback>,
  React.ComponentProps<typeof BaseAvatar.Fallback>
>(({ className, ...props }, ref) => (
  <BaseAvatar.Fallback
    ref={ref}
    data-slot="avatar-fallback"
    className={cn(
      "flex size-full items-center justify-center font-medium text-muted-foreground",
      className,
    )}
    {...props}
  />
));
AvatarFallback.displayName = "AvatarFallback";

export { Avatar, AvatarImage, AvatarFallback, avatarVariants };

import * as React from "react";
import {
  CaretLeftIcon,
  CaretRightIcon,
  DotsThreeIcon,
} from "@phosphor-icons/react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Computes a compact page list with `"ellipsis"` placeholders around the
 * current page (1-indexed). Always shows first and last pages.
 */
function getPaginationRange(
  page: number,
  totalPages: number,
  siblingCount = 1,
): Array<number | "ellipsis"> {
  const totalSlots = siblingCount * 2 + 5;
  if (totalPages <= totalSlots) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const leftSibling = Math.max(page - siblingCount, 1);
  const rightSibling = Math.min(page + siblingCount, totalPages);
  const showLeftDots = leftSibling > 2;
  const showRightDots = rightSibling < totalPages - 1;

  if (!showLeftDots && showRightDots) {
    const leftCount = 3 + 2 * siblingCount;
    const leftRange = Array.from({ length: leftCount }, (_, i) => i + 1);
    return [...leftRange, "ellipsis", totalPages];
  }

  if (showLeftDots && !showRightDots) {
    const rightCount = 3 + 2 * siblingCount;
    const rightRange = Array.from(
      { length: rightCount },
      (_, i) => totalPages - rightCount + 1 + i,
    );
    return [1, "ellipsis", ...rightRange];
  }

  const middleRange = Array.from(
    { length: rightSibling - leftSibling + 1 },
    (_, i) => leftSibling + i,
  );
  return [1, "ellipsis", ...middleRange, "ellipsis", totalPages];
}

/** Composable pagination navigation built on Button (custom composition). */
function Pagination({
  className,
  ...props
}: React.ComponentProps<"nav">) {
  return (
    <nav
      role="navigation"
      aria-label="Pagination"
      data-slot="pagination"
      className={cn("flex items-center", className)}
      {...props}
    />
  );
}

function PaginationContent({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex flex-wrap items-center gap-1", className)}
      {...props}
    />
  );
}

function PaginationItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="pagination-item"
      className={cn("inline-flex", className)}
      {...props}
    />
  );
}

export interface PaginationButtonProps extends ButtonProps {
  isActive?: boolean;
}

function PaginationButton({
  isActive = false,
  size = "sm",
  shape = "square",
  variant,
  className,
  ...props
}: PaginationButtonProps) {
  return (
    <Button
      data-slot="pagination-button"
      aria-current={isActive ? "page" : undefined}
      variant={variant ?? (isActive ? "primary" : "ghost")}
      size={size}
      shape={shape}
      className={cn("tabular-nums", className)}
      {...props}
    />
  );
}

function PaginationPrevious({
  className,
  children,
  ...props
}: Omit<ButtonProps, "shape">) {
  return (
    <Button
      data-slot="pagination-previous"
      aria-label="Go to previous page"
      variant="secondary"
      size="sm"
      className={cn("gap-1 px-2.5", className)}
      {...props}
    >
      <CaretLeftIcon aria-hidden />
      {children ?? <span className="hidden sm:inline">Previous</span>}
    </Button>
  );
}

function PaginationNext({
  className,
  children,
  ...props
}: Omit<ButtonProps, "shape">) {
  return (
    <Button
      data-slot="pagination-next"
      aria-label="Go to next page"
      variant="secondary"
      size="sm"
      className={cn("gap-1 px-2.5", className)}
      {...props}
    >
      {children ?? <span className="hidden sm:inline">Next</span>}
      <CaretRightIcon aria-hidden />
    </Button>
  );
}

function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="pagination-ellipsis"
      className={cn(
        "inline-flex size-8 items-center justify-center text-muted-foreground [&_svg]:size-4",
        className,
      )}
      {...props}
    >
      <DotsThreeIcon aria-hidden />
      <span className="sr-only">More pages</span>
    </span>
  );
}

export {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationButton,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
  getPaginationRange,
};

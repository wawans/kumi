"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/* Scrollspy hook ----------------------------------------------------------- */

export interface UseTableOfContentsActiveIdOptions {
  /** Section element IDs in document order. */
  ids: string[];
  /** Distance (px) from top of viewport or scroll container to activation line. */
  offset?: number;
  /** Custom scroll container element (defaults to window/viewport). */
  root?: HTMLElement | null;
  /** Sync initial/hashchange state from `window.location.hash` (default true). */
  trackHash?: boolean;
}

export interface UseTableOfContentsActiveIdResult {
  activeId: string | null;
  /** Pin a section as active immediately (useful during smooth scrolling). */
  selectSection: (id: string) => void;
}

/**
 * SSR-safe scroll-tracking hook for TableOfContents. Tracks which section ID
 * has crossed the top activation line (`offset`), with click-pinning so short
 * sections stay highlighted while smooth scrolling settles.
 */
function useTableOfContentsActiveId({
  ids,
  offset = 0,
  root = null,
  trackHash = true,
}: UseTableOfContentsActiveIdOptions): UseTableOfContentsActiveIdResult {
  const [activeId, setActiveId] = React.useState<string | null>(
    () => ids[0] ?? null,
  );
  const pinnedUntilRef = React.useRef<number>(0);

  const idsKey = ids.join("\0");

  const selectSection = React.useCallback((id: string) => {
    pinnedUntilRef.current = Date.now() + 650;
    setActiveId(id);
  }, []);

  React.useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof document === "undefined" ||
      ids.length === 0
    )
      return;

    const readHash = (): boolean => {
      if (!trackHash) return false;
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && ids.includes(hash)) {
        pinnedUntilRef.current = Date.now() + 650;
        setActiveId(hash);
        return true;
      }
      return false;
    };

    const computeActive = () => {
      if (Date.now() < pinnedUntilRef.current) return;

      const rootTop = root ? root.getBoundingClientRect().top : 0;
      const threshold = rootTop + offset + 8;

      let current: string | null = ids[0] ?? null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= threshold) {
          current = id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    if (!readHash()) {
      computeActive();
    }

    const target: EventTarget = root ?? window;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(computeActive);
    };

    target.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    if (trackHash) window.addEventListener("hashchange", readHash);

    return () => {
      cancelAnimationFrame(raf);
      target.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (trackHash) window.removeEventListener("hashchange", readHash);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idsKey, offset, root, trackHash]);

  return { activeId, selectSection };
}

/* Components --------------------------------------------------------------- */

const TableOfContentsRoot = React.forwardRef<
  HTMLElement,
  React.ComponentProps<"nav">
>(({ className, "aria-label": ariaLabel = "Table of contents", ...props }, ref) => (
  <nav
    ref={ref}
    aria-label={ariaLabel}
    data-slot="table-of-contents"
    className={cn("grid gap-2 text-sm", className)}
    {...props}
  />
));
TableOfContentsRoot.displayName = "TableOfContents";

const TableOfContentsTitle = React.forwardRef<
  HTMLParagraphElement,
  React.ComponentProps<"p">
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    data-slot="table-of-contents-title"
    className={cn(
      "text-xs font-semibold tracking-wide text-muted-foreground uppercase",
      className,
    )}
    {...props}
  />
));
TableOfContentsTitle.displayName = "TableOfContentsTitle";

const TableOfContentsList = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<"ul">
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    data-slot="table-of-contents-list"
    className={cn("grid gap-0.5 border-l border-border", className)}
    {...props}
  />
));
TableOfContentsList.displayName = "TableOfContentsList";

export interface TableOfContentsItemProps
  extends Omit<React.ComponentProps<"a">, "className"> {
  className?: string;
  active?: boolean;
  /** Swap the default `<a>` for a `<button>` or framework router `<Link>`. */
  render?: React.ReactElement<Record<string, unknown>>;
}

const itemClasses = (active: boolean, indented = false) =>
  cn(
    "block w-full cursor-pointer border-l-2 -ml-px py-1 text-left text-xs leading-snug transition-colors outline-none focus-visible:ring-[1.5px] focus-visible:ring-ring/50 rounded-r-sm",
    indented ? "pl-5 pr-2" : "pl-3 pr-2",
    active
      ? "border-foreground font-medium text-foreground"
      : "border-transparent text-muted-foreground hover:border-muted-foreground/40 hover:text-foreground",
  );

const IndentContext = React.createContext(false);

const TableOfContentsItem = React.forwardRef<
  HTMLAnchorElement,
  TableOfContentsItemProps
>(({ className, active = false, render, children, ...props }, ref) => {
  const indented = React.useContext(IndentContext);
  const classes = cn(itemClasses(active, indented), className);

  const element = render ? (
    React.cloneElement(render, {
      ...props,
      ...render.props,
      "data-slot": "table-of-contents-item",
      "data-active": active || undefined,
      "aria-current": active ? "location" : undefined,
      className: cn(classes, render.props.className as string | undefined),
      children: render.props.children ?? children,
    })
  ) : (
    <a
      ref={ref}
      data-slot="table-of-contents-item"
      data-active={active || undefined}
      aria-current={active ? "location" : undefined}
      className={classes}
      {...props}
    >
      {children}
    </a>
  );

  return <li className="list-none">{element}</li>;
});
TableOfContentsItem.displayName = "TableOfContentsItem";

export interface TableOfContentsGroupProps
  extends Omit<React.ComponentProps<"li">, "className"> {
  className?: string;
  label: string;
  /** When set, renders the group label as a clickable link. */
  href?: string;
  active?: boolean;
}

const TableOfContentsGroup = React.forwardRef<
  HTMLLIElement,
  TableOfContentsGroupProps
>(({ className, label, href, active = false, children, ...props }, ref) => (
  <li
    ref={ref}
    data-slot="table-of-contents-group"
    className={cn("list-none pt-1.5 first:pt-0", className)}
    {...props}
  >
    {href ? (
      <a
        href={href}
        data-active={active || undefined}
        aria-current={active ? "location" : undefined}
        className={itemClasses(active, false)}
      >
        {label}
      </a>
    ) : (
      <span className="block py-1 pl-3 text-xs font-medium text-foreground">
        {label}
      </span>
    )}
    {children && (
      <IndentContext.Provider value={true}>
        <ul className="grid gap-0.5">{children}</ul>
      </IndentContext.Provider>
    )}
  </li>
));
TableOfContentsGroup.displayName = "TableOfContentsGroup";

const TableOfContents = Object.assign(TableOfContentsRoot, {
  Title: TableOfContentsTitle,
  List: TableOfContentsList,
  Item: TableOfContentsItem,
  Group: TableOfContentsGroup,
});

export {
  TableOfContents,
  TableOfContentsTitle,
  TableOfContentsList,
  TableOfContentsItem,
  TableOfContentsGroup,
  useTableOfContentsActiveId,
};

"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

type FlowOrientation = "horizontal" | "vertical";
type FlowAlign = "start" | "center";

interface FlowContextValue {
  orientation: FlowOrientation;
  align: FlowAlign;
}

const FlowContext = React.createContext<FlowContextValue>({
  orientation: "horizontal",
  align: "start",
});

interface ConnectorEdge {
  id: string;
  d: string;
  disabled: boolean;
}

function getParallelBranches(el: HTMLElement): HTMLElement[] {
  const list = el.querySelector<HTMLElement>(":scope > [data-flow-parallel-list]");
  const container = list ?? el;
  return Array.from(container.children).filter(
    (c): c is HTMLElement => c instanceof HTMLElement,
  );
}

function getEntryNodes(el: HTMLElement): HTMLElement[] {
  const slot = el.dataset.flowSlot;
  if (slot === "node") return [el];
  if (slot === "parallel") {
    return getParallelBranches(el).flatMap((child) => getEntryNodes(child));
  }
  if (slot === "list") {
    const first = Array.from(el.children).find(
      (c): c is HTMLElement => c instanceof HTMLElement,
    );
    return first ? getEntryNodes(first) : [];
  }
  return [];
}

function getExitNodes(el: HTMLElement): HTMLElement[] {
  const slot = el.dataset.flowSlot;
  if (slot === "node") return [el];
  if (slot === "parallel") {
    return getParallelBranches(el).flatMap((child) => getExitNodes(child));
  }
  if (slot === "list") {
    const kids = Array.from(el.children).filter(
      (c): c is HTMLElement => c instanceof HTMLElement,
    );
    const last = kids[kids.length - 1];
    return last ? getExitNodes(last) : [];
  }
  return [];
}

function collectSequentialEdges(
  container: HTMLElement,
  pairs: Array<[HTMLElement, HTMLElement]>,
) {
  const kids = Array.from(container.children).filter(
    (c): c is HTMLElement => c instanceof HTMLElement && Boolean(c.dataset.flowSlot),
  );

  for (let i = 0; i < kids.length - 1; i++) {
    const froms = getExitNodes(kids[i]);
    const tos = getEntryNodes(kids[i + 1]);
    for (const from of froms) {
      for (const to of tos) {
        pairs.push([from, to]);
      }
    }
  }

  for (const kid of kids) {
    if (kid.dataset.flowSlot === "parallel") {
      for (const branch of getParallelBranches(kid)) {
        if (branch.dataset.flowSlot === "list") {
          collectSequentialEdges(branch, pairs);
        }
      }
    } else if (kid.dataset.flowSlot === "list") {
      collectSequentialEdges(kid, pairs);
    }
  }
}

export interface FlowProps extends React.ComponentProps<"div"> {
  orientation?: FlowOrientation;
  align?: FlowAlign;
}

/**
 * Flow — directed workflow/architecture diagram with automatic SVG connectors,
 * parallel branching (`Flow.Parallel`), nested step sequences (`Flow.List`),
 * custom connector anchors (`Flow.Anchor`), disabled dimming, and drag-to-pan
 * when content overflows.
 */
function FlowRoot({
  orientation = "horizontal",
  align = "start",
  className,
  children,
  ...props
}: FlowProps) {
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLDivElement>(null);
  const [edges, setEdges] = React.useState<ConnectorEdge[]>([]);
  const [canvasSize, setCanvasSize] = React.useState({ width: 0, height: 0 });
  const dragRef = React.useRef<{
    active: boolean;
    startX: number;
    startY: number;
    scrollLeft: number;
    scrollTop: number;
  }>({ active: false, startX: 0, startY: 0, scrollLeft: 0, scrollTop: 0 });

  const recompute = React.useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const canvasRect = canvas.getBoundingClientRect();
    setCanvasSize({
      width: canvas.scrollWidth,
      height: canvas.scrollHeight,
    });

    const listEl = canvas.querySelector<HTMLElement>(":scope > [data-flow-root-list]");
    if (!listEl) return;

    const pairs: Array<[HTMLElement, HTMLElement]> = [];
    collectSequentialEdges(listEl, pairs);

    const nextEdges: ConnectorEdge[] = pairs.map(([fromNode, toNode], idx) => {
      const fromEl =
        fromNode.querySelector<HTMLElement>(
          '[data-flow-anchor="start"], [data-flow-anchor="both"]',
        ) ?? fromNode;
      const toEl =
        toNode.querySelector<HTMLElement>(
          '[data-flow-anchor="end"], [data-flow-anchor="both"]',
        ) ?? toNode;

      const a = fromEl.getBoundingClientRect();
      const b = toEl.getBoundingClientRect();

      let x1: number;
      let y1: number;
      let x2: number;
      let y2: number;
      let d: string;

      if (orientation === "horizontal") {
        x1 = a.right - canvasRect.left;
        y1 = a.top + a.height / 2 - canvasRect.top;
        x2 = b.left - canvasRect.left;
        y2 = b.top + b.height / 2 - canvasRect.top;
        const midX = x1 + (x2 - x1) * 0.5;
        d = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
      } else {
        x1 = a.left + a.width / 2 - canvasRect.left;
        y1 = a.bottom - canvasRect.top;
        x2 = b.left + b.width / 2 - canvasRect.left;
        y2 = b.top - canvasRect.top;
        const midY = y1 + (y2 - y1) * 0.5;
        d = `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
      }

      const disabled =
        fromNode.dataset.flowDisabled === "true" ||
        toNode.dataset.flowDisabled === "true";

      return { id: `e-${idx}`, d, disabled };
    });

    setEdges(nextEdges);
  }, [orientation]);

  useIsomorphicLayoutEffect(() => {
    recompute();
    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => recompute());
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [recompute, children, align]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const vp = viewportRef.current;
    if (!vp) return;
    if (vp.scrollWidth <= vp.clientWidth && vp.scrollHeight <= vp.clientHeight) {
      return;
    }
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      scrollLeft: vp.scrollLeft,
      scrollTop: vp.scrollTop,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !viewportRef.current) return;
    viewportRef.current.scrollLeft =
      dragRef.current.scrollLeft - (e.clientX - dragRef.current.startX);
    viewportRef.current.scrollTop =
      dragRef.current.scrollTop - (e.clientY - dragRef.current.startY);
  };

  const endDrag = () => {
    dragRef.current.active = false;
  };

  return (
    <FlowContext.Provider value={{ orientation, align }}>
      <div
        ref={viewportRef}
        data-slot="flow"
        data-orientation={orientation}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        className={cn(
          "relative w-full overflow-auto select-none",
          className,
        )}
        {...props}
      >
        <div ref={canvasRef} className="relative w-fit p-2">
          <svg
            aria-hidden="true"
            width={canvasSize.width}
            height={canvasSize.height}
            className="pointer-events-none absolute inset-0 overflow-visible"
          >
            {edges.map((edge) => (
              <path
                key={edge.id}
                d={edge.d}
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                className={cn(
                  "text-muted-foreground/50 transition-opacity",
                  edge.disabled && "opacity-30",
                )}
              />
            ))}
          </svg>
          <ol
            data-flow-root-list=""
            className={cn(
              "relative z-10 flex list-none",
              orientation === "horizontal"
                ? cn("flex-row gap-10", align === "center" ? "items-center" : "items-start")
                : cn("flex-col gap-8", align === "center" ? "items-center" : "items-start"),
            )}
          >
            {children}
          </ol>
        </div>
      </div>
    </FlowContext.Provider>
  );
}

export interface FlowNodeProps extends React.ComponentProps<"li"> {
  disabled?: boolean;
  /** Replace the default card element with a custom element. */
  render?: React.ReactElement<Record<string, unknown>>;
}

function FlowNode({
  disabled = false,
  render,
  className,
  children,
  ...props
}: FlowNodeProps) {
  const defaultClasses = cn(
    "relative inline-flex shrink-0 items-center justify-center rounded-lg bg-card px-3 py-2 text-xs font-medium text-card-foreground shadow-xs ring-1 ring-border",
    disabled && "opacity-50",
    className,
  );

  if (render) {
    return React.cloneElement(render, {
      ...props,
      ...render.props,
      "data-slot": "flow-node",
      "data-flow-slot": "node",
      "data-flow-disabled": disabled ? "true" : undefined,
      "data-disabled": disabled || undefined,
      className: cn(
        disabled && "opacity-50",
        className,
        render.props.className as string | undefined,
      ),
      children: render.props.children ?? children,
    });
  }

  return (
    <li
      data-slot="flow-node"
      data-flow-slot="node"
      data-flow-disabled={disabled ? "true" : undefined}
      data-disabled={disabled || undefined}
      className={defaultClasses}
      {...props}
    >
      {children}
    </li>
  );
}

export interface FlowParallelProps extends React.ComponentProps<"li"> {
  align?: "start" | "end";
}

function FlowParallel({
  align = "start",
  className,
  children,
  ...props
}: FlowParallelProps) {
  const { orientation } = React.useContext(FlowContext);

  return (
    <li
      data-slot="flow-parallel"
      data-flow-slot="parallel"
      className="list-none"
      {...props}
    >
      <ul
        data-flow-parallel-list=""
        className={cn(
          "flex list-none",
          orientation === "horizontal"
            ? cn("flex-col gap-3", align === "end" ? "items-end" : "items-start")
            : cn("flex-row gap-4", align === "end" ? "items-end" : "items-start"),
          className,
        )}
      >
        {children}
      </ul>
    </li>
  );
}

function FlowList({ className, children, ...props }: React.ComponentProps<"ol">) {
  const { orientation, align } = React.useContext(FlowContext);

  return (
    <ol
      data-slot="flow-list"
      data-flow-slot="list"
      className={cn(
        "flex list-none",
        orientation === "horizontal"
          ? cn("flex-row gap-10", align === "center" ? "items-center" : "items-start")
          : cn("flex-col gap-8", align === "center" ? "items-center" : "items-start"),
        className,
      )}
      {...props}
    >
      {children}
    </ol>
  );
}

export interface FlowAnchorProps extends React.ComponentProps<"div"> {
  /** `"start"` for outgoing connectors, `"end"` for incoming, omitted for both. */
  type?: "start" | "end";
}

function FlowAnchor({
  type,
  className,
  children,
  ...props
}: FlowAnchorProps) {
  return (
    <div
      data-slot="flow-anchor"
      data-flow-anchor={type ?? "both"}
      className={cn("inline-flex items-center", className)}
      {...props}
    >
      {children}
    </div>
  );
}

const Flow = Object.assign(FlowRoot, {
  Node: FlowNode,
  Parallel: FlowParallel,
  List: FlowList,
  Anchor: FlowAnchor,
});

export { Flow, FlowNode, FlowParallel, FlowList, FlowAnchor };

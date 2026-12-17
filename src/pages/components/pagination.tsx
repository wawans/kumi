import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import {
  getPaginationRange,
  Pagination,
  PaginationButton,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

function InteractivePaginationDemo() {
  const totalPages = 12;
  const [page, setPage] = React.useState(4);
  const range = getPaginationRange(page, totalPages, 1);

  return (
    <div className="grid justify-items-center gap-3">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            />
          </PaginationItem>
          {range.map((entry, idx) =>
            entry === "ellipsis" ? (
              <PaginationItem key={`ellipsis-${idx}`}>
                <PaginationEllipsis />
              </PaginationItem>
            ) : (
              <PaginationItem key={entry}>
                <PaginationButton
                  isActive={entry === page}
                  onClick={() => setPage(entry)}
                >
                  {entry}
                </PaginationButton>
              </PaginationItem>
            ),
          )}
          <PaginationItem>
            <PaginationNext
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      <span className="text-xs text-muted-foreground tabular-nums">
        Page {page} of {totalPages}
      </span>
    </div>
  );
}

function CompactPaginationDemo() {
  const totalPages = 5;
  const [page, setPage] = React.useState(1);

  return (
    <div className="flex w-full max-w-md items-center justify-between gap-4 rounded-lg bg-card px-4 py-2.5 ring-1 ring-border">
      <span className="text-xs text-muted-foreground tabular-nums">
        Showing {(page - 1) * 20 + 1}–{page * 20} of 100 items
      </span>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              size="xs"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Prev
            </PaginationPrevious>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext
              size="xs"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </PaginationNext>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}

function SiblingCountDemo() {
  const totalPages = 20;
  const [page, setPage] = React.useState(10);
  const range = getPaginationRange(page, totalPages, 2);

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          />
        </PaginationItem>
        {range.map((entry, idx) =>
          entry === "ellipsis" ? (
            <PaginationItem key={`wide-${idx}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={entry}>
              <PaginationButton
                isActive={entry === page}
                onClick={() => setPage(entry)}
              >
                {entry}
              </PaginationButton>
            </PaginationItem>
          ),
        )}
        <PaginationItem>
          <PaginationNext
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

const doc: ComponentDoc = {
  slug: "pagination",
  usage: `import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationButton,
  PaginationEllipsis,
  PaginationNext,
  getPaginationRange,
} from "@/components/ui/pagination";

export function Example() {
  const range = getPaginationRange(1, 10);
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem><PaginationPrevious disabled /></PaginationItem>
        {range.map((entry, i) => (
          <PaginationItem key={i}>
            {entry === "ellipsis" ? (
              <PaginationEllipsis />
            ) : (
              <PaginationButton isActive={entry === 1}>{entry}</PaginationButton>
            )}
          </PaginationItem>
        ))}
        <PaginationItem><PaginationNext /></PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}`,
  hero: {
    description:
      "Composable page navigation built on Kumi Button, paired with the getPaginationRange helper for automatic ellipsis truncation across large page counts.",
    layout: "default",
    code: `function InteractivePaginationDemo() {
  const totalPages = 12;
  const [page, setPage] = React.useState(4);
  const range = getPaginationRange(page, totalPages, 1);

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          />
        </PaginationItem>
        {range.map((entry, idx) =>
          entry === "ellipsis" ? (
            <PaginationItem key={\`ellipsis-\${idx}\`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={entry}>
              <PaginationButton
                isActive={entry === page}
                onClick={() => setPage(entry)}
              >
                {entry}
              </PaginationButton>
            </PaginationItem>
          ),
        )}
        <PaginationItem>
          <PaginationNext
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}`,
    render: () => <InteractivePaginationDemo />,
  },
  examples: [
    {
      id: "compact-pager",
      title: "Compact Table Footer Pager",
      description:
        "Use PaginationPrevious and PaginationNext alone at size=\"xs\" for simple cursor-based or space-constrained footers.",
      layout: "default",
      code: `<div className="flex w-full max-w-md items-center justify-between gap-4 rounded-lg bg-card px-4 py-2.5 ring-1 ring-border">
  <span className="text-xs text-muted-foreground tabular-nums">
    Showing 1–20 of 100 items
  </span>
  <Pagination>
    <PaginationContent>
      <PaginationItem>
        <PaginationPrevious size="xs" disabled>Prev</PaginationPrevious>
      </PaginationItem>
      <PaginationItem>
        <PaginationNext size="xs">Next</PaginationNext>
      </PaginationItem>
    </PaginationContent>
  </Pagination>
</div>`,
      render: () => <CompactPaginationDemo />,
    },
    {
      id: "sibling-count",
      title: "Wider Sibling Window",
      description:
        "Pass siblingCount = 2 to getPaginationRange(page, totalPages, 2) to expose two neighboring pages on either side of the active page.",
      layout: "default",
      code: `const range = getPaginationRange(page, 20, 2);

<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious disabled={page <= 1} onClick={() => setPage((p) => p - 1)} />
    </PaginationItem>
    {range.map((entry, idx) =>
      entry === "ellipsis" ? (
        <PaginationItem key={idx}><PaginationEllipsis /></PaginationItem>
      ) : (
        <PaginationItem key={entry}>
          <PaginationButton isActive={entry === page} onClick={() => setPage(entry)}>
            {entry}
          </PaginationButton>
        </PaginationItem>
      ),
    )}
    <PaginationItem>
      <PaginationNext disabled={page >= 20} onClick={() => setPage((p) => p + 1)} />
    </PaginationItem>
  </PaginationContent>
</Pagination>`,
      render: () => <SiblingCountDemo />,
    },
  ],
  exports: [
    "Pagination",
    "PaginationContent",
    "PaginationItem",
    "PaginationButton",
    "PaginationPrevious",
    "PaginationNext",
    "PaginationEllipsis",
    "getPaginationRange",
  ],
  api: [
    {
      name: "Pagination",
      description: 'Navigation landmark (<nav role="navigation" aria-label="Pagination">).',
      props: [
        {
          name: "aria-label",
          type: "string",
          default: '"Pagination"',
          description: "Accessible name for the pagination landmark.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the <nav> container.",
        },
      ],
    },
    {
      name: "PaginationButton",
      description:
        "Square tabular-nums Button representing a single page number. Supports all ButtonProps including Base UI render.",
      props: [
        {
          name: "isActive",
          type: "boolean",
          default: "false",
          description:
            'Marks the active page with aria-current="page" and defaults variant to "primary" instead of "ghost".',
        },
        {
          name: "size",
          type: '"xs" | "sm" | "base" | "lg"',
          default: '"sm"',
          description: "Button size passed to Kumi Button.",
        },
        {
          name: "shape",
          type: '"base" | "square" | "circle"',
          default: '"square"',
          description: "Button geometry; defaults to square for uniform numeric pills.",
        },
        {
          name: "render",
          type: "React.ReactElement | ((props, state) => React.ReactElement)",
          description: "Base UI render prop (via Button) to render an <a> or router link.",
        },
      ],
    },
    {
      name: "PaginationPrevious / PaginationNext",
      description:
        "Secondary buttons with leading/trailing Phosphor carets and responsive labels (hidden below sm by default).",
      props: [
        {
          name: "disabled",
          type: "boolean",
          description: "Disables stepping past the first or last page.",
        },
        {
          name: "children",
          type: "React.ReactNode",
          default: '"Previous" / "Next"',
          description: "Optional custom label text rendered next to the caret icon.",
        },
      ],
    },
    {
      name: "getPaginationRange(page, totalPages, siblingCount?)",
      description:
        'Pure utility returning Array<number | "ellipsis"> (1-indexed) with first and last pages always visible.',
      props: [
        {
          name: "page",
          type: "number",
          description: "Current 1-indexed page number.",
        },
        {
          name: "totalPages",
          type: "number",
          description: "Total number of pages available.",
        },
        {
          name: "siblingCount",
          type: "number",
          default: "1",
          description: "Number of sibling page numbers shown on each side of the current page.",
        },
      ],
    },
  ],
  notes: [
    "PaginationButton sets `aria-current=\"page\"` when `isActive` is true, and uses `tabular-nums` so single- and double-digit page numbers stay visually aligned.",
    "Because PaginationButton, PaginationPrevious, and PaginationNext build on Kumi Button, you can pass Base UI's `render={<a href=\"?page=2\" />}` prop for URL-driven pagination.",
    "PaginationPrevious and PaginationNext include explicit `aria-label` attributes (`Go to previous page` / `Go to next page`) so they remain accessible even on small screens where text labels hide.",
    "PaginationEllipsis pairs `DotsThreeIcon` (`aria-hidden`) with an `sr-only` `More pages` label for screen reader clarity.",
  ],
};

export default doc;

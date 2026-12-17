import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import {
  TableOfContents,
  useTableOfContentsActiveId,
} from "@/components/ui/table-of-contents";

const scrollspySections = [
  {
    id: "toc-demo-overview",
    title: "Overview",
    body: "Deploy web applications across regional clusters with zero-downtime rollouts and automatic health checks.",
  },
  {
    id: "toc-demo-routing",
    title: "Routing & Domains",
    body: "Bind custom hostnames, wildcard paths, and redirect rules directly in your project configuration file.",
  },
  {
    id: "toc-demo-storage",
    title: "Storage & Caching",
    body: "Attach persistent object buckets and regional caches through typed environment bindings without manual connection pooling.",
  },
  {
    id: "toc-demo-observability",
    title: "Observability",
    body: "Stream real-time request logs, inspect P95 response times, and trigger webhook alerts when error rates climb.",
  },
];

function TableOfContentsScrollspyDemo() {
  const [scrollEl, setScrollEl] = React.useState<HTMLDivElement | null>(null);
  const sectionIds = React.useMemo(
    () => scrollspySections.map((s) => s.id),
    [],
  );

  const { activeId, selectSection } = useTableOfContentsActiveId({
    ids: sectionIds,
    root: scrollEl,
    offset: 12,
    trackHash: false,
  });

  const jumpTo = (id: string) => {
    selectSection(id);
    const el = document.getElementById(id);
    if (el && scrollEl) {
      scrollEl.scrollTo({ top: el.offsetTop - 12, behavior: "smooth" });
    }
  };

  return (
    <div className="grid w-full gap-4 md:grid-cols-[1fr_200px]">
      <div
        ref={setScrollEl}
        className="relative h-56 overflow-y-auto rounded-lg bg-card p-4 ring-1 ring-border"
      >
        <div className="grid gap-6 pb-24">
          {scrollspySections.map((section) => (
            <div key={section.id} id={section.id} className="grid gap-1">
              <h3 className="text-sm font-semibold text-foreground">
                {section.title}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      <TableOfContents>
        <TableOfContents.Title>On this page</TableOfContents.Title>
        <TableOfContents.List>
          <TableOfContents.Item
            active={activeId === "toc-demo-overview"}
            render={
              <button
                type="button"
                onClick={() => jumpTo("toc-demo-overview")}
              />
            }
          >
            Overview
          </TableOfContents.Item>
          <TableOfContents.Group label="Configuration">
            <TableOfContents.Item
              active={activeId === "toc-demo-routing"}
              render={
                <button
                  type="button"
                  onClick={() => jumpTo("toc-demo-routing")}
                />
              }
            >
              Routing &amp; Domains
            </TableOfContents.Item>
            <TableOfContents.Item
              active={activeId === "toc-demo-storage"}
              render={
                <button
                  type="button"
                  onClick={() => jumpTo("toc-demo-storage")}
                />
              }
            >
              Storage &amp; Caching
            </TableOfContents.Item>
          </TableOfContents.Group>
          <TableOfContents.Item
            active={activeId === "toc-demo-observability"}
            render={
              <button
                type="button"
                onClick={() => jumpTo("toc-demo-observability")}
              />
            }
          >
            Observability
          </TableOfContents.Item>
        </TableOfContents.List>
      </TableOfContents>
    </div>
  );
}

function GroupedOutlineDemo() {
  const [active, setActive] = React.useState("tokens");

  return (
    <div className="w-56">
      <TableOfContents>
        <TableOfContents.Title>Guide Sections</TableOfContents.Title>
        <TableOfContents.List>
          <TableOfContents.Item
            active={active === "intro"}
            render={
              <button type="button" onClick={() => setActive("intro")} />
            }
          >
            Introduction
          </TableOfContents.Item>
          <TableOfContents.Group label="Design Tokens">
            <TableOfContents.Item
              active={active === "tokens"}
              render={
                <button type="button" onClick={() => setActive("tokens")} />
              }
            >
              Surface &amp; Border
            </TableOfContents.Item>
            <TableOfContents.Item
              active={active === "typography"}
              render={
                <button type="button" onClick={() => setActive("typography")} />
              }
            >
              Typography Scale
            </TableOfContents.Item>
          </TableOfContents.Group>
          <TableOfContents.Group label="Primitives">
            <TableOfContents.Item
              active={active === "render-prop"}
              render={
                <button
                  type="button"
                  onClick={() => setActive("render-prop")}
                />
              }
            >
              Render Prop
            </TableOfContents.Item>
          </TableOfContents.Group>
        </TableOfContents.List>
      </TableOfContents>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "table-of-contents",
  usage: `import {
  TableOfContents,
  useTableOfContentsActiveId,
} from "@/components/ui/table-of-contents";

export function Example() {
  const { activeId, selectSection } = useTableOfContentsActiveId({
    ids: ["intro", "setup", "api"],
    offset: 72,
  });

  return (
    <TableOfContents>
      <TableOfContents.Title>On this page</TableOfContents.Title>
      <TableOfContents.List>
        <TableOfContents.Item
          href="#intro"
          active={activeId === "intro"}
          onClick={() => selectSection("intro")}
        >
          Introduction
        </TableOfContents.Item>
      </TableOfContents.List>
    </TableOfContents>
  );
}`,
  hero: {
    title: "Interactive Scrollspy",
    description:
      "In-page outline rail with nested groups, active left-border indicator, and the SSR-safe useTableOfContentsActiveId scrollspy hook. Scroll the pane or click any item below.",
    layout: "padded",
    code: `function TableOfContentsScrollspyDemo() {
  const [scrollEl, setScrollEl] = React.useState<HTMLDivElement | null>(null);
  const { activeId, selectSection } = useTableOfContentsActiveId({
    ids: sections.map((s) => s.id),
    root: scrollEl,
    offset: 12,
    trackHash: false,
  });

  const jumpTo = (id: string) => {
    selectSection(id);
    const el = document.getElementById(id);
    if (el && scrollEl) {
      scrollEl.scrollTo({ top: el.offsetTop - 12, behavior: "smooth" });
    }
  };

  return (
    <div className="grid gap-4 md:grid-cols-[1fr_200px]">
      <div ref={setScrollEl} className="relative h-56 overflow-y-auto rounded-lg bg-card p-4 ring-1 ring-border">
        {/* Scrollable sections */}
      </div>
      <TableOfContents>
        <TableOfContents.Title>On this page</TableOfContents.Title>
        <TableOfContents.List>
          <TableOfContents.Item
            active={activeId === "toc-demo-overview"}
            render={<button type="button" onClick={() => jumpTo("toc-demo-overview")} />}
          >
            Overview
          </TableOfContents.Item>
          <TableOfContents.Group label="Configuration">
            <TableOfContents.Item
              active={activeId === "toc-demo-routing"}
              render={<button type="button" onClick={() => jumpTo("toc-demo-routing")} />}
            >
              Routing & Domains
            </TableOfContents.Item>
          </TableOfContents.Group>
        </TableOfContents.List>
      </TableOfContents>
    </div>
  );
}`,
    render: () => <TableOfContentsScrollspyDemo />,
  },
  examples: [
    {
      id: "grouped-outline",
      title: "Nested Groups & Custom Element via render",
      description:
        "Nest TableOfContents.Item inside TableOfContents.Group to indent sub-sections automatically, and pass render={<button />} or a framework router link.",
      layout: "default",
      code: `<TableOfContents>
  <TableOfContents.Title>Guide Sections</TableOfContents.Title>
  <TableOfContents.List>
    <TableOfContents.Item
      active={active === "intro"}
      render={<button type="button" onClick={() => setActive("intro")} />}
    >
      Introduction
    </TableOfContents.Item>
    <TableOfContents.Group label="Design Tokens">
      <TableOfContents.Item
        active={active === "tokens"}
        render={<button type="button" onClick={() => setActive("tokens")} />}
      >
        Surface & Border
      </TableOfContents.Item>
      <TableOfContents.Item
        active={active === "typography"}
        render={<button type="button" onClick={() => setActive("typography")} />}
      >
        Typography Scale
      </TableOfContents.Item>
    </TableOfContents.Group>
  </TableOfContents.List>
</TableOfContents>`,
      render: () => <GroupedOutlineDemo />,
    },
    {
      id: "linkable-group-headers",
      title: "Linkable Group Headers",
      description:
        "Supply href on TableOfContents.Group to turn a group heading itself into a navigable link with active state highlighting.",
      layout: "default",
      code: `<TableOfContents className="w-56">
  <TableOfContents.Title>API Outline</TableOfContents.Title>
  <TableOfContents.List>
    <TableOfContents.Group label="Authentication" href="#auth" active>
      <TableOfContents.Item href="#auth-tokens" onClick={(e) => e.preventDefault()}>
        Bearer Tokens
      </TableOfContents.Item>
      <TableOfContents.Item href="#auth-oauth" onClick={(e) => e.preventDefault()}>
        OAuth Scopes
      </TableOfContents.Item>
    </TableOfContents.Group>
    <TableOfContents.Group label="Webhooks" href="#webhooks">
      <TableOfContents.Item href="#webhooks-retry" onClick={(e) => e.preventDefault()}>
        Retry Policy
      </TableOfContents.Item>
    </TableOfContents.Group>
  </TableOfContents.List>
</TableOfContents>`,
      render: () => (
        <div
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) e.preventDefault();
          }}
        >
          <TableOfContents className="w-56">
            <TableOfContents.Title>API Outline</TableOfContents.Title>
            <TableOfContents.List>
              <TableOfContents.Group label="Authentication" href="#auth" active>
                <TableOfContents.Item href="#auth-tokens">
                  Bearer Tokens
                </TableOfContents.Item>
                <TableOfContents.Item href="#auth-oauth">
                  OAuth Scopes
                </TableOfContents.Item>
              </TableOfContents.Group>
              <TableOfContents.Group label="Webhooks" href="#webhooks">
                <TableOfContents.Item href="#webhooks-retry">
                  Retry Policy
                </TableOfContents.Item>
              </TableOfContents.Group>
            </TableOfContents.List>
          </TableOfContents>
        </div>
      ),
    },
  ],
  exports: [
    "TableOfContents",
    "TableOfContentsTitle",
    "TableOfContentsList",
    "TableOfContentsItem",
    "TableOfContentsGroup",
    "useTableOfContentsActiveId",
  ],
  api: [
    {
      name: "TableOfContents",
      description: 'Landmark <nav aria-label="Table of contents"> root with compound sub-components.',
      props: [
        {
          name: "aria-label",
          type: "string",
          default: '"Table of contents"',
          description: "Accessible landmark name for the page outline.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the <nav> element.",
        },
      ],
    },
    {
      name: "TableOfContents.Item (TableOfContentsItem)",
      description: "List item link with active border indicator and render prop support.",
      props: [
        {
          name: "active",
          type: "boolean",
          default: "false",
          description: 'Applies active left border styling and aria-current="location".',
        },
        {
          name: "href",
          type: "string",
          description: "Anchor destination when using the default <a> element.",
        },
        {
          name: "render",
          type: "React.ReactElement<Record<string, unknown>>",
          description: "Replaces the default <a> with a <button> or framework router Link.",
        },
      ],
    },
    {
      name: "TableOfContents.Group (TableOfContentsGroup)",
      description: "Nested section group that automatically indents child TableOfContents.Item rows.",
      props: [
        {
          name: "label",
          type: "string",
          description: "Heading text displayed for the group.",
        },
        {
          name: "href",
          type: "string",
          description: "When provided, renders the group label as a clickable anchor.",
        },
        {
          name: "active",
          type: "boolean",
          default: "false",
          description: "Highlights the group label link when href is provided.",
        },
      ],
    },
    {
      name: "useTableOfContentsActiveId(options)",
      description:
        "SSR-safe scrollspy hook returning { activeId, selectSection }.",
      props: [
        {
          name: "ids",
          type: "string[]",
          description: "Section element IDs in document order.",
        },
        {
          name: "offset",
          type: "number",
          default: "0",
          description: "Top activation offset in pixels (useful below sticky headers).",
        },
        {
          name: "root",
          type: "HTMLElement | null",
          default: "null",
          description: "Optional local scroll container element; defaults to window.",
        },
        {
          name: "trackHash",
          type: "boolean",
          default: "true",
          description: "Syncs initial and hashchange active state with window.location.hash.",
        },
      ],
    },
  ],
  notes: [
    "Active items receive `aria-current=\"location\"` and `data-active`, visually anchored by a 2px left border aligned over the list's 1px track.",
    "Calling `selectSection(id)` pins the clicked section active for 650ms so short sections do not flicker while smooth scrolling completes.",
    "When embedding TableOfContents inside a local scrollable container, pass `root={scrollEl}` and `trackHash={false}` to `useTableOfContentsActiveId` so it never hijacks the page hash.",
    "Use the `render` prop on `TableOfContents.Item` to render a `<button>` or router link while preserving indentation, active border styles, and ARIA attributes.",
  ],
};

export default doc;

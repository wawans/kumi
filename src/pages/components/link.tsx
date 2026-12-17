import { ArrowRightIcon } from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";

const doc: ComponentDoc = {
  slug: "link",
  usage: `import { Link } from "@/components/ui/link";

export function Example() {
  return (
    <p className="text-sm text-muted-foreground">
      Read the <Link href="/docs">documentation</Link> or visit{" "}
      <Link href="https://example.com" external>
        external resources
      </Link>.
    </p>
  );
}`,
  hero: {
    description:
      "Accessible inline anchor component with semantic variants, focus ring styling, and automatic external-link attributes and icon.",
    layout: "default",
    code: `<p className="max-w-md text-sm leading-relaxed text-muted-foreground">
  Configure custom routing in your{" "}
  <Link href="#routing" onClick={(e) => e.preventDefault()}>
    project settings
  </Link>{" "}
  or review the{" "}
  <Link href="https://example.com/spec" external>
    HTTP specification
  </Link>{" "}
  for header caching rules.
</p>`,
    render: () => (
      <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
        Configure custom routing in your{" "}
        <Link href="#routing" onClick={(e) => e.preventDefault()}>
          project settings
        </Link>{" "}
        or review the{" "}
        <Link href="https://example.com/spec" external>
          HTTP specification
        </Link>{" "}
        for header caching rules.
      </p>
    ),
  },
  examples: [
    {
      id: "variants",
      title: "Variants",
      description:
        "Choose between inline (default), plain (underline on hover), current (inherits surrounding text color), and muted (subtle footer/meta links).",
      layout: "padded",
      code: `<div className="grid gap-2.5 text-sm">
  <div>
    <Link variant="inline" href="#inline" onClick={(e) => e.preventDefault()}>
      Inline link (default)
    </Link>
  </div>
  <div>
    <Link variant="plain" href="#plain" onClick={(e) => e.preventDefault()}>
      Plain link (underline on hover)
    </Link>
  </div>
  <div className="text-foreground">
    Inherits surrounding color:{" "}
    <Link variant="current" href="#current" onClick={(e) => e.preventDefault()}>
      current variant
    </Link>
  </div>
  <div>
    <Link variant="muted" href="#muted" onClick={(e) => e.preventDefault()}>
      Muted metadata link
    </Link>
  </div>
</div>`,
      render: () => (
        <div className="grid gap-2.5 text-sm">
          <div>
            <Link variant="inline" href="#inline" onClick={(e) => e.preventDefault()}>
              Inline link (default)
            </Link>
          </div>
          <div>
            <Link variant="plain" href="#plain" onClick={(e) => e.preventDefault()}>
              Plain link (underline on hover)
            </Link>
          </div>
          <div className="text-foreground">
            Inherits surrounding color:{" "}
            <Link variant="current" href="#current" onClick={(e) => e.preventDefault()}>
              current variant
            </Link>
          </div>
          <div>
            <Link variant="muted" href="#muted" onClick={(e) => e.preventDefault()}>
              Muted metadata link
            </Link>
          </div>
        </div>
      ),
    },
    {
      id: "external-links",
      title: "External Links & Custom Icon",
      description:
        'Setting external adds target="_blank", rel="noopener noreferrer", and appends Link.ExternalIcon automatically. You can also place Link.ExternalIcon manually.',
      layout: "default",
      code: `<div className="flex flex-wrap items-center gap-5 text-sm">
  <Link href="https://example.com" external>
    External with prop
  </Link>
  <Link
    variant="plain"
    href="https://example.com/changelog"
    target="_blank"
    rel="noopener noreferrer"
  >
    Manual icon
    <Link.ExternalIcon />
  </Link>
</div>`,
      render: () => (
        <div className="flex flex-wrap items-center gap-5 text-sm">
          <Link href="https://example.com" external>
            External with prop
          </Link>
          <Link
            variant="plain"
            href="https://example.com/changelog"
            target="_blank"
            rel="noopener noreferrer"
          >
            Manual icon
            <Link.ExternalIcon />
          </Link>
        </div>
      ),
    },
    {
      id: "button-styled-link",
      title: "Button-Styled Link",
      description:
        "For call-to-action links that should look like buttons, use Button with Base UI's render prop rather than styling Link as a box.",
      layout: "default",
      code: `<Button
  variant="primary"
  size="sm"
  render={<a href="#get-started" onClick={(e) => e.preventDefault()} />}
>
  Get started
  <ArrowRightIcon aria-hidden />
</Button>`,
      render: () => (
        <Button
          variant="primary"
          size="sm"
          render={<a href="#get-started" onClick={(e) => e.preventDefault()} />}
        >
          Get started
          <ArrowRightIcon aria-hidden />
        </Button>
      ),
    },
  ],
  exports: ["Link", "LinkExternalIcon", "linkVariants"],
  api: [
    {
      name: "Link",
      description: "Styled <a> anchor element forwarding refs and standard anchor attributes.",
      props: [
        {
          name: "variant",
          type: '"inline" | "current" | "plain" | "default" | "muted"',
          default: '"inline"',
          description:
            'Visual link treatment ("default" is an alias for "inline").',
        },
        {
          name: "external",
          type: "boolean",
          default: "false",
          description:
            'Defaults target="_blank" and rel="noopener noreferrer", and appends LinkExternalIcon.',
        },
        {
          name: "href",
          type: "string",
          description: "Destination URL for the anchor element.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the <a> element.",
        },
      ],
    },
    {
      name: "Link.ExternalIcon (LinkExternalIcon)",
      description:
        'Phosphor ArrowSquareOutIcon pre-sized to 0.9em with aria-hidden="true" for inline alignment.',
      props: [
        {
          name: "className",
          type: "string",
          description: "Optional Tailwind classes merged onto the SVG icon.",
        },
      ],
    },
  ],
  notes: [
    "When `external` is enabled, `target` defaults to `\"_blank\"` and `rel` defaults to `\"noopener noreferrer\"` unless you explicitly override either attribute.",
    "Link uses `inline` display and `align-[-0.125em]` on embedded SVGs so multi-line prose links wrap cleanly with their trailing icon.",
    "For button-styled navigation anchors, prefer `<Button render={<a href=\"...\" />}>` so Base UI manages focus rings and non-native-button semantics cleanly.",
    "Always provide descriptive link text instead of generic labels like \"click here\" so screen reader link lists remain meaningful.",
  ],
};

export default doc;

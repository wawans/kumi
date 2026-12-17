import { FolderIcon, HouseIcon } from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import {
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  Breadcrumbs,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumbs";

const doc: ComponentDoc = {
  slug: "breadcrumbs",
  usage: `import {
  Breadcrumbs,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumbs";

export function Example() {
  return (
    <Breadcrumbs>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumbs>
  );
}`,
  hero: {
    description:
      "Semantic trail of parent links ending in the current page, using Phosphor carets by default with support for icons, custom separators, and ellipsis truncation.",
    layout: "default",
    code: `<Breadcrumbs>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="#home" onClick={(e) => e.preventDefault()}>
        <HouseIcon aria-hidden />
        Workspace
      </BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="#projects" onClick={(e) => e.preventDefault()}>
        Projects
      </BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="#api-gateway" onClick={(e) => e.preventDefault()}>
        api-gateway
      </BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Deployments</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumbs>`,
    render: () => (
      <Breadcrumbs>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#home" onClick={(e) => e.preventDefault()}>
              <HouseIcon aria-hidden />
              Workspace
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#projects" onClick={(e) => e.preventDefault()}>
              Projects
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#api-gateway" onClick={(e) => e.preventDefault()}>
              api-gateway
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Deployments</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumbs>
    ),
  },
  examples: [
    {
      id: "collapsed-ellipsis",
      title: "Collapsed Path with Ellipsis",
      description:
        "Use BreadcrumbEllipsis to summarize deeply nested intermediate segments without overflowing narrow headers.",
      layout: "default",
      code: `<Breadcrumbs>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="#root" onClick={(e) => e.preventDefault()}>
        <FolderIcon aria-hidden />
        Storage
      </BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbEllipsis />
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="#assets" onClick={(e) => e.preventDefault()}>
        releases
      </BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>v2.4.0.tar.gz</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumbs>`,
      render: () => (
        <Breadcrumbs>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#root" onClick={(e) => e.preventDefault()}>
                <FolderIcon aria-hidden />
                Storage
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbEllipsis />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#assets" onClick={(e) => e.preventDefault()}>
                releases
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>v2.4.0.tar.gz</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumbs>
      ),
    },
    {
      id: "custom-separator",
      title: "Custom Separator",
      description:
        "Pass children to BreadcrumbSeparator to replace the default CaretRightIcon with a slash or custom glyph.",
      layout: "default",
      code: `<Breadcrumbs>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="#org" onClick={(e) => e.preventDefault()}>
        acme-corp
      </BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator>/</BreadcrumbSeparator>
    <BreadcrumbItem>
      <BreadcrumbLink href="#team" onClick={(e) => e.preventDefault()}>
        platform
      </BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator>/</BreadcrumbSeparator>
    <BreadcrumbItem>
      <BreadcrumbPage>access-rules</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumbs>`,
      render: () => (
        <Breadcrumbs>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#org" onClick={(e) => e.preventDefault()}>
                acme-corp
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>/</BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink href="#team" onClick={(e) => e.preventDefault()}>
                platform
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>/</BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage>access-rules</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumbs>
      ),
    },
  ],
  exports: [
    "Breadcrumbs",
    "BreadcrumbList",
    "BreadcrumbItem",
    "BreadcrumbLink",
    "BreadcrumbPage",
    "BreadcrumbSeparator",
    "BreadcrumbEllipsis",
  ],
  api: [
    {
      name: "Breadcrumbs",
      description: 'Landmark <nav aria-label="Breadcrumb"> container.',
      props: [
        {
          name: "aria-label",
          type: "string",
          default: '"Breadcrumb"',
          description: "Accessible landmark label for the navigation trail.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the <nav> element.",
        },
      ],
    },
    {
      name: "BreadcrumbList / BreadcrumbItem",
      description: "Ordered list (<ol>) and list item (<li>) wrappers.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Optional Tailwind classes for wrapping, gap, or alignment.",
        },
      ],
    },
    {
      name: "BreadcrumbLink",
      description: "Styled <a> anchor for ancestor routes.",
      props: [
        {
          name: "href",
          type: "string",
          description: "Destination URL for the ancestor breadcrumb.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the anchor.",
        },
      ],
    },
    {
      name: "BreadcrumbPage",
      description:
        'Non-interactive current location label with role="link", aria-disabled="true", and aria-current="page".',
      props: [
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the current page <span>.",
        },
      ],
    },
    {
      name: "BreadcrumbSeparator / BreadcrumbEllipsis",
      description:
        "Decorative separator (defaults to CaretRightIcon) and collapsed-path indicator (DotsThreeIcon with sr-only label).",
      props: [
        {
          name: "children",
          type: "React.ReactNode",
          default: "<CaretRightIcon />",
          description: "BreadcrumbSeparator only: custom divider character or icon.",
        },
      ],
    },
  ],
  notes: [
    "Breadcrumbs renders a `<nav aria-label=\"Breadcrumb\">` containing a semantic `<ol>` list so screen readers announce item count and hierarchy.",
    "BreadcrumbPage sets `aria-current=\"page\"` and `aria-disabled=\"true\"` to denote the active destination without making it clickable.",
    "BreadcrumbSeparator is marked `role=\"presentation\"` and `aria-hidden=\"true\"` so assistive tech skips divider symbols.",
    "When integrating with a client-side router, render your router link inside `BreadcrumbItem` with matching utility classes or handle navigation via `onClick` on `BreadcrumbLink`.",
  ],
};

export default doc;

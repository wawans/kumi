import * as React from "react";
import { GearSixIcon, PlusIcon } from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import {
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  Breadcrumbs,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function PageHeaderWithTabsDemo() {
  const [tab, setTab] = React.useState("overview");

  return (
    <div className="rounded-lg bg-card p-5 ring-1 ring-border">
      <PageHeader bordered={false}>
        <PageHeaderRow>
          <PageHeaderHeading>
            <PageHeaderTitle>
              Billing &amp; Usage
              <Badge variant="info">Pro Plan</Badge>
            </PageHeaderTitle>
            <PageHeaderDescription>
              Track monthly request volume, storage consumption, and invoice history.
            </PageHeaderDescription>
          </PageHeaderHeading>
          <PageHeaderActions>
            <Button size="sm" icon={<GearSixIcon aria-hidden />}>
              Manage plan
            </Button>
          </PageHeaderActions>
        </PageHeaderRow>
      </PageHeader>
      <Tabs value={tab} onValueChange={(v) => setTab(String(v))} className="mt-4">
        <TabsList variant="underline" size="sm">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="limits">Spend limits</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="text-xs text-muted-foreground">
          Current cycle closes in 12 days · 1.42M requests metered so far.
        </TabsContent>
        <TabsContent value="invoices" className="text-xs text-muted-foreground">
          All past invoices are paid and available for PDF download.
        </TabsContent>
        <TabsContent value="limits" className="text-xs text-muted-foreground">
          Soft alert configured at 80% of monthly spend cap.
        </TabsContent>
      </Tabs>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "page-header",
  usage: `import { Button } from "@/components/ui/button";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header";

export function Example() {
  return (
    <PageHeader>
      <PageHeaderRow>
        <PageHeaderHeading>
          <PageHeaderTitle>Deployments</PageHeaderTitle>
          <PageHeaderDescription>
            Inspect live builds, preview URLs, and rollback history.
          </PageHeaderDescription>
        </PageHeaderHeading>
        <PageHeaderActions>
          <Button size="sm" variant="primary">New deployment</Button>
        </PageHeaderActions>
      </PageHeaderRow>
    </PageHeader>
  );
}`,
  hero: {
    description:
      "Console page header block combining optional breadcrumbs, a responsive title and description row, right-aligned actions, and a hairline divider.",
    layout: "padded",
    code: `import { PlusIcon } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import {
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  Breadcrumbs,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header";

export function ServicePageHeader() {
  return (
    <PageHeader>
      <Breadcrumbs>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#account">Acme Corp</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbEllipsis />
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#services">Services</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>api-gateway-prod</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumbs>
      <PageHeaderRow>
        <PageHeaderHeading>
          <PageHeaderTitle>
            api-gateway-prod
            <Badge variant="success">Live</Badge>
          </PageHeaderTitle>
          <PageHeaderDescription>
            Edge routing service handling auth, rate limiting, and upstream
            failover across 310+ locations.
          </PageHeaderDescription>
        </PageHeaderHeading>
        <PageHeaderActions>
          <Button size="sm">View logs</Button>
          <Button size="sm" variant="primary" icon={<PlusIcon aria-hidden />}>
            Deploy
          </Button>
        </PageHeaderActions>
      </PageHeaderRow>
    </PageHeader>
  );
}`,
    render: () => (
      <div className="rounded-lg bg-card p-5 ring-1 ring-border">
        <PageHeader>
          <Breadcrumbs>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink
                  href="#account"
                  onClick={(e) => e.preventDefault()}
                >
                  Acme Corp
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbEllipsis />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink
                  href="#services"
                  onClick={(e) => e.preventDefault()}
                >
                  Services
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>api-gateway-prod</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumbs>
          <PageHeaderRow>
            <PageHeaderHeading>
              <PageHeaderTitle>
                api-gateway-prod
                <Badge variant="success">Live</Badge>
              </PageHeaderTitle>
              <PageHeaderDescription>
                Edge routing service handling auth, rate limiting, and upstream
                failover across 310+ locations.
              </PageHeaderDescription>
            </PageHeaderHeading>
            <PageHeaderActions>
              <Button size="sm">View logs</Button>
              <Button
                size="sm"
                variant="primary"
                icon={<PlusIcon aria-hidden />}
              >
                Deploy
              </Button>
            </PageHeaderActions>
          </PageHeaderRow>
        </PageHeader>
      </div>
    ),
  },
  examples: [
    {
      id: "borderless-with-tabs",
      title: "Borderless Header Paired with Tabs",
      description:
        "Pass bordered={false} when an underline TabsList provides the bottom divider directly below the header.",
      layout: "padded",
      code: `import * as React from "react";
import { GearSixIcon } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function BillingHeader() {
  const [tab, setTab] = React.useState("overview");

  return (
    <div>
      <PageHeader bordered={false}>
        <PageHeaderRow>
          <PageHeaderHeading>
            <PageHeaderTitle>
              Billing & Usage
              <Badge variant="info">Pro Plan</Badge>
            </PageHeaderTitle>
            <PageHeaderDescription>
              Track monthly request volume, storage consumption, and invoice history.
            </PageHeaderDescription>
          </PageHeaderHeading>
          <PageHeaderActions>
            <Button size="sm" icon={<GearSixIcon aria-hidden />}>
              Manage plan
            </Button>
          </PageHeaderActions>
        </PageHeaderRow>
      </PageHeader>
      <Tabs value={tab} onValueChange={(v) => setTab(String(v))} className="mt-4">
        <TabsList variant="underline" size="sm">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="limits">Spend limits</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">Current cycle closes in 12 days.</TabsContent>
        <TabsContent value="invoices">All past invoices are paid.</TabsContent>
        <TabsContent value="limits">Soft alert configured at 80%.</TabsContent>
      </Tabs>
    </div>
  );
}`,
      render: () => <PageHeaderWithTabsDemo />,
    },
    {
      id: "minimal-title-only",
      title: "Minimal Header",
      description:
        "Omit breadcrumbs and actions for clean sub-page or settings headers.",
      layout: "padded",
      code: `<PageHeader>
  <PageHeaderRow>
    <PageHeaderHeading>
      <PageHeaderTitle>API Tokens</PageHeaderTitle>
      <PageHeaderDescription>
        Create scoped bearer tokens for CI pipelines and automation scripts.
      </PageHeaderDescription>
    </PageHeaderHeading>
  </PageHeaderRow>
</PageHeader>`,
      render: () => (
        <div className="rounded-lg bg-card p-5 ring-1 ring-border">
          <PageHeader>
            <PageHeaderRow>
              <PageHeaderHeading>
                <PageHeaderTitle>API Tokens</PageHeaderTitle>
                <PageHeaderDescription>
                  Create scoped bearer tokens for CI pipelines and automation scripts.
                </PageHeaderDescription>
              </PageHeaderHeading>
            </PageHeaderRow>
          </PageHeader>
        </div>
      ),
    },
  ],
  exports: [
    "PageHeader",
    "PageHeaderRow",
    "PageHeaderHeading",
    "PageHeaderTitle",
    "PageHeaderDescription",
    "PageHeaderActions",
  ],
  api: [
    {
      name: "PageHeader",
      description:
        "Semantic <header> landmark stacking optional breadcrumbs, the main title/action row, and an optional bottom hairline Separator.",
      props: [
        {
          name: "bordered",
          type: "boolean",
          default: "true",
          description:
            "Renders a hairline Separator beneath the header when true.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the <header> element.",
        },
      ],
    },
    {
      name: "PageHeaderRow",
      description:
        "Responsive flex row that stacks on narrow viewports and aligns heading left / actions right from sm and up.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the row <div>.",
        },
      ],
    },
    {
      name: "PageHeaderHeading",
      description:
        "Min-width-safe grid container for PageHeaderTitle and PageHeaderDescription.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the heading wrapper.",
        },
      ],
    },
    {
      name: "PageHeaderTitle",
      description:
        "Primary <h1> element styled as a wrapping flex row so status badges sit cleanly beside the title.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the <h1> element.",
        },
      ],
    },
    {
      name: "PageHeaderDescription",
      description:
        "Muted supporting copy (<p>) constrained to max-w-2xl for comfortable reading width.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the <p> element.",
        },
      ],
    },
    {
      name: "PageHeaderActions",
      description:
        "Non-shrinking flex row for right-aligned action buttons and menus.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the actions wrapper.",
        },
      ],
    },
  ],
  notes: [
    "PageHeader renders a native <header> element and PageHeaderTitle renders an <h1>, providing clear document landmarks and heading hierarchy out of the box.",
    "PageHeaderRow automatically switches from a vertical stack on mobile to a split horizontal row at the sm breakpoint without horizontal overflow.",
    "Set bordered={false} whenever the section immediately below (such as an underline TabsList) already draws a top or bottom border to avoid double hairlines.",
    "Use ResourceListHeader instead when building a complete resource index page with a leading icon badge and sticky aside layout.",
  ],
};

export default doc;

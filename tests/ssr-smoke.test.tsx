import * as React from "react";
import { renderToString } from "react-dom/server";
import { Bar, BarChart, XAxis } from "recharts";
import { describe, expect, it, vi } from "vitest";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert } from "@/components/ui/alert";
import {
  Artifacts,
  ArtifactsDiff,
  type ArtifactRepo,
} from "@/components/ui/artifacts";
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/components/ui/autocomplete";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { ButtonGroup } from "@/components/ui/button-group";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardSecondary,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Checkbox } from "@/components/ui/checkbox";
import { ClipboardText } from "@/components/ui/clipboard-text";
import { CodeHighlighted, ShikiProvider } from "@/components/ui/code-highlighted";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import {
  CommandPalette,
  CommandPaletteContent,
  CommandPaletteEmpty,
  CommandPaletteGroup,
  CommandPaletteGroupLabel,
  CommandPaletteInput,
  CommandPaletteItem,
  CommandPaletteList,
  CommandPaletteShortcut,
  CommandPaletteTrigger,
} from "@/components/ui/command-palette";
import { Calendar, DatePicker } from "@/components/ui/date-picker";
import { DeleteResourceDialog } from "@/components/ui/delete-resource";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Empty } from "@/components/ui/empty";
import { Field } from "@/components/ui/field";
import {
  Flow,
  FlowAnchor,
  FlowList,
  FlowNode,
  FlowParallel,
} from "@/components/ui/flow";
import { Grid, GridItem } from "@/components/ui/grid";
import { InlineCopyText } from "@/components/ui/inline-copy-text";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import { Label } from "@/components/ui/label";
import { LayerCard } from "@/components/ui/layer-card";
import { LayerDialog } from "@/components/ui/layer-dialog";
import { Link } from "@/components/ui/link";
import { Loader } from "@/components/ui/loader";
import { Meter } from "@/components/ui/meter";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header";
import {
  Pagination,
  PaginationButton,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  ResourceList,
  ResourceListAside,
  ResourceListContent,
  ResourceListFooter,
  ResourceListHeader,
  ResourceListToolbar,
} from "@/components/ui/resource-list";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SensitiveInput } from "@/components/ui/sensitive-input";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderLabel,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TableOfContents } from "@/components/ui/table-of-contents";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TagInput } from "@/components/ui/tag-input";
import { Text } from "@/components/ui/text";
import { Textarea } from "@/components/ui/textarea";
import { ToastProvider } from "@/components/ui/toast";
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "@/components/ui/toolbar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

function expectNonEmptySSR(element: React.ReactElement) {
  const html = renderToString(element);
  expect(typeof html).toBe("string");
  expect(html.trim().length).toBeGreaterThan(0);
  return html;
}

const sampleRepos: ArtifactRepo[] = [
  {
    name: "kumi-ui",
    namespace: "acme",
    description: "Compact dashboard UI registry",
    visibility: "public",
    defaultBranch: "main",
    branches: ["main", "feat/ssr"],
    updatedAt: "2h ago",
    cloneUrl: "https://example.com/acme/kumi-ui.git",
    files: [
      {
        path: "README.md",
        content: "# Kumi UI\nCompact primitives.",
        lang: "markdown",
      },
      {
        path: "src/index.ts",
        content: "export const version = '1.0.0';",
        lang: "typescript",
      },
    ],
    commits: [
      {
        sha: "a1b2c3d4e5f6",
        message: "feat: add ssr smoke tests",
        author: "dev",
        date: "2h ago",
        diffs: [
          {
            path: "src/index.ts",
            status: "modified",
            additions: 1,
            deletions: 1,
            lines: [
              { type: "del", oldLine: 1, content: "export const version = '0.9.0';" },
              { type: "add", newLine: 1, content: "export const version = '1.0.0';" },
            ],
          },
        ],
      },
    ],
  },
];

const chartConfig: ChartConfig = {
  requests: { label: "Requests", color: "var(--primary)" },
};

const chartData = [
  { day: "Mon", requests: 120 },
  { day: "Tue", requests: 185 },
];

describe("SSR smoke suite (all 58 Kumi UI components)", () => {
  it("renders typography, primitives, and feedback components", () => {
    const html = expectNonEmptySSR(
      <div>
        <Alert variant="info" title="Deployment queued">
          Build #42 will start shortly.
        </Alert>
        <Avatar>
          <AvatarImage src="/avatar.png" alt="User avatar" />
          <AvatarFallback>KU</AvatarFallback>
        </Avatar>
        <Badge variant="success">Active</Badge>
        <Button variant="primary">Deploy</Button>
        <ButtonGroup>
          <Button>One</Button>
          <Button>Two</Button>
        </ButtonGroup>
        <Empty title="No deployments" description="Push a commit to begin." />
        <InlineCopyText text="kumi_live_123" />
        <ClipboardText text="secret-token" masked title="API Token" />
        <Kbd>⌘K</Kbd>
        <Label htmlFor="ssr-label-target">Label</Label>
        <Link href="https://example.com" external>
          Documentation
        </Link>
        <Loader label="Loading metrics" />
        <Meter label="Storage" value={64} />
        <Progress label="Upload" value={45} />
        <Separator />
        <Skeleton className="h-4 w-24" />
        <Text variant="heading3">Heading</Text>
      </div>,
    );

    expect(html).toContain("Deployment queued");
    expect(html).toContain("Deploy");
    expect(html).toContain("Documentation");
  });

  it("renders form controls and selection inputs", () => {
    const options = ["React", "TypeScript", "Tailwind"];

    const html = expectNonEmptySSR(
      <form>
        <Field label="Project name" description="Used in URLs." required={false}>
          <Input name="project" defaultValue="kumi" />
        </Field>
        <InputGroup>
          <InputGroupAddon>https://</InputGroupAddon>
          <InputGroupInput aria-label="Domain" defaultValue="kumi.dev" />
        </InputGroup>
        <SensitiveInput aria-label="Secret key" defaultValue="s3cr3t" />
        <Textarea aria-label="Notes" defaultValue="Release notes" />
        <Checkbox aria-label="Accept terms" defaultChecked />
        <Switch aria-label="Enable alerts" defaultChecked />
        <RadioGroup defaultValue="a" aria-label="Region">
          <RadioGroupItem value="a" aria-label="US East" />
          <RadioGroupItem value="b" aria-label="EU West" />
        </RadioGroup>
        <Slider defaultValue={50}>
          <SliderLabel>Concurrency</SliderLabel>
          <SliderValue />
          <SliderControl>
            <SliderTrack>
              <SliderIndicator />
              <SliderThumb aria-label="Concurrency" />
            </SliderTrack>
          </SliderControl>
        </Slider>
        <TagInput name="tags" defaultValue={["ui", "a11y"]} />
        <Select defaultValue="us-east">
          <SelectTrigger aria-label="Select region">
            <SelectValue placeholder="Choose region" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="us-east">US East</SelectItem>
            <SelectItem value="eu-west">EU West</SelectItem>
          </SelectContent>
        </Select>
        <Combobox items={options} defaultValue="React">
          <ComboboxInput aria-label="Framework" placeholder="Pick framework" />
          <ComboboxContent>
            <ComboboxEmpty>No matches</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <Autocomplete items={options}>
          <AutocompleteInput aria-label="Search packages" placeholder="Search…" />
          <AutocompleteContent>
            <AutocompleteEmpty>No packages</AutocompleteEmpty>
            <AutocompleteList>
              {(item: string) => (
                <AutocompleteItem key={item} value={item}>
                  {item}
                </AutocompleteItem>
              )}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
        <Calendar selected={new Date(2026, 0, 15)} />
        <DatePicker selected={new Date(2026, 0, 15)} />
      </form>,
    );

    expect(html).toContain("Project name");
    expect(html).toContain("(optional)");
    expect(html).toContain("Concurrency");
  });

  it("renders layout, containers, navigation, and disclosure components", () => {
    const html = expectNonEmptySSR(
      <SidebarProvider defaultOpen>
        <Sidebar>
          <SidebarHeader>Kumi Console</SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive>Overview</SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>v1.0.0</SidebarFooter>
          <SidebarRail />
        </Sidebar>
        <SidebarInset>
          <SidebarTrigger />
          <PageHeader>
            <PageHeaderRow>
              <PageHeaderHeading>
                <PageHeaderTitle>Deployments</PageHeaderTitle>
                <PageHeaderDescription>Production releases</PageHeaderDescription>
              </PageHeaderHeading>
              <PageHeaderActions>
                <Button variant="primary">New release</Button>
              </PageHeaderActions>
            </PageHeaderRow>
          </PageHeader>
          <Breadcrumbs>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbEllipsis />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Deployments</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumbs>
          <Grid variant="2up">
            <GridItem>
              <Card>
                <CardHeader>
                  <CardTitle>Cluster</CardTitle>
                  <CardDescription>Healthy nodes</CardDescription>
                  <CardAction>
                    <Badge>3/3</Badge>
                  </CardAction>
                </CardHeader>
                <CardContent>All regions nominal.</CardContent>
                <CardSecondary>Last check: 1m ago</CardSecondary>
                <CardFooter>Footer</CardFooter>
              </Card>
            </GridItem>
            <GridItem>
              <LayerCard>
                <LayerCard.Secondary>Metadata</LayerCard.Secondary>
                <LayerCard.Primary>Primary surface</LayerCard.Primary>
              </LayerCard>
            </GridItem>
          </Grid>
          <Accordion defaultValue={["item-1"]}>
            <AccordionItem value="item-1">
              <AccordionTrigger>Details</AccordionTrigger>
              <AccordionContent>Accordion body</AccordionContent>
            </AccordionItem>
          </Accordion>
          <Collapsible defaultOpen>
            <CollapsibleTrigger render={<Button>Toggle</Button>} />
            <CollapsibleContent>Collapsible body</CollapsibleContent>
          </Collapsible>
          <Tabs defaultValue="tab-1">
            <TabsList>
              <TabsTrigger value="tab-1">Logs</TabsTrigger>
              <TabsTrigger value="tab-2">Metrics</TabsTrigger>
            </TabsList>
            <TabsContent value="tab-1">Log output</TabsContent>
            <TabsContent value="tab-2">Metric output</TabsContent>
          </Tabs>
          <ScrollArea className="h-24">
            <div>Scrollable content</div>
          </ScrollArea>
          <Toolbar>
            <ToolbarGroup>
              <ToolbarButton>Bold</ToolbarButton>
              <ToolbarLink href="#docs">Docs</ToolbarLink>
            </ToolbarGroup>
            <ToolbarSeparator />
            <ToolbarInput aria-label="Filter" />
          </Toolbar>
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious />
              </PaginationItem>
              <PaginationItem>
                <PaginationButton isActive>1</PaginationButton>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
          <TableOfContents>
            <TableOfContents.Title>On this page</TableOfContents.Title>
            <TableOfContents.List>
              <TableOfContents.Item href="#intro" active>
                Intro
              </TableOfContents.Item>
              <TableOfContents.Group label="API">
                <TableOfContents.Item href="#props">Props</TableOfContents.Item>
              </TableOfContents.Group>
            </TableOfContents.List>
          </TableOfContents>
        </SidebarInset>
      </SidebarProvider>,
    );

    expect(html).toContain("Kumi Console");
    expect(html).toContain("Deployments");
    expect(html).toContain("Accordion body");
  });

  it("renders overlays, menus, tooltips, dialogs, and toast provider", () => {
    const commands = [{ id: "deploy", label: "Deploy project" }];

    const html = expectNonEmptySSR(
      <ToastProvider>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger render={<Button>Hover me</Button>} />
            <TooltipContent>Tooltip copy</TooltipContent>
          </Tooltip>
          <Popover>
            <PopoverTrigger render={<Button>Open popover</Button>} />
            <PopoverContent>
              <PopoverTitle>Filters</PopoverTitle>
              <PopoverDescription>Refine results</PopoverDescription>
            </PopoverContent>
          </Popover>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button>Actions</Button>} />
            <DropdownMenuContent>
              <DropdownMenuLabel>Manage</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Rename</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Dialog>
            <DialogTrigger render={<Button>Open dialog</Button>} />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Settings</DialogTitle>
                <DialogDescription>Adjust preferences</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button>Done</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <LayerDialog.Root>
            <LayerDialog.Trigger render={<Button>Open layer dialog</Button>} />
            <LayerDialog.Content>
              <LayerDialog.Title>Edit token</LayerDialog.Title>
              <LayerDialog.Description>Rotate credentials</LayerDialog.Description>
              <LayerDialog.Body>Body content</LayerDialog.Body>
              <LayerDialog.Actions>
                <LayerDialog.Action>Save</LayerDialog.Action>
              </LayerDialog.Actions>
            </LayerDialog.Content>
          </LayerDialog.Root>
          <DeleteResourceDialog
            resourceName="prod-db"
            resourceType="database"
            trigger={<Button variant="destructive">Delete DB</Button>}
          />
          <CommandPalette>
            <CommandPaletteTrigger render={<Button>Commands</Button>} />
            <CommandPaletteContent items={commands}>
              <CommandPaletteInput />
              <CommandPaletteEmpty />
              <CommandPaletteList>
                <CommandPaletteGroup>
                  <CommandPaletteGroupLabel>Actions</CommandPaletteGroupLabel>
                  <CommandPaletteItem value={commands[0]}>
                    Deploy project
                    <CommandPaletteShortcut>⌘D</CommandPaletteShortcut>
                  </CommandPaletteItem>
                </CommandPaletteGroup>
              </CommandPaletteList>
            </CommandPaletteContent>
          </CommandPalette>
        </TooltipProvider>
      </ToastProvider>,
    );

    expect(html).toContain("Hover me");
    expect(html).toContain("Open layer dialog");
    expect(html).toContain("Delete DB");
  });

  it("renders data display, resource list, flow, code highlighting, artifacts, and chart components", () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation((...args) => {
      const msg = String(args[0] ?? "");
      if (msg.includes("The width(") && msg.includes("height(")) return;
    });

    try {
      const html = expectNonEmptySSR(
        <ShikiProvider languages={["typescript"]}>
          <ResourceList>
            <ResourceListHeader title="Clusters" description="Active regions" />
            <ResourceListToolbar>
              <Input aria-label="Filter clusters" placeholder="Search…" />
            </ResourceListToolbar>
            <ResourceListContent>
              <Table>
                <TableCaption>Cluster inventory</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>us-east-1</TableCell>
                    <TableCell>Healthy</TableCell>
                  </TableRow>
                </TableBody>
                <TableFooter>
                  <TableRow>
                    <TableCell colSpan={2}>1 cluster</TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </ResourceListContent>
            <ResourceListAside>Summary panel</ResourceListAside>
            <ResourceListFooter>Showing 1 of 1</ResourceListFooter>
          </ResourceList>

          <CodeHighlighted
            code="export const ok = true;"
            lang="typescript"
            title="index.ts"
            showLineNumbers
            showCopyButton
          />

          <Flow>
            <FlowNode>
              <FlowAnchor type="start">Ingest</FlowAnchor>
            </FlowNode>
            <FlowParallel>
              <FlowList>
                <FlowNode>Build</FlowNode>
              </FlowList>
              <FlowNode>Test</FlowNode>
            </FlowParallel>
            <FlowNode>
              <FlowAnchor type="end">Deploy</FlowAnchor>
            </FlowNode>
          </Flow>

          <Artifacts
            repos={sampleRepos}
            defaultLocation={{ repo: "kumi-ui", tab: "code", file: "README.md" }}
          />
          <ArtifactsDiff
            diffs={sampleRepos[0].commits[0].diffs}
            mode="unified"
            onModeChange={() => {}}
          />

          <ChartContainer config={chartConfig} className="h-48 w-full">
            <BarChart data={chartData}>
              <XAxis dataKey="day" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="requests" fill="var(--color-requests)" />
            </BarChart>
          </ChartContainer>
        </ShikiProvider>,
      );

      expect(html).toContain("Cluster inventory");
      expect(html).toContain("export const ok = true;");
      expect(html).toContain("Ingest");
      expect(html).toContain("kumi-ui");
      expect(html).toContain("data-slot=\"chart\"");
    } finally {
      warnSpy.mockRestore();
    }
  });
});

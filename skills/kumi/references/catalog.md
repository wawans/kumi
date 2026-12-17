# Kumi Component Catalog (67 Registry Items)

Install any item with `pnpm dlx shadcn@latest add @kumi/<name>` (or `npx shadcn@latest add @kumi/<name>`).

## Foundation (2)

| Item | Type | Purpose |
|---|---|---|
| `@kumi/theme` | `registry:theme` | OKLCH `:root`/`.dark` tokens, Tailwind v4 `@theme inline` mappings, `#root { isolation: isolate; }` |
| `@kumi/utils` | `registry:lib` | `cn()` class merge helper (`clsx` + `tailwind-merge`) |

## Inputs & Forms (13)

| Item | Primary Exports | Key Notes |
|---|---|---|
| `@kumi/button` | `Button`, `buttonVariants` | Secondary default; `primary`, `secondary`, `info`, `success`, `warning`, `ghost`, `destructive`, `secondary-destructive`, `outline`; sizes `xs`/`sm`/`base`/`lg`; `shape="base"\|"square"\|"circle"`; `loading` |
| `@kumi/button-group` | `ButtonGroup`, `ButtonGroupText`, `ButtonGroupSeparator` | Attached horizontal/vertical button strip |
| `@kumi/input` | `Input`, `inputVariants` | Base UI `Field.Control` wired; sizes `xs`/`sm`/`base`/`lg`; `aria-invalid` ring |
| `@kumi/input-group` | `InputGroup`, `InputGroupAddon`, `InputGroupInput`, `InputGroupText`, `InputGroupButton` | Prefix/suffix addons, icons, inline buttons |
| `@kumi/textarea` | `Textarea`, `InputArea`, `textareaVariants` | Wrapped in `BaseField.Control`; `InputArea` alias exported |
| `@kumi/label` | `Label` | Standalone form label |
| `@kumi/field` | `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldControl` | Composed form field with label, optional tooltip, description, and `FieldError` |
| `@kumi/checkbox` | `Checkbox`, `CheckboxGroup` | Base UI Checkbox with indeterminate state and group support |
| `@kumi/radio-group` | `RadioGroup`, `RadioGroupItem` | Base UI RadioGroup |
| `@kumi/switch` | `Switch`, `SwitchGroup` | `primary` / `neutral` variants, `sm` / `base` / `lg` sizes |
| `@kumi/slider` | `Slider` | Single-thumb or multi-thumb range slider |
| `@kumi/sensitive-input` | `SensitiveInput` | Secret/password input with show/hide eye toggle (auto-disabled when input is disabled) |
| `@kumi/tag-input` | `TagInput` | Multi-value chip input emitting per-tag hidden `<input name={name}>` for native FormData |

## Selection & Search (5)

| Item | Primary Exports | Key Notes |
|---|---|---|
| `@kumi/select` | `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectGroup`, `SelectGroupLabel`, `SelectLabel`, `SelectSeparator` | Base UI Select with grouped labels and placeholder styling |
| `@kumi/combobox` | `Combobox`, `ComboboxInput`, `ComboboxContent`, `ComboboxItem`, `ComboboxEmpty`, `ComboboxGroup`, `ComboboxChips` | Searchable single and multi-select with chips |
| `@kumi/autocomplete` | `Autocomplete`, `AutocompleteInput`, `AutocompleteContent`, `AutocompleteItem`, `AutocompleteGroup`, `AutocompleteEmpty` | Free-text combobox suggestions on Base UI Autocomplete |
| `@kumi/command-palette` | `CommandPalette`, `CommandPaletteTrigger`, `CommandPaletteContent`, `CommandPaletteInput`, `CommandPaletteList`, `CommandPaletteGroup`, `CommandPaletteItem`, `CommandPaletteFooter` | Modal spotlight search (`⌘K`/`Ctrl+K`) on Base UI Dialog + inline Autocomplete |
| `@kumi/date-picker` | `DatePicker`, `Calendar` | Single-date and date-range popover picker with keyboard grid navigation |

## Layout & Surfaces (7)

| Item | Primary Exports | Key Notes |
|---|---|---|
| `@kumi/card` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter` | Hairline bordered surface (`base` / `secondary` / `recessed`) |
| `@kumi/layer-card` | `LayerCard`, `LayerCardPrimary`, `LayerCardSecondary` | Recessed outer frame + elevated white primary card surface |
| `@kumi/grid` | `Grid`, `GridItem` | Responsive CSS grid presets (`default`, `2up`, `3up`, `4up`, `2-1`, `1-2`; gaps `none`/`sm`/`base`/`lg`) |
| `@kumi/separator` | `Separator` | Hairline horizontal/vertical divider on Base UI Separator |
| `@kumi/scroll-area` | `ScrollArea`, `ScrollAreaRoot`, `ScrollAreaViewport`, `ScrollAreaContent`, `ScrollAreaScrollbar` | Custom styled scrollbars on Base UI ScrollArea |
| `@kumi/collapsible` | `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent` | Animated panel height via `--collapsible-panel-height` |
| `@kumi/accordion` | `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent` | Single or multiple open disclosure panels |

## Navigation (6)

| Item | Primary Exports | Key Notes |
|---|---|---|
| `@kumi/sidebar` | `SidebarProvider`, `Sidebar`, `SidebarHeader`, `SidebarContent`, `SidebarFooter`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuButton`, `SidebarTrigger`, `SidebarRail`, `SidebarInset`, `useSidebar` | Desktop rail (`icon`/`offcanvas`/`none`) + mobile dialog drawer + `⌘B` shortcut |
| `@kumi/tabs` | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` | `default` / `outline` / `underline` variants with animated `BaseTabs.Indicator` |
| `@kumi/breadcrumbs` | `Breadcrumbs`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis` | Semantic `<nav aria-label="Breadcrumb">` trail |
| `@kumi/pagination` | `Pagination`, `PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis` | Accessible page controls with `sr-only` labels |
| `@kumi/link` | `Link`, `linkVariants` | `inline` (default underlined prose) / `subtle` / `plain`, optional external icon |
| `@kumi/table-of-contents` | `TableOfContents`, `useTableOfContentsActiveId` | Sticky outline with SSR-safe scrollspy hook and click-pinning |

## Overlays & Actions (7)

| Item | Primary Exports | Key Notes |
|---|---|---|
| `@kumi/dialog` | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose` | Standard Base UI Dialog |
| `@kumi/layer-dialog` | `LayerDialog` (`Root`, `Alert`, `Trigger`, `Content`, `Title`, `Description`, `Body`, `Actions`, `Action`) | Strict layered modal with `ScrollArea` body, sticky header, actions outside white card surface, `dismissDisabled`, `verticalAlign` |
| `@kumi/sheet` | `Sheet`, `SheetTrigger`, `SheetClose`, `SheetContent`, `SheetHeader`, `SheetTitle`, `SheetDescription`, `SheetBody`, `SheetFooter` | Slide-over side inspector drawer (`right`/`left`/`top`/`bottom`, sizes `sm`–`full`) on Base UI Dialog |
| `@kumi/popover` | `Popover`, `PopoverTrigger`, `PopoverContent`, `PopoverTitle`, `PopoverDescription`, `PopoverClose` | Base UI Popover with smart positioning |
| `@kumi/dropdown-menu` | `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`, `DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent`, `DropdownMenuGroup`, `DropdownMenuLabel`, `DropdownMenuSeparator`, `DropdownMenuShortcut` | Full menu with checkbox, radio, submenus, and `variant="danger"` |
| `@kumi/context-menu` | `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuCheckboxItem`, `ContextMenuRadioGroup`, `ContextMenuRadioItem`, `ContextMenuSub`, `ContextMenuSubTrigger`, `ContextMenuSubContent`, `ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator`, `ContextMenuShortcut` | Pointer-anchored right-click menu on Base UI ContextMenu |
| `@kumi/toolbar` | `Toolbar`, `ToolbarButton`, `ToolbarLink`, `ToolbarSeparator`, `ToolbarGroup` | Keyboard roving-focus action toolbar |

## Data & Feedback (16)

| Item | Primary Exports | Key Notes |
|---|---|---|
| `@kumi/alert` | `Alert`, `alertVariants` | Semantic tint fills (`default`, `info`, `success`, `warning`, `destructive`), `title` & `icon` props; `role="alert"` on warning/destructive, `role="status"` otherwise |
| `@kumi/banner` | `Banner`, `BannerAction`, `bannerVariants` | Full-width contextual message bar (`default`/`alert`/`error`/`success`/`secondary`, `base`/`sm`) with accent-aware `Banner.Action` |
| `@kumi/badge` | `Badge`, `badgeVariants` | `default`, `secondary`, `neutral`, `outline`, `beta`, `info`, `success`, `warning`, `destructive`, `danger`, `error`; `appearance="filled" \| "dot"` |
| `@kumi/avatar` | `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroup` | Image with initials fallback on Base UI Avatar |
| `@kumi/stat-card` | `StatCard`, `StatCardHeader`, `StatCardLabel`, `StatCardValue`, `StatCardDelta`, `StatCardDescription`, `StatCardSparkline`, `StatCardFooter` | Compact KPI metric card with tabular numbers, inverse-aware trend deltas, and pure-SVG sparklines |
| `@kumi/table` | `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption` | Scrollable card container, `default` / `compact` density |
| `@kumi/data-table` | `DataTable`, `DataTableColumnHeader`, `dataTableFeatures` | TanStack Table v9 dashboard block with search, sorting, multi-select faceted filter, column visibility, row selection + bulk actions, and pagination |
| `@kumi/progress` | `Progress`, `ProgressLabel`, `ProgressValue` | Determinate & indeterminate progress bar |
| `@kumi/meter` | `Meter` | Quota/capacity meter with `showValue` and `customValue` |
| `@kumi/loader` | `Loader` | `xs` / `sm` / `base` / `lg` or numeric pixel size |
| `@kumi/skeleton` | `Skeleton` | Pulse loading placeholder |
| `@kumi/toast` | `ToastProvider`, `useToastManager`, `createToastManager` | Tinted fills over opaque `bg-card` shell; supports `type: "info" \| "success" \| "warning" \| "destructive" \| "error"` |
| `@kumi/tooltip` | `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent` | Inverted contrast tooltip on Base UI |
| `@kumi/empty` | `Empty` | Structured empty state (`icon`, `title`, `description`, `children` for actions) |
| `@kumi/text` | `Text`, `Heading`, `Code` | Dense typography scale (`heading1`–`heading3`, `body`, `secondary`, `mono`, `caption`) |
| `@kumi/kbd` | `Kbd`, `KbdGroup` | Keyboard shortcut keycap |

## Utilities, Code & Blocks (11)

| Item | Type | Primary Exports | Key Notes |
|---|---|---|---|
| `@kumi/clipboard-text` | `registry:ui` | `ClipboardText` | Block monospace copy surface with optional `title` and `masked` reveal toggle |
| `@kumi/inline-copy-text` | `registry:ui` | `InlineCopyText` | Inline copyable `<code>` pill (`text` prop) |
| `@kumi/code-highlighted` | `registry:ui` | `ShikiProvider`, `CodeHighlighted`, `useShikiHighlighter` | WASM-free `shiki/core` JS regex engine; `github-light` / `vesper` dual themes |
| `@kumi/diff-viewer` | `registry:ui` | `DiffViewer` | Standalone unified & side-by-side split code diff viewer with collapsible files, status badges, and hunk headers |
| `@kumi/file-tree` | `registry:ui` | `FileTree`, `buildFileTree` | Accessible WAI-ARIA file/folder tree explorer with search filter and keyboard navigation |
| `@kumi/chart` | `registry:ui` | `ChartContainer`, `ChartTooltip`, `ChartTooltipContent`, `ChartLegend`, `ChartLegendContent`, `ChartStyle` | Recharts v3 wrapper wired to `--chart-1..5` |
| `@kumi/flow` | `registry:ui` | `Flow`, `FlowList`, `FlowNode`, `FlowParallel`, `FlowAnchor` | Automatic SVG cubic-Bézier workflow diagrams with drag-to-pan |
| `@kumi/page-header` | `registry:block` | `PageHeader`, `PageHeaderRow`, `PageHeaderHeading`, `PageHeaderTitle`, `PageHeaderDescription`, `PageHeaderActions` | Page title, description, actions, and bottom divider |
| `@kumi/resource-list` | `registry:block` | `ResourceList`, `ResourceListHeader`, `ResourceListItem`, `ResourceListIcon`, `ResourceListContent`, `ResourceListTitle`, `ResourceListDescription`, `ResourceListMeta`, `ResourceListActions`, `ResourceListEmpty` | Structured resource directory rows |
| `@kumi/delete-resource` | `registry:block` | `DeleteResourceDialog`, `DeleteResource` | Typed-confirmation destructive modal using `LayerDialog.Alert`, `InlineCopyText`, `errorMessage`, `isDeleting`, `caseSensitive` |
| `@kumi/artifacts` | `registry:block` | `Artifacts`, `ArtifactsDiff` | Composed Git/repository browser composing `@kumi/file-tree`, `@kumi/diff-viewer`, and `@kumi/code-highlighted` |

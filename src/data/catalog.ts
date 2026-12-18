import registryJson from "../../registry.json";
import type {
  CategoryId,
  CategoryMeta,
  ComponentCatalogItem,
  GuideItem,
} from "@/components/types";

export const REPO_URL = "https://github.com/wawans/kumi";
export const SITE_URL = "https://wawans.github.io/kumi";
export const REGISTRY_URL = `${SITE_URL}/r/{name}.json`;
export const LLMS_TXT_URL = `${SITE_URL}/llms.txt`;

export const GUIDES: GuideItem[] = [
  {
    path: "/",
    title: "Overview",
    description: "Design principles, architecture, and live gallery of Kumi.",
  },
  {
    path: "/docs/installation",
    title: "Installation",
    description: "Register @kumi in components.json, add theme tokens, and install components.",
  },
  {
    path: "/docs/tokens",
    title: "Design Tokens",
    description: "Surface hierarchy, OKLCH semantic & status tokens, radii, and typography scale.",
  },
  {
    path: "/docs/skills",
    title: "Agent Skills",
    description: "Install the Kumi skill for Claude Code, Cursor, Codex, Antigravity, and other coding agents.",
  },
  {
    path: "/components",
    title: "All Components",
    description: "Browse and filter all Kumi UI components and blocks.",
  },
  {
    path: "/blocks",
    title: "Blocks",
    description: "Full-page templates and composed console blocks.",
  },
  {
    path: "/llms.txt",
    title: "llms.txt",
    description: "Machine-readable plain-text catalog of Kumi docs and all registry items.",
    external: true,
    href: LLMS_TXT_URL,
  },
];

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "inputs-forms",
    label: "Inputs & Forms",
    description: "Buttons, text inputs, validation fields, toggles, and form controls.",
  },
  {
    id: "selection-search",
    label: "Selection & Search",
    description: "Select dropdowns, searchable comboboxes, autocomplete, command palette, and date pickers.",
  },
  {
    id: "layout-surfaces",
    label: "Layout & Surfaces",
    description: "Layered cards, grids, hairline dividers, scroll areas, and disclosure containers.",
  },
  {
    id: "navigation",
    label: "Navigation",
    description: "App sidebars, segmented & underline tabs, breadcrumbs, pagination, links, and scrollspy TOC.",
  },
  {
    id: "overlays-actions",
    label: "Overlays & Actions",
    description: "Dialogs, layered modals, popovers, dropdown menus, and action toolbars.",
  },
  {
    id: "data-feedback",
    label: "Data & Feedback",
    description: "Tables, badges, alerts, progress indicators, toasts, tooltips, empty states, and typography.",
  },
  {
    id: "utilities-code",
    label: "Utilities & Code",
    description: "Clipboard helpers, syntax-highlighted code, diffs, file trees, charts, and flow diagrams.",
  },
  {
    id: "blocks",
    label: "Blocks",
    description: "Composed dashboard blocks and full-page console templates.",
  },
];

const CATEGORY_BY_SLUG: Record<string, CategoryId> = {
  // Inputs & Forms (13)
  button: "inputs-forms",
  "button-group": "inputs-forms",
  input: "inputs-forms",
  "input-group": "inputs-forms",
  textarea: "inputs-forms",
  label: "inputs-forms",
  field: "inputs-forms",
  checkbox: "inputs-forms",
  "radio-group": "inputs-forms",
  switch: "inputs-forms",
  slider: "inputs-forms",
  "sensitive-input": "inputs-forms",
  "tag-input": "inputs-forms",

  // Selection & Search (5)
  select: "selection-search",
  combobox: "selection-search",
  autocomplete: "selection-search",
  "command-palette": "selection-search",
  "date-picker": "selection-search",

  // Layout & Surfaces (7)
  card: "layout-surfaces",
  "layer-card": "layout-surfaces",
  grid: "layout-surfaces",
  separator: "layout-surfaces",
  "scroll-area": "layout-surfaces",
  collapsible: "layout-surfaces",
  accordion: "layout-surfaces",

  // Navigation (6)
  sidebar: "navigation",
  tabs: "navigation",
  breadcrumbs: "navigation",
  pagination: "navigation",
  link: "navigation",
  "table-of-contents": "navigation",

  // Overlays & Actions (7)
  dialog: "overlays-actions",
  "layer-dialog": "overlays-actions",
  sheet: "overlays-actions",
  popover: "overlays-actions",
  "dropdown-menu": "overlays-actions",
  "context-menu": "overlays-actions",
  toolbar: "overlays-actions",

  // Data & Feedback (15)
  alert: "data-feedback",
  banner: "data-feedback",
  badge: "data-feedback",
  avatar: "data-feedback",
  "stat-card": "data-feedback",
  table: "data-feedback",
  progress: "data-feedback",
  meter: "data-feedback",
  loader: "data-feedback",
  skeleton: "data-feedback",
  toast: "data-feedback",
  tooltip: "data-feedback",
  empty: "data-feedback",
  text: "data-feedback",
  kbd: "data-feedback",

  // Utilities & Code (7)
  "clipboard-text": "utilities-code",
  "inline-copy-text": "utilities-code",
  "code-highlighted": "utilities-code",
  "diff-viewer": "utilities-code",
  "file-tree": "utilities-code",
  chart: "utilities-code",
  flow: "utilities-code",

  // Blocks (10)
  "page-header": "blocks",
  "resource-list": "blocks",
  "delete-resource": "blocks",
  "data-table": "blocks",
  artifacts: "blocks",
  "console-shell": "blocks",
  "docs-shell": "blocks",
  "settings-page": "blocks",
  "resource-inspector": "blocks",
  "form-patterns": "blocks",
};

const ALIASES_BY_SLUG: Record<string, string[]> = {
  "layer-dialog": ["modal", "popup", "confirmation"],
  sheet: ["drawer", "side panel", "inspector", "slide-over"],
  dialog: ["modal", "popup"],
  "dropdown-menu": ["menu", "actions"],
  "context-menu": ["right-click", "menu", "popup-menu"],
  banner: ["notice", "announcement", "callout", "alert bar"],
  "stat-card": ["kpi", "metric", "sparkline", "stats", "counter"],
  "data-table": ["tanstack", "grid", "sort", "filter", "bulk actions", "table"],
  "diff-viewer": ["git diff", "patch", "unified", "split", "code review"],
  "file-tree": ["directory", "explorer", "folder", "tree", "files"],
  "command-palette": ["cmdk", "spotlight", "search", "palette", "quick jump"],
  "sensitive-input": ["password", "secret", "api key", "token"],
  "inline-copy-text": ["copy", "clipboard"],
  "clipboard-text": ["copy", "code", "snippet", "command"],
  "code-highlighted": ["shiki", "syntax", "code block", "highlight"],
  "delete-resource": ["confirm", "destructive", "danger", "remove"],
  "table-of-contents": ["toc", "scrollspy", "outline"],
  "resource-list": ["list", "directory", "rows"],
  artifacts: ["git", "repo", "diff", "files", "tree"],
  "console-shell": ["dashboard", "app shell", "layout", "template", "console", "admin"],
  "docs-shell": ["documentation", "docs", "showcase", "wiki", "knowledge base", "guide", "toc", "template", "shell"],
  "settings-page": ["settings", "api keys", "tokens", "danger zone", "workspace", "template"],
  "resource-inspector": ["master-detail", "drawer", "inspector", "sheet", "template"],
  "form-patterns": ["form", "validation", "zod", "react-hook-form", "schema", "template"],
  textarea: ["input-area", "InputArea", "multiline"],
  toast: ["notification", "snackbar", "banner"],
  alert: ["banner", "callout", "notice"],
  loader: ["spinner", "loading"],
  meter: ["gauge", "quota", "usage"],
  kbd: ["shortcut", "hotkey", "keyboard"],
  flow: ["diagram", "workflow", "pipeline", "nodes"],
  chart: ["recharts", "graph", "timeseries", "bar", "area", "line"],
};

interface RawRegistryItem {
  name: string;
  type: string;
  title?: string;
  description?: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files?: Array<{ path: string; target?: string }>;
}

const rawItems = registryJson.items as RawRegistryItem[];

export const TOTAL_REGISTRY_COUNT = rawItems.length;

const categoryOrder = new Map<CategoryId, number>(
  CATEGORIES.map((c, idx) => [c.id, idx]),
);

const slugOrderInCategory = new Map<string, number>(
  Object.keys(CATEGORY_BY_SLUG).map((slug, idx) => [slug, idx]),
);

export const COMPONENTS: ComponentCatalogItem[] = rawItems
  .filter(
    (item): item is RawRegistryItem & { type: "registry:ui" | "registry:block" } =>
      item.type === "registry:ui" || item.type === "registry:block",
  )
  .map((item) => {
    const category =
      CATEGORY_BY_SLUG[item.name] ??
      (item.type === "registry:block" ? "blocks" : "utilities-code");
    return {
      slug: item.name,
      title: item.title ?? item.name,
      description: item.description ?? "",
      type: item.type,
      category,
      dependencies: item.dependencies ?? [],
      registryDependencies: item.registryDependencies ?? [],
      sourceFile: item.files?.[0]?.path ?? `registry/kumi/ui/${item.name}.tsx`,
      aliases: ALIASES_BY_SLUG[item.name] ?? [],
    };
  })
  .sort((a, b) => {
    const catDiff =
      (categoryOrder.get(a.category) ?? 99) -
      (categoryOrder.get(b.category) ?? 99);
    if (catDiff !== 0) return catDiff;
    return (
      (slugOrderInCategory.get(a.slug) ?? 999) -
      (slugOrderInCategory.get(b.slug) ?? 999)
    );
  });

export const UI_COMPONENTS: ComponentCatalogItem[] = COMPONENTS.filter(
  (item) => item.type === "registry:ui",
);

export const BLOCKS: ComponentCatalogItem[] = COMPONENTS.filter(
  (item) => item.type === "registry:block",
);

export function getItemPath(
  item: Pick<ComponentCatalogItem, "slug" | "type">,
): string {
  return item.type === "registry:block"
    ? `/blocks/${item.slug}`
    : `/components/${item.slug}`;
}

const COMPONENT_MAP = new Map<string, ComponentCatalogItem>(
  COMPONENTS.map((item) => [item.slug, item]),
);

const CATEGORY_MAP = new Map<CategoryId, CategoryMeta>(
  CATEGORIES.map((cat) => [cat.id, cat]),
);

export function getComponentBySlug(
  slug: string,
): ComponentCatalogItem | undefined {
  return COMPONENT_MAP.get(slug);
}

export function getCategoryMeta(id: CategoryId): CategoryMeta {
  return CATEGORY_MAP.get(id) ?? CATEGORIES[0];
}

export function getComponentsByCategory(
  id: CategoryId,
): ComponentCatalogItem[] {
  return COMPONENTS.filter((item) => item.category === id);
}

export function getComponentNeighbors(slug: string): {
  prev: ComponentCatalogItem | null;
  next: ComponentCatalogItem | null;
} {
  const index = COMPONENTS.findIndex((item) => item.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? COMPONENTS[index - 1] : null,
    next: index < COMPONENTS.length - 1 ? COMPONENTS[index + 1] : null,
  };
}

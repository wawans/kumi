import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  extractRuntimeExports,
  parseCatalogMetadata,
} from "./generate-catalog-docs.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const registryPath = path.join(root, "registry.json");
const packageJsonPath = path.join(root, "package.json");
const catalogPath = path.join(root, "src/data/catalog.ts");
const globalsCssPath = path.join(root, "registry/kumi/styles/globals.css");
const docsComponentsDir = path.join(root, "src/pages/components");

const args = new Set(process.argv.slice(2));
const dryRun = args.has("--dry-run");

const SITE_ORIGIN = (
  process.env.KUMI_SITE_URL ?? "https://wawans.github.io/kumi"
).replace(/\/$/, "");

const pkg = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
const version = pkg.version ?? "0.0.0";
const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"));
const templatePath = path.join(distDir, "index.html");

if (!dryRun && !fs.existsSync(templatePath)) {
  console.error("Error: dist/index.html not found. Run `pnpm build` first.");
  process.exit(1);
}

const baseHtml = fs.existsSync(templatePath)
  ? fs.readFileSync(templatePath, "utf8")
  : "<!doctype html><html><head><title></title></head><body></body></html>";

/* -------------------------------------------------------------------------- */
/* HTML stub helpers                                                          */
/* -------------------------------------------------------------------------- */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderStub({ title, description, routePath }) {
  const canonical = `${SITE_ORIGIN}${routePath === "/" ? "/" : routePath}`;
  let html = baseHtml.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtml(title)}</title>`,
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
  );
  const canonicalTag = `<link rel="canonical" href="${escapeHtml(canonical)}" />`;
  if (html.includes('rel="canonical"')) {
    html = html.replace(/<link\s+rel="canonical"[^>]*>/, canonicalTag);
  } else {
    html = html.replace("</head>", `    ${canonicalTag}\n  </head>`);
  }
  return html;
}

function renderRedirectStub({ title, redirectHref, canonicalUrl }) {
  const safeHref = escapeHtml(redirectHref);
  const safeCanonical = escapeHtml(canonicalUrl);
  const safeTitle = escapeHtml(title);
  return [
    "<!doctype html>",
    '<html lang="en">',
    "  <head>",
    '    <meta charset="UTF-8" />',
    '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />',
    `    <title>Redirecting — ${safeTitle}</title>`,
    '    <meta name="robots" content="noindex" />',
    `    <meta http-equiv="refresh" content="0; url=${safeHref}" />`,
    `    <link rel="canonical" href="${safeCanonical}" />`,
    "  </head>",
    "  <body>",
    `    <p>Redirecting to <a href="${safeHref}">${safeHref}</a>…</p>`,
    "  </body>",
    "</html>",
    "",
  ].join("\n");
}

/* -------------------------------------------------------------------------- */
/* Parsing helpers for llms-full.txt                                          */
/* -------------------------------------------------------------------------- */

function parseCssBlock(cssText, headerPattern) {
  const clean = cssText.replace(/\/\*[\s\S]*?\*\//g, "");
  const match = clean.match(headerPattern);
  if (!match || match.index === undefined) return {};
  const openIdx = clean.indexOf("{", match.index);
  if (openIdx === -1) return {};

  let depth = 0;
  let closeIdx = -1;
  for (let i = openIdx; i < clean.length; i += 1) {
    if (clean[i] === "{") depth += 1;
    else if (clean[i] === "}") {
      depth -= 1;
      if (depth === 0) {
        closeIdx = i;
        break;
      }
    }
  }
  if (closeIdx === -1) return {};

  const body = clean.slice(openIdx + 1, closeIdx);
  const vars = {};
  for (const decl of body.matchAll(/(--[a-zA-Z0-9-]+)\s*:\s*([^;]+);/g)) {
    vars[decl[1].trim()] = decl[2].replace(/\s+/g, " ").trim();
  }
  return vars;
}

function parseTokensFromGlobals(cssPath) {
  if (!fs.existsSync(cssPath)) {
    return { light: {}, dark: {}, theme: {} };
  }
  const cssText = fs.readFileSync(cssPath, "utf8");
  return {
    light: parseCssBlock(cssText, /:root\s*\{/),
    dark: parseCssBlock(cssText, /\.dark\s*\{/),
    theme: parseCssBlock(cssText, /@theme\s+inline\s*\{/),
  };
}

/**
 * Extracts the `usage` string or template literal from a component docs file
 * (`src/pages/components/<name>.tsx`).
 */
function extractUsageSnippet(docSource) {
  const match = docSource.match(/(?:^|[\n,{])\s*usage\s*:\s*([`'"])/);
  if (!match || match.index === undefined) return null;

  const quote = match[1];
  const quoteStart = match.index + match[0].length - 1;
  let i = quoteStart + 1;
  let out = "";

  while (i < docSource.length) {
    const ch = docSource[i];
    if (ch === "\\") {
      const next = docSource[i + 1] ?? "";
      if (quote === "`") {
        if (next === "`" || next === "$" || next === "\\") {
          out += next;
          i += 2;
          continue;
        }
      } else {
        if (next === "n") {
          out += "\n";
          i += 2;
          continue;
        }
        if (next === "t") {
          out += "\t";
          i += 2;
          continue;
        }
        if (next === quote || next === "\\") {
          out += next;
          i += 2;
          continue;
        }
      }
      out += ch + next;
      i += 2;
      continue;
    }

    if (ch === quote) {
      return out.trim();
    }

    out += ch;
    i += 1;
  }

  return null;
}

/* -------------------------------------------------------------------------- */
/* Partition and order registry items                                         */
/* -------------------------------------------------------------------------- */

const catalogMeta = fs.existsSync(catalogPath)
  ? parseCatalogMetadata(fs.readFileSync(catalogPath, "utf8"))
  : { categories: [], categoryBySlug: new Map(), slugOrder: new Map() };

const categoryOrder = new Map(
  catalogMeta.categories.map((cat, idx) => [cat.id, idx]),
);
const categoryLabelById = new Map(
  catalogMeta.categories.map((cat) => [cat.id, cat.label]),
);

function sortRegistryItems(list) {
  return [...list].sort((a, b) => {
    const catA = catalogMeta.categoryBySlug.get(a.name);
    const catB = catalogMeta.categoryBySlug.get(b.name);
    const catDiff =
      (categoryOrder.get(catA) ?? 99) - (categoryOrder.get(catB) ?? 99);
    if (catDiff !== 0) return catDiff;
    const slugDiff =
      (catalogMeta.slugOrder.get(a.name) ?? 9999) -
      (catalogMeta.slugOrder.get(b.name) ?? 9999);
    if (slugDiff !== 0) return slugDiff;
    return a.name.localeCompare(b.name);
  });
}

function getCanonicalRoutePath(item) {
  return item.type === "registry:block"
    ? `/blocks/${item.name}`
    : `/components/${item.name}`;
}

const totalCount = registry.items.length;
const uiComponentItems = sortRegistryItems(
  registry.items.filter((item) => item.type === "registry:ui"),
);
const blockItems = sortRegistryItems(
  registry.items.filter((item) => item.type === "registry:block"),
);
const uiItems = [...uiComponentItems, ...blockItems];
const uiComponentCount = uiComponentItems.length;
const blockCount = blockItems.length;
const foundationItems = registry.items.filter(
  (item) => item.type !== "registry:ui" && item.type !== "registry:block",
);
const foundationCount = foundationItems.length;

/* -------------------------------------------------------------------------- */
/* Route definitions                                                          */
/* -------------------------------------------------------------------------- */

const guideRoutes = [
  {
    routePath: "/",
    label: "Overview",
    title: "Kumi — Copy-Paste UI Component Registry",
    description:
      "Copy-paste UI component registry (shadcn/ui-compatible) for compact dashboards and developer tools, built on Base UI, Tailwind CSS v4, and Phosphor icons.",
  },
  {
    routePath: "/docs/installation",
    label: "Installation",
    title: "Installation — Kumi UI",
    description:
      "Register the @kumi namespace in components.json, install @kumi/theme, and add copy-paste components with the shadcn CLI.",
  },
  {
    routePath: "/docs/tokens",
    label: "Design Tokens",
    title: "Design Tokens — Kumi UI",
    description:
      "Explore Kumi's OKLCH semantic surface hierarchy, hairline borders, status tokens, chart palette, and dark mode variables.",
  },
  {
    routePath: "/docs/skills",
    label: "Agent Skills",
    title: "Agent Skills — Kumi UI",
    description:
      "Install the Kumi Agent Skill via `npx skills add wawans/kumi`, configure the shadcn MCP server, or read llms-full.txt.",
  },
  {
    routePath: "/components",
    label: "Components",
    title: "Components — Kumi UI",
    description: `Browse all ${uiComponentCount} Kumi UI components built on Base UI primitives and Tailwind CSS v4.`,
  },
  {
    routePath: "/blocks",
    label: "Blocks",
    title: "Blocks — Kumi UI",
    description: `Browse all ${blockCount} composed Kumi UI blocks and full-page console templates built on Base UI primitives and OKLCH tokens.`,
  },
];

const componentRoutes = uiComponentItems.map((item) => ({
  routePath: `/components/${item.name}`,
  title: `${item.title ?? item.name} — Kumi UI`,
  description:
    item.description ??
    `${item.title ?? item.name} component in the Kumi shadcn-compatible registry.`,
}));

const blockRoutes = blockItems.map((item) => ({
  routePath: `/blocks/${item.name}`,
  title: `${item.title ?? item.name} — Kumi UI`,
  description:
    item.description ??
    `${item.title ?? item.name} block in the Kumi shadcn-compatible registry.`,
}));

const legacyBlockRedirects = blockItems.map((item) => ({
  fromPath: `/components/${item.name}`,
  toPath: `/blocks/${item.name}`,
  title: `${item.title ?? item.name} — Kumi UI`,
}));

// Canonical routes only (excludes legacy redirect paths from sitemap.xml)
const canonicalRoutes = [...guideRoutes, ...componentRoutes, ...blockRoutes];

/* -------------------------------------------------------------------------- */
/* Build llms.txt                                                             */
/* -------------------------------------------------------------------------- */

const llmsLines = [
  `# Kumi UI (v${version})`,
  "",
  "> Copy-paste UI component registry (shadcn/ui-compatible) for compact dashboards and developer tools.",
  `> v${version} — ${totalCount} registry items (${foundationCount} foundation items, ${uiComponentCount} UI components, and ${blockCount} blocks) built on Base UI (@base-ui/react), Tailwind CSS v4, and Phosphor icons (@phosphor-icons/react). MIT licensed.`,
  "",
  "## Quick Install & AI Access",
  "",
  `- Registry URL: ${SITE_ORIGIN}/r/{name}.json`,
  `- Full LLM Reference (tokens, exports, and usage snippets for all items): ${SITE_ORIGIN}/llms-full.txt`,
  `- Add registry: \`pnpm dlx shadcn@latest registry add @kumi=${SITE_ORIGIN}/r/{name}.json\``,
  "- Install theme: `pnpm dlx shadcn@latest add @kumi/theme`",
  "- Install Agent Skill: `pnpm dlx skills add wawans/kumi`",
  "- Initialize shadcn MCP Server (after adding `@kumi` to `components.json`): `pnpm dlx shadcn@latest mcp init`",
  "",
  "## Guides",
  "",
  ...guideRoutes.map(
    (g) =>
      `- [${g.label}](${SITE_ORIGIN}${g.routePath === "/" ? "/" : g.routePath}): ${g.description}`,
  ),
  `- [Full LLM Reference (llms-full.txt)](${SITE_ORIGIN}/llms-full.txt): Complete plain-text specification with OKLCH tokens, DESIGN.md rules, exported symbols, and usage snippets for every component and block.`,
  "",
  `## UI Components (${uiComponentCount} items)`,
  "",
  ...uiComponentItems.map(
    (item) =>
      `- [${item.title ?? item.name}](${SITE_ORIGIN}/components/${item.name}) (\`@kumi/${item.name}\`): ${item.description ?? ""}`,
  ),
  "",
  `## Blocks (${blockCount} items)`,
  "",
  ...blockItems.map(
    (item) =>
      `- [${item.title ?? item.name}](${SITE_ORIGIN}/blocks/${item.name}) [block] (\`@kumi/${item.name}\`): ${item.description ?? ""}`,
  ),
  "",
  `## Foundation Registry Items (${foundationCount} items)`,
  "",
  "- `@kumi/theme` (`registry:theme`): OKLCH semantic, surface, status, and chart CSS variables + Tailwind v4 `@theme inline` mappings + `#root, #__next, .root { isolation: isolate; }`.",
  "- `@kumi/utils` (`registry:lib`): `cn()` class merge helper (`clsx` + `tailwind-merge`).",
  "",
];
const llmsTxtContent = llmsLines.join("\n");

/* -------------------------------------------------------------------------- */
/* Build llms-full.txt                                                        */
/* -------------------------------------------------------------------------- */

const tokens = parseTokensFromGlobals(globalsCssPath);
const allTokenKeys = Array.from(
  new Set([...Object.keys(tokens.light), ...Object.keys(tokens.dark)]),
);

function renderFullItemSection(item) {
  const canonicalUrl = `${SITE_ORIGIN}${getCanonicalRoutePath(item)}`;
  const sourceRelPath =
    item.files?.[0]?.path ?? `registry/kumi/ui/${item.name}.tsx`;
  const sourceAbsPath = path.join(root, sourceRelPath);
  const exportsList = fs.existsSync(sourceAbsPath)
    ? extractRuntimeExports(fs.readFileSync(sourceAbsPath, "utf8"))
    : [];

  const docPath = path.join(docsComponentsDir, `${item.name}.tsx`);
  const usageSnippet = fs.existsSync(docPath)
    ? extractUsageSnippet(fs.readFileSync(docPath, "utf8"))
    : null;

  const catId = catalogMeta.categoryBySlug.get(item.name);
  const catLabel = catId ? (categoryLabelById.get(catId) ?? catId) : "General";

  const npmDeps =
    item.dependencies && item.dependencies.length > 0
      ? item.dependencies.map((d) => `\`${d}\``).join(", ")
      : "none";
  const regDeps =
    item.registryDependencies && item.registryDependencies.length > 0
      ? item.registryDependencies.map((d) => `\`${d}\``).join(", ")
      : "none";
  const exportsText =
    exportsList.length > 0
      ? exportsList.map((sym) => `\`${sym}\``).join(", ")
      : "none";

  const section = [
    `### ${item.title ?? item.name} (\`@kumi/${item.name}\`)`,
    "",
    `- URL: ${canonicalUrl}`,
    `- Registry: \`@kumi/${item.name}\` (\`${item.type}\`)`,
    `- Category: ${catLabel}`,
    `- Install: \`pnpm dlx shadcn@latest add @kumi/${item.name}\``,
    `- Description: ${item.description ?? ""}`,
    `- Dependencies: ${npmDeps}`,
    `- Registry Dependencies: ${regDeps}`,
    `- Exports: ${exportsText}`,
  ];

  if (usageSnippet) {
    section.push("", "```tsx", usageSnippet, "```");
  }

  section.push("");
  return section.join("\n");
}

const llmsFullLines = [
  `# Kumi UI (v${version}) — Full LLM Reference`,
  "",
  "> Copy-paste UI component registry (shadcn/ui-compatible) for compact dashboards and developer tools.",
  `> v${version} — ${totalCount} registry items (${foundationCount} foundation items, ${uiComponentCount} UI components, and ${blockCount} blocks) built on Base UI (@base-ui/react), Tailwind CSS v4, and Phosphor icons (@phosphor-icons/react). MIT licensed.`,
  `> Site: ${SITE_ORIGIN}`,
  `> Compact index: ${SITE_ORIGIN}/llms.txt`,
  "",
  "## 1. Quick Install & shadcn MCP Setup",
  "",
  "Register the `@kumi` namespace in `components.json`:",
  "",
  "```json",
  "{",
  '  "registries": {',
  `    "@kumi": "${SITE_ORIGIN}/r/{name}.json"`,
  "  }",
  "}",
  "```",
  "",
  "CLI commands:",
  "",
  "```bash",
  `# 1. Register @kumi namespace`,
  `pnpm dlx shadcn@latest registry add @kumi=${SITE_ORIGIN}/r/{name}.json`,
  "",
  "# 2. Install OKLCH theme tokens + portal isolation rule",
  "pnpm dlx shadcn@latest add @kumi/theme",
  "",
  "# 3. Install components or blocks (transitive @kumi/* deps resolve automatically)",
  "pnpm dlx shadcn@latest add @kumi/button @kumi/input @kumi/field @kumi/layer-dialog",
  "",
  "# 4. Optional: Install the Kumi Agent Skill (agentskills.io)",
  "pnpm dlx skills add wawans/kumi",
  "",
  "# 5. Optional: Initialize the shadcn MCP server for live search & install in coding agents",
  "pnpm dlx shadcn@latest mcp init",
  "```",
  "",
  "Once `@kumi` is registered in `components.json` and `shadcn mcp init` is configured, MCP-capable coding agents (Claude Code, Cursor, Codex, Antigravity) can browse, search, inspect, and install `@kumi/*` components live.",
  "",
  "## 2. Core Rules (Non-Negotiable — DESIGN.md Summary)",
  "",
  "1. **Base UI only — never Radix:** All interactive primitives come from `@base-ui/react`. Compose custom elements with Base UI's `render` prop (`render={<a href=\"...\" />}` or `render={<Button />}`). NEVER write Radix `asChild` or import `@radix-ui/*`.",
  "2. **Phosphor icons only — never Lucide:** Import icons from `@phosphor-icons/react` (e.g. `PlusIcon`, `TrashIcon`). Mark decorative icons with `aria-hidden` and provide `aria-label` on icon-only controls.",
  "3. **Semantic tokens only — zero raw Tailwind colors and zero `dark:` classes:** Use semantic tokens (`bg-background`, `bg-card`, `bg-popover`, `bg-accent`, `bg-muted`, `text-foreground`, `text-muted-foreground`, `border-border`, `ring-input`, `bg-success-tint`, `text-destructive-tint-foreground`, etc.). Never use raw palette colors (`bg-blue-500`, `text-zinc-900`, `bg-white`) or `dark:*` utilities inside Kumi components; dark mode is driven purely by `.dark` CSS variable overrides.",
  "4. **Surfaces over shadows:** Use the surface hierarchy (`canvas`/`--background` -> `base`/`--card` -> `elevated`/`--popover`, plus `recessed`/`--accent` and `tint`/`--muted`) with hairline rings (`--border` / `--input`). Reserve shadows for popovers and dialogs.",
  "5. **Secondary-default buttons:** `Button` defaults to `variant=\"secondary\"`. Reserve `variant=\"primary\"` for the single main action per view; use `destructive` or `secondary-destructive` for irreversible actions.",
  "6. **Form fields via `Field`:** Pair form controls (`Input`, `Textarea`, `Select`, `Switch`, `Checkbox`, `SensitiveInput`, `TagInput`) with `Field` (`label`, `description`, `error`, `required`) for automatic `id`, `aria-describedby`, and `aria-invalid` wiring.",
  "7. **Portal isolation:** Keep `#root, #__next, .root { isolation: isolate; }` in global CSS (installed by `@kumi/theme`) so Base UI portals layer cleanly without escalating `z-index`.",
  "8. **Import alias contract:** Registry components import `cn` from `@/lib/utils` and peer components from `@/components/ui/<name>` — never relative `./` or `../` paths.",
  "",
  "## 3. OKLCH Design Tokens (`registry/kumi/styles/globals.css`)",
  "",
  "| Token | Light (`:root`) | Dark (`.dark`) |",
  "|---|---|---|",
  ...allTokenKeys.map((key) => {
    const lightVal = tokens.light[key] ?? "—";
    const darkVal =
      tokens.dark[key] ?? (tokens.light[key] ? `${tokens.light[key]} (inherited)` : "—");
    return `| \`${key}\` | \`${lightVal}\` | \`${darkVal}\` |`;
  }),
  "",
  "### `@theme inline` Mappings",
  "",
  `- \`--font-sans\`: \`${tokens.theme["--font-sans"] ?? ""}\``,
  `- \`--radius-sm\`: \`${tokens.theme["--radius-sm"] ?? ""}\``,
  `- \`--radius-md\`: \`${tokens.theme["--radius-md"] ?? ""}\``,
  `- \`--radius-lg\`: \`${tokens.theme["--radius-lg"] ?? ""}\``,
  `- \`--radius-xl\`: \`${tokens.theme["--radius-xl"] ?? ""}\``,
  `- Color utilities: ${Object.keys(tokens.theme).filter((k) => k.startsWith("--color-")).length} semantic \`--color-*\` mappings wired to CSS variables for Tailwind v4 utility classes.`,
  "",
  `## 4. Foundation Registry Items (${foundationCount} items)`,
  "",
  ...foundationItems.map((item) => {
    const deps =
      item.dependencies && item.dependencies.length > 0
        ? item.dependencies.map((d) => `\`${d}\``).join(", ")
        : "none";
    return `- \`@kumi/${item.name}\` (\`${item.type}\`): ${item.description ?? ""} (Dependencies: ${deps})`;
  }),
  "",
  `## 5. UI Components (${uiComponentCount} items)`,
  "",
  ...uiComponentItems.map((item) => renderFullItemSection(item)),
  `## 6. Blocks (${blockCount} items)`,
  "",
  ...blockItems.map((item) => renderFullItemSection(item)),
];
const llmsFullTxtContent = `${llmsFullLines.join("\n").trimEnd()}\n`;

/* -------------------------------------------------------------------------- */
/* Build sitemap.xml (canonical URLs only)                                    */
/* -------------------------------------------------------------------------- */

const today = new Date().toISOString().slice(0, 10);
const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...canonicalRoutes.map(
    (r) =>
      `  <url><loc>${escapeHtml(`${SITE_ORIGIN}${r.routePath === "/" ? "/" : r.routePath}`)}</loc><lastmod>${today}</lastmod></url>`,
  ),
  "</urlset>",
  "",
].join("\n");

/* -------------------------------------------------------------------------- */
/* Emit files (or summarize in --dry-run mode)                                */
/* -------------------------------------------------------------------------- */

if (dryRun) {
  console.log(
    `[dry-run] Kumi v${version}: ${canonicalRoutes.length} canonical stubs (${guideRoutes.length} guides, ${componentRoutes.length} components, ${blockRoutes.length} blocks), ${legacyBlockRedirects.length} legacy block redirects, sitemap.xml (${canonicalRoutes.length} URLs), llms.txt (${Buffer.byteLength(llmsTxtContent, "utf8")} bytes), llms-full.txt (${Buffer.byteLength(llmsFullTxtContent, "utf8")} bytes).`,
  );
  process.exit(0);
}

// 1. Write static per-route HTML stubs (HTTP 200 on GitHub Pages)
let stubCount = 0;
for (const route of canonicalRoutes) {
  const html = renderStub(route);
  if (route.routePath === "/") {
    fs.writeFileSync(templatePath, html);
    stubCount += 1;
    continue;
  }
  const relDir = route.routePath.replace(/^\//, "");
  const outDir = path.join(distDir, relDir);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html);
  stubCount += 1;
}

// 2. Write lightweight legacy redirect stubs for blocks at /components/<slug>/index.html
const basePath = (process.env.VITE_BASE_PATH ?? "/").replace(/\/?$/, "/");
let redirectCount = 0;
for (const redir of legacyBlockRedirects) {
  const redirectHref = `${basePath}${redir.toPath.replace(/^\//, "")}`;
  const canonicalUrl = `${SITE_ORIGIN}${redir.toPath}`;
  const html = renderRedirectStub({
    title: redir.title,
    redirectHref,
    canonicalUrl,
  });
  const relDir = redir.fromPath.replace(/^\//, "");
  const outDir = path.join(distDir, relDir);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html);
  redirectCount += 1;
}

// 3. Write 404.html fallback for unknown routes
fs.writeFileSync(
  path.join(distDir, "404.html"),
  renderStub({
    title: "Page Not Found — Kumi UI",
    description: "The requested Kumi documentation page could not be found.",
    routePath: "/",
  }),
);

// 4. Write sitemap.xml (canonical routes only; legacy redirects excluded)
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml);

// 5. Write llms.txt & llms-full.txt to dist/ and public/
fs.writeFileSync(path.join(distDir, "llms.txt"), llmsTxtContent);
fs.writeFileSync(path.join(root, "public", "llms.txt"), llmsTxtContent);
fs.writeFileSync(path.join(distDir, "llms-full.txt"), llmsFullTxtContent);
fs.writeFileSync(path.join(root, "public", "llms-full.txt"), llmsFullTxtContent);

console.log(
  `Generated ${stubCount} canonical route stubs, ${redirectCount} legacy block redirects, 404.html, sitemap.xml, llms.txt, and llms-full.txt (v${version}).`,
);

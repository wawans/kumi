import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const registryPath = path.join(root, "registry.json");

const SITE_ORIGIN = (
  process.env.KUMI_SITE_URL ?? "https://wawans.github.io/kumi"
).replace(/\/$/, "");

const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"));
const templatePath = path.join(distDir, "index.html");

if (!fs.existsSync(templatePath)) {
  console.error("Error: dist/index.html not found. Run `pnpm build` first.");
  process.exit(1);
}

const baseHtml = fs.readFileSync(templatePath, "utf8");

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

const totalCount = registry.items.length;
const uiComponentCount = registry.items.filter(
  (item) => item.type === "registry:ui",
).length;
const blockCount = registry.items.filter(
  (item) => item.type === "registry:block",
).length;
const uiItems = registry.items.filter(
  (item) => item.type === "registry:ui" || item.type === "registry:block",
);
const foundationCount = totalCount - uiItems.length;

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
      "Install the Kumi Agent Skill via `npx skills add wawans/kumi` to provide coding agents with Kumi's component catalog, OKLCH tokens, and Base UI composition rules.",
  },
  {
    routePath: "/components",
    label: "Components",
    title: "Components — Kumi UI",
    description: `Browse all ${uiItems.length} Kumi UI components and composed blocks built on Base UI primitives and Tailwind CSS v4.`,
  },
];

const componentRoutes = uiItems.map((item) => ({
  routePath: `/components/${item.name}`,
  title: `${item.title ?? item.name} — Kumi UI`,
  description:
    item.description ??
    `${item.title ?? item.name} component in the Kumi shadcn-compatible registry.`,
}));

const allRoutes = [...guideRoutes, ...componentRoutes];

// 1. Write static per-route HTML stubs (HTTP 200 on GitHub Pages)
let stubCount = 0;
for (const route of allRoutes) {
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

// 2. Write 404.html fallback for unknown routes
fs.writeFileSync(
  path.join(distDir, "404.html"),
  renderStub({
    title: "Page Not Found — Kumi UI",
    description: "The requested Kumi documentation page could not be found.",
    routePath: "/",
  }),
);

// 3. Generate sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...allRoutes.map(
    (r) =>
      `  <url><loc>${escapeHtml(`${SITE_ORIGIN}${r.routePath === "/" ? "/" : r.routePath}`)}</loc><lastmod>${today}</lastmod></url>`,
  ),
  "</urlset>",
  "",
].join("\n");
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml);

// 4. Generate llms.txt
const llmsLines = [
  "# Kumi UI",
  "",
  "> Copy-paste UI component registry (shadcn/ui-compatible) for compact dashboards and developer tools.",
  `> ${totalCount} registry items (theme, utils, ${uiComponentCount} UI components, and ${blockCount} blocks) built on Base UI (@base-ui/react), Tailwind CSS v4, and Phosphor icons (@phosphor-icons/react). MIT licensed.`,
  "",
  "## Quick Install",
  "",
  `- Registry URL: ${SITE_ORIGIN}/r/{name}.json`,
  "- Add registry: `pnpm dlx shadcn@latest registry add @kumi=" +
    `${SITE_ORIGIN}/r/{name}.json\``,
  "- Install theme: `pnpm dlx shadcn@latest add @kumi/theme`",
  "- Install Agent Skill: `pnpm dlx skills add wawans/kumi`",
  "",
  "## Guides",
  "",
  ...guideRoutes.map(
    (g) =>
      `- [${g.label}](${SITE_ORIGIN}${g.routePath === "/" ? "/" : g.routePath}): ${g.description}`,
  ),
  "",
  `## Components & Blocks (${uiItems.length} items)`,
  "",
  ...uiItems.map((item) => {
    const typeLabel = item.type === "registry:block" ? " [block]" : "";
    return `- [${item.title ?? item.name}](${SITE_ORIGIN}/components/${item.name})${typeLabel} (\`@kumi/${item.name}\`): ${item.description ?? ""}`;
  }),
  "",
  `## Foundation Registry Items (${foundationCount} items)`,
  "",
  "- `@kumi/theme` (`registry:theme`): OKLCH semantic, surface, status, and chart CSS variables + Tailwind v4 `@theme inline` mappings + `#root, #__next, .root { isolation: isolate; }`.",
  "- `@kumi/utils` (`registry:lib`): `cn()` class merge helper (`clsx` + `tailwind-merge`).",
  "",
];
fs.writeFileSync(path.join(distDir, "llms.txt"), llmsLines.join("\n"));

// Also emit public/llms.txt so local `vite dev` serves `/llms.txt` cleanly
fs.writeFileSync(path.join(root, "public", "llms.txt"), llmsLines.join("\n"));

console.log(
  `Generated ${stubCount} static route HTML stubs, 404.html, sitemap.xml, and llms.txt in dist/.`,
);

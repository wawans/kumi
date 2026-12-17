import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DEFAULT_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);

/* -------------------------------------------------------------------------- */
/* Comment- & string-aware TSX stripping helpers                              */
/* -------------------------------------------------------------------------- */

/**
 * Strips line and block comments from JS/TS/TSX while preserving string and
 * template literals intact (so URLs or regex-like strings aren't corrupted).
 */
export function stripComments(source) {
  let out = "";
  const len = source.length;
  let i = 0;

  while (i < len) {
    const ch = source[i];
    const next = i + 1 < len ? source[i + 1] : "";

    if (ch === "/" && next === "/") {
      i += 2;
      while (i < len && source[i] !== "\n") i += 1;
      continue;
    }

    if (ch === "/" && next === "*") {
      i += 2;
      while (i < len && !(source[i] === "*" && source[i + 1] === "/")) {
        if (source[i] === "\n") out += "\n";
        i += 1;
      }
      i = Math.min(i + 2, len);
      continue;
    }

    if (ch === '"' || ch === "'") {
      // Single-line quoted string (guard against unclosed JSX apostrophes).
      let j = i + 1;
      let closed = false;
      while (j < len) {
        if (source[j] === "\\") {
          j += 2;
          continue;
        }
        if (source[j] === "\n") break;
        if (source[j] === ch) {
          closed = true;
          j += 1;
          break;
        }
        j += 1;
      }
      if (closed) {
        out += source.slice(i, j);
        i = j;
        continue;
      }
      out += ch;
      i += 1;
      continue;
    }

    if (ch === "`") {
      let j = i + 1;
      while (j < len) {
        if (source[j] === "\\") {
          j += 2;
          continue;
        }
        if (source[j] === "`") {
          j += 1;
          break;
        }
        j += 1;
      }
      out += source.slice(i, j);
      i = j;
      continue;
    }

    out += ch;
    i += 1;
  }

  return out;
}

/**
 * Strips comments and replaces string/template literal contents with empty
 * placeholders so keyword matching never triggers on JSDoc or string contents.
 */
function stripCommentsAndStrings(source) {
  let out = "";
  const len = source.length;
  let i = 0;

  function scanTemplate() {
    out += "``";
    i += 1;
    while (i < len) {
      const ch = source[i];
      if (ch === "\\") {
        if (source[i + 1] === "\n") out += "\n";
        i += 2;
        continue;
      }
      if (ch === "`") {
        i += 1;
        return;
      }
      if (ch === "$" && source[i + 1] === "{") {
        out += " ";
        i += 2;
        let depth = 1;
        while (i < len && depth > 0) {
          const c = source[i];
          const n = i + 1 < len ? source[i + 1] : "";
          if (c === "/" && n === "/") {
            i += 2;
            while (i < len && source[i] !== "\n") i += 1;
            continue;
          }
          if (c === "/" && n === "*") {
            i += 2;
            while (i < len && !(source[i] === "*" && source[i + 1] === "/")) {
              if (source[i] === "\n") out += "\n";
              i += 1;
            }
            i = Math.min(i + 2, len);
            continue;
          }
          if (c === '"' || c === "'") {
            scanQuoted(c);
            continue;
          }
          if (c === "`") {
            scanTemplate();
            continue;
          }
          if (c === "{") depth += 1;
          else if (c === "}") depth -= 1;
          if (c === "\n") out += "\n";
          i += 1;
        }
        continue;
      }
      if (ch === "\n") out += "\n";
      i += 1;
    }
  }

  function scanQuoted(quote) {
    let j = i + 1;
    let closed = false;
    while (j < len) {
      if (source[j] === "\\") {
        j += 2;
        continue;
      }
      if (source[j] === "\n") break;
      if (source[j] === quote) {
        closed = true;
        j += 1;
        break;
      }
      j += 1;
    }
    if (closed) {
      out += '""';
      i = j;
    } else {
      out += quote;
      i += 1;
    }
  }

  while (i < len) {
    const ch = source[i];
    const next = i + 1 < len ? source[i + 1] : "";

    if (ch === "/" && next === "/") {
      i += 2;
      while (i < len && source[i] !== "\n") i += 1;
      continue;
    }
    if (ch === "/" && next === "*") {
      i += 2;
      while (i < len && !(source[i] === "*" && source[i + 1] === "/")) {
        if (source[i] === "\n") out += "\n";
        i += 1;
      }
      i = Math.min(i + 2, len);
      continue;
    }
    if (ch === '"' || ch === "'") {
      scanQuoted(ch);
      continue;
    }
    if (ch === "`") {
      scanTemplate();
      continue;
    }
    out += ch;
    i += 1;
  }

  return out;
}

/* -------------------------------------------------------------------------- */
/* Runtime export extraction                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Extracts exported runtime symbol names from a TS/TSX source file.
 * Handles `export { ... }`, `export function ...`, `export const/let/var ...`,
 * `export class ...`, and `export * as ...`, while ignoring `export type`,
 * `export interface`, `export declare`, `export default`, and inline `type`
 * specifiers inside `export { ... }`.
 */
export function extractRuntimeExports(source) {
  const cleaned = stripCommentsAndStrings(source);
  const symbols = [];
  const seen = new Set();

  const addSymbol = (name) => {
    if (!name || seen.has(name)) return;
    if (!/^[A-Za-z_$][\w$]*$/.test(name)) return;
    seen.add(name);
    symbols.push(name);
  };

  const exportRe =
    /(?:^|[;\n}])\s*export\s+(?:(type|interface|declare|default)\b|(?:async\s+)?function\s+([A-Za-z_$][\w$]*)|(?:const|let|var|class|enum)\s+([A-Za-z_$][\w$]*)|\*\s+as\s+([A-Za-z_$][\w$]*)|\{([^}]*)\})/g;

  for (const match of cleaned.matchAll(exportRe)) {
    const ignoredKeyword = match[1];
    if (ignoredKeyword) continue;

    if (match[2]) {
      addSymbol(match[2]);
      continue;
    }
    if (match[3]) {
      addSymbol(match[3]);
      continue;
    }
    if (match[4]) {
      addSymbol(match[4]);
      continue;
    }
    if (match[5] !== undefined) {
      const specifiers = match[5].split(",");
      for (const rawSpec of specifiers) {
        const spec = rawSpec.trim();
        if (!spec || /^type\s+/.test(spec)) continue;
        const asMatch = spec.match(
          /^([A-Za-z_$][\w$]*)\s+as\s+([A-Za-z_$][\w$]*)$/,
        );
        if (asMatch) {
          if (asMatch[2] !== "default") addSymbol(asMatch[2]);
        } else {
          addSymbol(spec);
        }
      }
    }
  }

  return symbols;
}

/* -------------------------------------------------------------------------- */
/* Catalog metadata parser (src/data/catalog.ts)                              */
/* -------------------------------------------------------------------------- */

function unescapeStringLiteral(raw) {
  return raw
    .replace(/\\"/g, '"')
    .replace(/\\'/g, "'")
    .replace(/\\n/g, "\n")
    .replace(/\\\\/g, "\\");
}

function extractStringProp(objText, propName) {
  const re = new RegExp(
    `\\b${propName}\\s*:\\s*(?:"((?:[^"\\\\]|\\\\.)*)"|'((?:[^'\\\\]|\\\\.)*)')`,
  );
  const match = objText.match(re);
  if (!match) return "";
  return unescapeStringLiteral(match[1] ?? match[2] ?? "");
}

/**
 * Parses `CATEGORIES` (in order, with id/label/description) and
 * `CATEGORY_BY_SLUG` (slug -> categoryId, preserving declared order) from
 * `src/data/catalog.ts`.
 */
export function parseCatalogMetadata(catalogSource) {
  const cleaned = stripComments(catalogSource);

  const categories = [];
  const categoriesBlockMatch = cleaned.match(
    /export\s+const\s+CATEGORIES\s*(?::[^=]+)?=\s*\[([\s\S]*?)\];/,
  );
  if (categoriesBlockMatch) {
    for (const objMatch of categoriesBlockMatch[1].matchAll(/\{([\s\S]*?)\}/g)) {
      const body = objMatch[1];
      const id = extractStringProp(body, "id");
      const label = extractStringProp(body, "label");
      const description = extractStringProp(body, "description");
      if (id) {
        categories.push({ id, label: label || id, description });
      }
    }
  }

  const categoryBySlug = new Map();
  const slugOrder = new Map();
  const mapBlockMatch = cleaned.match(
    /(?:export\s+)?const\s+CATEGORY_BY_SLUG\s*(?::[^=]+)?=\s*\{([\s\S]*?)\};/,
  );
  if (mapBlockMatch) {
    let idx = 0;
    for (const m of mapBlockMatch[1].matchAll(
      /(?:["']([a-z0-9-]+)["']|\b([a-z][a-z0-9_]*))\s*:\s*["']([^"']+)["']/gi,
    )) {
      const slug = m[1] ?? m[2];
      const category = m[3];
      categoryBySlug.set(slug, category);
      slugOrder.set(slug, idx);
      idx += 1;
    }
  }

  return { categories, categoryBySlug, slugOrder };
}

/* -------------------------------------------------------------------------- */
/* Markdown generator                                                         */
/* -------------------------------------------------------------------------- */

function escapeTableCell(text) {
  return String(text ?? "")
    .replace(/\r?\n+/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\|/g, "\\|")
    .trim();
}

function formatCodeList(items) {
  if (!items || items.length === 0) return "—";
  return items.map((item) => `\`${item}\``).join(", ");
}

/**
 * Generates deterministic Markdown for `skills/kumi/references/catalog.md`.
 */
export function generateCatalogMarkdown(rootDir = DEFAULT_ROOT) {
  const registryPath = path.join(rootDir, "registry.json");
  const catalogPath = path.join(rootDir, "src/data/catalog.ts");

  const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"));
  const catalogSource = fs.readFileSync(catalogPath, "utf8");
  const { categories, categoryBySlug, slugOrder } =
    parseCatalogMetadata(catalogSource);

  const items = Array.isArray(registry.items) ? registry.items : [];
  const totalCount = items.length;

  const foundationPriority = new Map([
    ["theme", 0],
    ["utils", 1],
  ]);

  const foundationItems = items
    .filter(
      (item) => item.type !== "registry:ui" && item.type !== "registry:block",
    )
    .sort((a, b) => {
      const pa = foundationPriority.get(a.name) ?? 99;
      const pb = foundationPriority.get(b.name) ?? 99;
      if (pa !== pb) return pa - pb;
      return a.name.localeCompare(b.name);
    });

  const uiAndBlockItems = items.filter(
    (item) => item.type === "registry:ui" || item.type === "registry:block",
  );

  // Group UI & block items by category in `CATEGORIES` order.
  const grouped = new Map(categories.map((cat) => [cat.id, []]));
  const uncategorized = [];

  for (const item of uiAndBlockItems) {
    const catId = categoryBySlug.get(item.name);
    if (catId && grouped.has(catId)) {
      grouped.get(catId).push(item);
    } else {
      uncategorized.push(item);
    }
  }

  const sortCategoryItems = (list) =>
    list.sort((a, b) => {
      const oa = slugOrder.get(a.name) ?? 9999;
      const ob = slugOrder.get(b.name) ?? 9999;
      if (oa !== ob) return oa - ob;
      return a.name.localeCompare(b.name);
    });

  const lines = [
    "<!-- Auto-generated by scripts/generate-catalog-docs.mjs. Do not edit manually; run `pnpm catalog:sync`. -->",
    "",
    `# Kumi Component Catalog (${totalCount} Registry Items)`,
    "",
    "Install any item with `pnpm dlx shadcn@latest add @kumi/<name>` (or `npx shadcn@latest add @kumi/<name>`).",
    "",
  ];

  // Foundation section
  lines.push(`## Foundation (${foundationItems.length})`);
  lines.push("");
  lines.push("| Item | Type | Dependencies | Description |");
  lines.push("|---|---|---|---|");
  for (const item of foundationItems) {
    const deps = [
      ...(item.registryDependencies ?? []),
      ...(item.dependencies ?? []),
    ];
    lines.push(
      `| \`@kumi/${item.name}\` | \`${item.type}\` | ${formatCodeList(deps)} | ${escapeTableCell(item.description)} |`,
    );
  }
  lines.push("");

  // Category sections from src/data/catalog.ts
  const sections = categories.map((cat) => ({
    label: cat.label,
    items: sortCategoryItems(grouped.get(cat.id) ?? []),
  }));
  if (uncategorized.length > 0) {
    sections.push({
      label: "Other",
      items: sortCategoryItems(uncategorized),
    });
  }

  for (const section of sections) {
    if (section.items.length === 0) continue;
    lines.push(`## ${section.label} (${section.items.length})`);
    lines.push("");
    lines.push("| Item | Type | Exports | Dependencies | Description |");
    lines.push("|---|---|---|---|---|");

    for (const item of section.items) {
      const sourceRelPath =
        item.files?.[0]?.path ?? `registry/kumi/ui/${item.name}.tsx`;
      const sourceAbsPath = path.join(rootDir, sourceRelPath);
      const exportsList = fs.existsSync(sourceAbsPath)
        ? extractRuntimeExports(fs.readFileSync(sourceAbsPath, "utf8"))
        : [];

      const deps = [
        ...(item.registryDependencies ?? []),
        ...(item.dependencies ?? []),
      ];

      lines.push(
        `| \`@kumi/${item.name}\` | \`${item.type}\` | ${formatCodeList(exportsList)} | ${formatCodeList(deps)} | ${escapeTableCell(item.description)} |`,
      );
    }

    lines.push("");
  }

  return `${lines.join("\n").trimEnd()}\n`;
}

/* -------------------------------------------------------------------------- */
/* CLI entrypoint                                                             */
/* -------------------------------------------------------------------------- */

function main() {
  const args = new Set(process.argv.slice(2));
  const checkMode = args.has("--check");
  const stdoutMode = args.has("--stdout");
  const dryRunMode = args.has("--dry-run");

  const outputPath = path.join(
    DEFAULT_ROOT,
    "skills/kumi/references/catalog.md",
  );
  const generated = generateCatalogMarkdown(DEFAULT_ROOT);

  if (stdoutMode) {
    process.stdout.write(generated);
    return;
  }

  if (checkMode) {
    if (!fs.existsSync(outputPath)) {
      console.error(
        "Missing skills/kumi/references/catalog.md.\nRun `pnpm catalog:sync` to regenerate skills/kumi/references/catalog.md",
      );
      process.exit(1);
    }

    const existing = fs.readFileSync(outputPath, "utf8");
    if (existing === generated) {
      console.log(
        "Catalog docs are in sync: skills/kumi/references/catalog.md matches registry.json and src/data/catalog.ts.",
      );
      process.exit(0);
    }

    const existingLines = existing.split("\n");
    const generatedLines = generated.split("\n");
    const maxLen = Math.max(existingLines.length, generatedLines.length);
    let firstDiffLine = -1;
    for (let i = 0; i < maxLen; i += 1) {
      if (existingLines[i] !== generatedLines[i]) {
        firstDiffLine = i + 1;
        break;
      }
    }

    console.error(
      `Catalog docs drift detected in skills/kumi/references/catalog.md (first difference at line ${firstDiffLine}).`,
    );
    if (firstDiffLine > 0) {
      console.error(`  existing:  ${existingLines[firstDiffLine - 1] ?? "<EOF>"}`);
      console.error(`  generated: ${generatedLines[firstDiffLine - 1] ?? "<EOF>"}`);
    }
    console.error(
      "Run `pnpm catalog:sync` to regenerate skills/kumi/references/catalog.md",
    );
    process.exit(1);
  }

  if (dryRunMode) {
    const lineCount = generated.split("\n").length - 1;
    console.log(
      `[dry-run] Would write skills/kumi/references/catalog.md (${lineCount} lines, ${Buffer.byteLength(generated, "utf8")} bytes).`,
    );
    return;
  }

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, generated, "utf8");
  const lineCount = generated.split("\n").length - 1;
  console.log(
    `Generated skills/kumi/references/catalog.md (${lineCount} lines, ${Buffer.byteLength(generated, "utf8")} bytes).`,
  );
}

const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  main();
}

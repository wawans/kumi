import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const registryPath = path.join(root, "registry.json");
const uiDir = path.join(root, "registry/kumi/ui");
const docsComponentsDir = path.join(root, "src/pages/components");
const catalogPath = path.join(root, "src/data/catalog.ts");
const globalsCssPath = path.join(root, "registry/kumi/styles/globals.css");
const syncThemeScriptPath = path.join(root, "scripts/sync-theme.mjs");
const generateCatalogDocsScriptPath = path.join(
  root,
  "scripts/generate-catalog-docs.mjs",
);

const errors = [];
const warnings = [];

function addError(category, message) {
  errors.push({ category, message });
}

function addWarning(category, message) {
  warnings.push({ category, message });
}

/* -------------------------------------------------------------------------- */
/* Lightweight TSX lexer: strips comments & extracts string/template chunks   */
/* -------------------------------------------------------------------------- */

function analyzeTsx(source) {
  const stringLiterals = []; // { value, line }
  let codeWithoutComments = "";
  let codeWithoutCommentsOrStrings = "";

  const len = source.length;
  let i = 0;
  let line = 1;

  function appendNewlines(text, intoCode, intoStripped) {
    let out = "";
    for (let k = 0; k < text.length; k += 1) {
      if (text[k] === "\n") out += "\n";
    }
    if (intoCode) codeWithoutComments += out;
    if (intoStripped) codeWithoutCommentsOrStrings += out;
  }

  function scanTemplateLiteral() {
    // Assumes source[i] === "`"
    codeWithoutComments += "`";
    codeWithoutCommentsOrStrings += "``";
    i += 1;
    let chunk = "";
    let chunkLine = line;

    while (i < len) {
      const ch = source[i];
      if (ch === "\\") {
        const next = i + 1 < len ? source[i + 1] : "";
        chunk += ch + next;
        codeWithoutComments += ch + next;
        if (next === "\n") {
          line += 1;
          codeWithoutCommentsOrStrings += "\n";
        }
        i += 2;
        continue;
      }
      if (ch === "`") {
        if (chunk.length > 0) {
          stringLiterals.push({ value: chunk, line: chunkLine });
        }
        codeWithoutComments += "`";
        i += 1;
        return;
      }
      if (ch === "$" && source[i + 1] === "{") {
        if (chunk.length > 0) {
          stringLiterals.push({ value: chunk, line: chunkLine });
          chunk = "";
        }
        codeWithoutComments += "${";
        codeWithoutCommentsOrStrings += " ";
        i += 2;
        scanExpressionUntilMatchingBrace();
        chunkLine = line;
        continue;
      }
      if (ch === "\n") {
        line += 1;
        codeWithoutCommentsOrStrings += "\n";
      }
      chunk += ch;
      codeWithoutComments += ch;
      i += 1;
    }

    if (chunk.length > 0) {
      stringLiterals.push({ value: chunk, line: chunkLine });
    }
  }

  function scanQuotedString(quote) {
    // Quoted strings in JS/TSX cannot span unescaped newlines.
    // Guarding against unescaped newlines prevents JSX apostrophes (e.g. `can't`)
    // from consuming subsequent code.
    const startIdx = i;
    const startLine = line;
    let j = i + 1;
    let value = "";
    let closed = false;

    while (j < len) {
      const ch = source[j];
      if (ch === "\\") {
        const next = j + 1 < len ? source[j + 1] : "";
        value += ch + next;
        j += 2;
        continue;
      }
      if (ch === "\n") {
        break;
      }
      if (ch === quote) {
        closed = true;
        j += 1;
        break;
      }
      value += ch;
      j += 1;
    }

    if (!closed) {
      codeWithoutComments += quote;
      codeWithoutCommentsOrStrings += quote;
      i = startIdx + 1;
      return;
    }

    const raw = source.slice(startIdx, j);
    stringLiterals.push({ value, line: startLine });
    codeWithoutComments += raw;
    codeWithoutCommentsOrStrings += '""';
    i = j;
  }

  function scanExpressionUntilMatchingBrace() {
    let depth = 1;
    while (i < len && depth > 0) {
      const ch = source[i];
      const next = i + 1 < len ? source[i + 1] : "";

      if (ch === "/" && next === "/") {
        i += 2;
        while (i < len && source[i] !== "\n") i += 1;
        continue;
      }
      if (ch === "/" && next === "*") {
        const start = i;
        i += 2;
        while (i < len && !(source[i] === "*" && source[i + 1] === "/")) {
          if (source[i] === "\n") line += 1;
          i += 1;
        }
        i = Math.min(i + 2, len);
        appendNewlines(source.slice(start, i), true, true);
        continue;
      }
      if (ch === '"' || ch === "'") {
        scanQuotedString(ch);
        continue;
      }
      if (ch === "`") {
        scanTemplateLiteral();
        continue;
      }
      if (ch === "{") {
        depth += 1;
        codeWithoutComments += ch;
        codeWithoutCommentsOrStrings += ch;
        i += 1;
        continue;
      }
      if (ch === "}") {
        depth -= 1;
        codeWithoutComments += ch;
        codeWithoutCommentsOrStrings += depth === 0 ? " " : ch;
        i += 1;
        continue;
      }
      if (ch === "\n") line += 1;
      codeWithoutComments += ch;
      codeWithoutCommentsOrStrings += ch;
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
      const start = i;
      i += 2;
      while (i < len && !(source[i] === "*" && source[i + 1] === "/")) {
        if (source[i] === "\n") line += 1;
        i += 1;
      }
      i = Math.min(i + 2, len);
      appendNewlines(source.slice(start, i), true, true);
      continue;
    }
    if (ch === '"' || ch === "'") {
      scanQuotedString(ch);
      continue;
    }
    if (ch === "`") {
      scanTemplateLiteral();
      continue;
    }
    if (ch === "\n") line += 1;
    codeWithoutComments += ch;
    codeWithoutCommentsOrStrings += ch;
    i += 1;
  }

  return {
    stringLiterals,
    codeWithoutComments,
    codeWithoutCommentsOrStrings,
  };
}

/* -------------------------------------------------------------------------- */
/* Import extraction & package helpers                                        */
/* -------------------------------------------------------------------------- */

function extractImportSpecifiers(codeWithoutComments) {
  const specifiers = [];

  // 1. Side-effect imports: import "spec"
  const sideEffectImportRe = /(?:^|[\n;])\s*import\s+["']([^"']+)["']/g;
  for (const match of codeWithoutComments.matchAll(sideEffectImportRe)) {
    specifiers.push(match[1]);
  }

  // 2. Standard imports: import [type] <bindings> from "spec"
  const fromImportRe =
    /(?:^|[\n;])\s*import\s+(?:type\s+)?(?:[\w$*]+(?:\s+as\s+[\w$]+)?(?:\s*,\s*(?:\{[^}]*\}|\*\s+as\s+[\w$]+))?|\{[^}]*\})\s+from\s+["']([^"']+)["']/g;
  for (const match of codeWithoutComments.matchAll(fromImportRe)) {
    specifiers.push(match[1]);
  }

  // 3. Re-exports: export [type] (* [as X] | { ... }) from "spec"
  const reExportRe =
    /(?:^|[\n;])\s*export\s+(?:type\s+)?(?:\*(?:\s+as\s+[\w$]+)?|\{[^}]*\})\s+from\s+["']([^"']+)["']/g;
  for (const match of codeWithoutComments.matchAll(reExportRe)) {
    specifiers.push(match[1]);
  }

  // 4. Dynamic imports: import("spec")
  const dynamicImportRe = /\bimport\s*\(\s*["']([^"']+)["']\s*\)/g;
  for (const match of codeWithoutComments.matchAll(dynamicImportRe)) {
    specifiers.push(match[1]);
  }

  return specifiers;
}

function getNpmPackageName(specifier) {
  if (specifier.startsWith("@")) {
    const parts = specifier.split("/");
    return parts.length >= 2 ? `${parts[0]}/${parts[1]}` : specifier;
  }
  return specifier.split("/")[0];
}

function isIgnoredRuntimePackage(pkgName) {
  return pkgName === "react" || pkgName === "react-dom";
}

function hasUseClientDirective(codeWithoutComments) {
  const trimmed = codeWithoutComments.replace(/^\uFEFF/, "").trimStart();
  return /^["']use client["']\s*(?:;|\r?\n|$)/.test(trimmed);
}

/* -------------------------------------------------------------------------- */
/* Anti-pattern matchers                                                      */
/* -------------------------------------------------------------------------- */

const TAILWIND_PALETTE_NAMES = [
  "slate",
  "gray",
  "zinc",
  "neutral",
  "stone",
  "red",
  "orange",
  "amber",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "blue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "pink",
  "rose",
].join("|");

const COLOR_UTILITY_PREFIXES = [
  "bg",
  "text",
  "border(?:-[tblrxyse])?",
  "ring(?:-offset)?",
  "outline",
  "fill",
  "stroke",
  "from",
  "via",
  "to",
  "divide",
  "decoration",
  "accent",
  "caret",
  "shadow",
  "inset-shadow",
  "inset-ring",
  "placeholder",
].join("|");

const DARK_VARIANT_RE = /(?:^|[\s:!(])(dark:[a-zA-Z0-9_[\]!-][^\s"'`]*)/g;

const RAW_TAILWIND_COLOR_RE = new RegExp(
  `(?:^|[\\s:!(])((?:${COLOR_UTILITY_PREFIXES})-(?:(?:${TAILWIND_PALETTE_NAMES})-(?:50|100|200|300|400|500|600|700|800|900|950)|white|black)(?:\\/(?:\\d+|\\[[^\\]]+\\]))?)(?=$|[\\s"'\\\`)}!])`,
  "g",
);

const REACT_HOOK_OR_CONTEXT_RE =
  /\b(?:useState|useEffect|useLayoutEffect|useReducer|useRef|useCallback|useMemo|useContext|useId|useImperativeHandle|useSyncExternalStore|useTransition|useDeferredValue|useInsertionEffect|useOptimistic|useActionState|useFormStatus|createContext)\b|\bReact\.use\s*\(/;

const BROWSER_GLOBAL_RE =
  /(?:^|[^.\w$])(?:window|document|navigator|localStorage|sessionStorage|ResizeObserver|IntersectionObserver|MutationObserver|requestAnimationFrame|cancelAnimationFrame|matchMedia|getComputedStyle)\b/;

/* -------------------------------------------------------------------------- */
/* Load registry.json                                                         */
/* -------------------------------------------------------------------------- */

if (!fs.existsSync(registryPath)) {
  console.error("ERROR: registry.json not found at repository root.");
  process.exit(1);
}

let registry;
try {
  registry = JSON.parse(fs.readFileSync(registryPath, "utf8"));
} catch (err) {
  console.error(`ERROR: Failed to parse registry.json: ${err.message}`);
  process.exit(1);
}

if (!Array.isArray(registry.items)) {
  console.error("ERROR: registry.json must contain an `items` array.");
  process.exit(1);
}

const allRegistryNames = new Set();
for (const item of registry.items) {
  if (!item?.name) {
    addError("registry", "Found an item in registry.json without a `name`.");
    continue;
  }
  if (allRegistryNames.has(item.name)) {
    addError("registry", `Duplicate item name "${item.name}" in registry.json.`);
  }
  allRegistryNames.add(item.name);
}

const uiAndBlockItems = registry.items.filter(
  (item) => item.type === "registry:ui" || item.type === "registry:block",
);

/* -------------------------------------------------------------------------- */
/* 1. Registry <-> file completeness                                          */
/* -------------------------------------------------------------------------- */

const registeredUiFilePaths = new Set();

for (const item of registry.items) {
  if (
    item.type === "registry:ui" ||
    item.type === "registry:block" ||
    item.type === "registry:lib"
  ) {
    if (!Array.isArray(item.files) || item.files.length === 0) {
      addError(
        "completeness",
        `Registry item "${item.name}" (${item.type}) has no \`files\` entries.`,
      );
      continue;
    }

    for (const fileEntry of item.files) {
      if (!fileEntry?.path) {
        addError(
          "completeness",
          `Registry item "${item.name}" has a file entry missing \`path\`.`,
        );
        continue;
      }
      const normalizedRelPath = fileEntry.path.replace(/\\/g, "/");
      const absPath = path.join(root, normalizedRelPath);
      if (!fs.existsSync(absPath)) {
        addError(
          "completeness",
          `Registry item "${item.name}" references missing file: ${normalizedRelPath}`,
        );
      }
      if (item.type === "registry:ui" || item.type === "registry:block") {
        registeredUiFilePaths.add(normalizedRelPath);
      }
    }
  }
}

const uiFiles = fs.existsSync(uiDir)
  ? fs
      .readdirSync(uiDir)
      .filter((f) => f.endsWith(".tsx"))
      .sort()
  : [];

for (const fileName of uiFiles) {
  const relPath = `registry/kumi/ui/${fileName}`;
  if (!registeredUiFilePaths.has(relPath)) {
    addError(
      "completeness",
      `Component file ${relPath} is not registered in registry.json.`,
    );
  }
}

/* -------------------------------------------------------------------------- */
/* 2-4 & 6. Per-file static checks on registry/kumi/ui/*.tsx                  */
/* -------------------------------------------------------------------------- */

const fileAnalysisCache = new Map();

for (const fileName of uiFiles) {
  const relPath = `registry/kumi/ui/${fileName}`;
  const absPath = path.join(uiDir, fileName);
  const source = fs.readFileSync(absPath, "utf8");
  const analysis = analyzeTsx(source);
  const specifiers = extractImportSpecifiers(analysis.codeWithoutComments);
  fileAnalysisCache.set(relPath, { source, analysis, specifiers });

  // 2a. No Tailwind `dark:` utilities inside string/template literals
  const darkMatches = [];
  for (const lit of analysis.stringLiterals) {
    for (const match of lit.value.matchAll(DARK_VARIANT_RE)) {
      darkMatches.push(`${match[1]} (line ${lit.line})`);
    }
  }
  if (darkMatches.length > 0) {
    addError(
      "design-anti-patterns",
      `${relPath}: Forbidden Tailwind \`dark:\` utility class(es) found: ${darkMatches.join(", ")}. Dark mode must be token-driven via .dark CSS variables.`,
    );
  }

  // 2b. No raw Tailwind color palette utilities inside string/template literals
  const colorMatches = [];
  for (const lit of analysis.stringLiterals) {
    for (const match of lit.value.matchAll(RAW_TAILWIND_COLOR_RE)) {
      colorMatches.push(`${match[1]} (line ${lit.line})`);
    }
  }
  if (colorMatches.length > 0) {
    addError(
      "design-anti-patterns",
      `${relPath}: Forbidden raw Tailwind color utility class(es) found: ${colorMatches.join(", ")}. Use semantic Kumi tokens instead.`,
    );
  }

  // 2c. No `asChild`, `@radix-ui`, or `lucide-react`
  if (/\basChild\b/.test(analysis.codeWithoutComments)) {
    addError(
      "design-anti-patterns",
      `${relPath}: Forbidden \`asChild\` usage detected. Use Base UI's \`render\` prop instead.`,
    );
  }
  if (analysis.codeWithoutComments.includes("@radix-ui")) {
    addError(
      "design-anti-patterns",
      `${relPath}: Forbidden \`@radix-ui\` reference detected. Use \`@base-ui/react\` primitives only.`,
    );
  }
  if (analysis.codeWithoutComments.includes("lucide-react")) {
    addError(
      "design-anti-patterns",
      `${relPath}: Forbidden \`lucide-react\` reference detected. Use \`@phosphor-icons/react\` icons only.`,
    );
  }

  // 3. Every component file must contain `data-slot=`
  if (!analysis.codeWithoutComments.includes("data-slot=")) {
    addError(
      "data-slot",
      `${relPath}: Missing \`data-slot=\` attribute on component markup.`,
    );
  }

  // 4. Zero relative imports (`./` or `../`) inside registry/kumi/ui/*.tsx
  for (const spec of specifiers) {
    if (spec.startsWith("./") || spec.startsWith("../")) {
      const suggestion = spec.includes("utils")
        ? "@/lib/utils"
        : `@/components/ui/${spec.replace(/^\.\.?\//, "").replace(/\.tsx?$/, "")}`;
      addError(
        "imports",
        `${relPath}: Relative import "${spec}" is forbidden; use "${suggestion}" instead.`,
      );
    }
  }

  // 6. `"use client"` directive check
  const clientReasons = [];
  if (
    specifiers.some(
      (s) => s === "@base-ui/react" || s.startsWith("@base-ui/react/"),
    )
  ) {
    clientReasons.push("@base-ui/react");
  }
  if (specifiers.some((s) => s === "recharts" || s.startsWith("recharts/"))) {
    clientReasons.push("recharts");
  }
  if (specifiers.some((s) => s === "shiki" || s.startsWith("shiki/"))) {
    clientReasons.push("shiki");
  }
  if (REACT_HOOK_OR_CONTEXT_RE.test(analysis.codeWithoutCommentsOrStrings)) {
    clientReasons.push("React hooks/context");
  }
  if (BROWSER_GLOBAL_RE.test(analysis.codeWithoutCommentsOrStrings)) {
    clientReasons.push("browser globals");
  }

  if (
    clientReasons.length > 0 &&
    !hasUseClientDirective(analysis.codeWithoutComments)
  ) {
    addError(
      "use-client",
      `${relPath}: Missing top-level "use client" directive (uses ${clientReasons.join(", ")}).`,
    );
  }
}

/* -------------------------------------------------------------------------- */
/* 5. Exact dependency sync between imports and registry.json                 */
/* -------------------------------------------------------------------------- */

for (const item of uiAndBlockItems) {
  const expectedRegistryDeps = new Set();
  const usedViaRelativeRegistryDeps = new Set();
  const expectedNpmDeps = new Set();

  for (const fileEntry of item.files ?? []) {
    const relPath = fileEntry.path?.replace(/\\/g, "/");
    if (!relPath) continue;

    let cached = fileAnalysisCache.get(relPath);
    if (!cached) {
      const absPath = path.join(root, relPath);
      if (!fs.existsSync(absPath)) continue;
      const source = fs.readFileSync(absPath, "utf8");
      const analysis = analyzeTsx(source);
      const specifiers = extractImportSpecifiers(analysis.codeWithoutComments);
      cached = { source, analysis, specifiers };
      fileAnalysisCache.set(relPath, cached);
    }

    for (const spec of cached.specifiers) {
      if (spec === "@/lib/utils") {
        expectedRegistryDeps.add("@kumi/utils");
      } else if (spec.startsWith("@/components/ui/")) {
        const depName = spec
          .slice("@/components/ui/".length)
          .replace(/\.tsx?$/, "");
        if (depName !== item.name) {
          expectedRegistryDeps.add(`@kumi/${depName}`);
        }
      } else if (spec.startsWith("./")) {
        // Already reported as a forbidden relative import above; track it so we
        // don't emit a misleading "unused registryDependency" alongside it.
        const depName = spec.slice("./".length).replace(/\.tsx?$/, "");
        if (depName !== item.name) {
          usedViaRelativeRegistryDeps.add(`@kumi/${depName}`);
        }
      } else if (
        !spec.startsWith(".") &&
        !spec.startsWith("@/") &&
        !spec.startsWith("node:")
      ) {
        const pkgName = getNpmPackageName(spec);
        if (!isIgnoredRuntimePackage(pkgName)) {
          expectedNpmDeps.add(pkgName);
        }
      }
    }
  }

  const declaredRegistryDeps = new Set(item.registryDependencies ?? []);
  const declaredNpmDeps = new Set(item.dependencies ?? []);

  // Missing registryDependencies
  for (const dep of expectedRegistryDeps) {
    if (!declaredRegistryDeps.has(dep)) {
      addError(
        "dependencies",
        `registry.json "${item.name}": Missing registryDependency "${dep}" (imported in source).`,
      );
    }
  }

  // Unused or unknown registryDependencies
  for (const dep of declaredRegistryDeps) {
    if (dep.startsWith("@kumi/")) {
      const targetName = dep.slice("@kumi/".length);
      if (!allRegistryNames.has(targetName)) {
        addError(
          "dependencies",
          `registry.json "${item.name}": registryDependency "${dep}" does not exist in registry.json.`,
        );
      }
    }
    if (
      !expectedRegistryDeps.has(dep) &&
      !usedViaRelativeRegistryDeps.has(dep)
    ) {
      addError(
        "dependencies",
        `registry.json "${item.name}": Unused registryDependency "${dep}" (not imported in source).`,
      );
    }
  }

  // Missing external npm dependencies
  for (const pkg of expectedNpmDeps) {
    if (!declaredNpmDeps.has(pkg)) {
      addError(
        "dependencies",
        `registry.json "${item.name}": Missing npm dependency "${pkg}" in \`dependencies\` (imported in source).`,
      );
    }
  }

  // Surface unused external npm dependencies as warnings
  for (const pkg of declaredNpmDeps) {
    if (!expectedNpmDeps.has(pkg)) {
      addWarning(
        "dependencies",
        `registry.json "${item.name}": Declared npm dependency "${pkg}" is not directly imported in source.`,
      );
    }
  }
}

/* -------------------------------------------------------------------------- */
/* 7. Docs page & catalog category mapping check                              */
/* -------------------------------------------------------------------------- */

function parseCatalog(filePath) {
  if (!fs.existsSync(filePath)) {
    addError("catalog", "Missing src/data/catalog.ts.");
    return { validCategories: new Set(), categoryBySlug: new Map() };
  }

  const content = fs.readFileSync(filePath, "utf8");
  const { codeWithoutComments } = analyzeTsx(content);

  const validCategories = new Set();
  const categoriesBlockMatch = codeWithoutComments.match(
    /export\s+const\s+CATEGORIES\s*(?::[^=]+)?=\s*\[([\s\S]*?)\];/,
  );
  if (categoriesBlockMatch) {
    for (const m of categoriesBlockMatch[1].matchAll(
      /\bid\s*:\s*["']([^"']+)["']/g,
    )) {
      validCategories.add(m[1]);
    }
  }
  if (validCategories.size === 0) {
    addError(
      "catalog",
      "Could not extract any category IDs from `CATEGORIES` in src/data/catalog.ts.",
    );
  }

  const categoryBySlug = new Map();
  const mapBlockMatch = codeWithoutComments.match(
    /(?:export\s+)?const\s+CATEGORY_BY_SLUG\s*(?::[^=]+)?=\s*\{([\s\S]*?)\};/,
  );
  if (!mapBlockMatch) {
    addError(
      "catalog",
      "Could not locate `CATEGORY_BY_SLUG` mapping in src/data/catalog.ts.",
    );
  } else {
    for (const m of mapBlockMatch[1].matchAll(
      /(?:["']([a-z0-9-]+)["']|\b([a-z][a-z0-9_]*))\s*:\s*["']([^"']+)["']/gi,
    )) {
      const slug = m[1] ?? m[2];
      const category = m[3];
      categoryBySlug.set(slug, category);
    }
  }

  return { validCategories, categoryBySlug };
}

const { validCategories, categoryBySlug } = parseCatalog(catalogPath);
const uiAndBlockNames = new Set(uiAndBlockItems.map((item) => item.name));

for (const item of uiAndBlockItems) {
  const docsPagePath = path.join(docsComponentsDir, `${item.name}.tsx`);
  if (!fs.existsSync(docsPagePath)) {
    addError(
      "docs",
      `Missing docs page for "${item.name}": expected src/pages/components/${item.name}.tsx`,
    );
  }

  if (!categoryBySlug.has(item.name)) {
    addError(
      "catalog",
      `Missing category mapping for "${item.name}" in src/data/catalog.ts (CATEGORY_BY_SLUG).`,
    );
  } else {
    const mappedCategory = categoryBySlug.get(item.name);
    if (validCategories.size > 0 && !validCategories.has(mappedCategory)) {
      addError(
        "catalog",
        `Invalid category "${mappedCategory}" for "${item.name}" in src/data/catalog.ts.`,
      );
    }
  }
}

for (const slug of categoryBySlug.keys()) {
  if (!uiAndBlockNames.has(slug)) {
    addError(
      "catalog",
      `Orphaned CATEGORY_BY_SLUG entry "${slug}" in src/data/catalog.ts (not in registry.json).`,
    );
  }
}

/* -------------------------------------------------------------------------- */
/* 8. Theme sanity & parity check                                             */
/* -------------------------------------------------------------------------- */

const themeItem = registry.items.find(
  (item) => item.name === "theme" && item.type === "registry:theme",
);

if (!themeItem) {
  addError(
    "theme",
    'registry.json is missing the "theme" item (type: "registry:theme").',
  );
} else {
  const fontSans = themeItem.cssVars?.theme?.["--font-sans"];
  if (typeof fontSans !== "string" || fontSans.trim().length === 0) {
    addError(
      "theme",
      'registry.json theme item is missing a non-empty `cssVars.theme["--font-sans"]`.',
    );
  } else {
    if (fontSans.includes("ui-sans-system")) {
      addError(
        "theme",
        'registry.json theme `--font-sans` contains invalid font family "ui-sans-system" (should be "ui-sans-serif").',
      );
    }
    if (/,\s*$/.test(fontSans.trim())) {
      addError(
        "theme",
        `registry.json theme \`--font-sans\` has a trailing comma (truncated value): "${fontSans}"`,
      );
    }
  }

  if (fs.existsSync(syncThemeScriptPath)) {
    const result = spawnSync(
      process.execPath,
      [syncThemeScriptPath, "--check"],
      {
        cwd: root,
        encoding: "utf8",
      },
    );
    if (result.status !== 0) {
      const output = [result.stderr, result.stdout]
        .filter(Boolean)
        .join("\n")
        .trim();
      addError(
        "theme",
        `scripts/sync-theme.mjs --check failed (exit ${result.status}):\n${output || "(no output)"}`,
      );
    }
  } else if (fs.existsSync(globalsCssPath)) {
    // Fallback direct parity check if scripts/sync-theme.mjs is absent
    const rawCss = fs
      .readFileSync(globalsCssPath, "utf8")
      .replace(/\/\*[\s\S]*?\*\//g, "");

    if (rawCss.includes("ui-sans-system")) {
      addError(
        "theme",
        'registry/kumi/styles/globals.css contains invalid font family "ui-sans-system" (should be "ui-sans-serif").',
      );
    }

    const extractCssVars = (blockRe) => {
      const match = rawCss.match(blockRe);
      if (!match) return {};
      const vars = {};
      for (const dm of match[1].matchAll(/(--[a-zA-Z0-9-]+)\s*:\s*([^;]+);/g)) {
        vars[dm[1]] = dm[2].replace(/\s+/g, " ").trim();
      }
      return vars;
    };

    const sections = [
      ["light", extractCssVars(/:root\s*\{([^}]*)\}/), themeItem.cssVars?.light ?? {}],
      ["dark", extractCssVars(/\.dark\s*\{([^}]*)\}/), themeItem.cssVars?.dark ?? {}],
      [
        "theme",
        extractCssVars(/@theme\s+inline\s*\{([^}]*)\}/),
        themeItem.cssVars?.theme ?? {},
      ],
    ];

    for (const [sectionName, cssMap, regMap] of sections) {
      const allKeys = new Set([...Object.keys(cssMap), ...Object.keys(regMap)]);
      for (const key of allKeys) {
        const cssVal = cssMap[key];
        const regVal =
          typeof regMap[key] === "string"
            ? regMap[key].replace(/\s+/g, " ").trim()
            : regMap[key];
        if (cssVal !== regVal) {
          addError(
            "theme",
            `Theme token mismatch in [${sectionName}] "${key}": globals.css="${cssVal}" vs registry.json="${regVal}"`,
          );
        }
      }
    }
  }
}

/* -------------------------------------------------------------------------- */
/* 9. Agent skill catalog parity check                                        */
/* -------------------------------------------------------------------------- */

if (fs.existsSync(generateCatalogDocsScriptPath)) {
  const result = spawnSync(
    process.execPath,
    [generateCatalogDocsScriptPath, "--check"],
    {
      cwd: root,
      encoding: "utf8",
    },
  );
  if (result.status !== 0) {
    const output = [result.stderr, result.stdout]
      .filter(Boolean)
      .join("\n")
      .trim();
    addError(
      "catalog-docs",
      `scripts/generate-catalog-docs.mjs --check failed (exit ${result.status}):\n${output || "(no output)"}`,
    );
  }
}

/* -------------------------------------------------------------------------- */
/* Report results                                                             */
/* -------------------------------------------------------------------------- */

if (warnings.length > 0) {
  console.warn(`Registry verification warnings (${warnings.length}):`);
  for (const w of warnings) {
    console.warn(`  [warn:${w.category}] ${w.message}`);
  }
  console.warn("");
}

if (errors.length > 0) {
  console.error(
    `Registry verification failed with ${errors.length} violation(s):`,
  );
  for (const err of errors) {
    console.error(`  [${err.category}] ${err.message}`);
  }
  process.exit(1);
}

console.log(
  `Registry verification passed: ${uiAndBlockItems.length} UI/block items (${uiFiles.length} files), theme, catalog & skill docs verified with 0 violations.`,
);

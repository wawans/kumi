import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const globalsCssPath = path.join(root, "registry/kumi/styles/globals.css");
const registryPath = path.join(root, "registry.json");
const checkMode = process.argv.includes("--check");

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

function normalizeWhitespace(value) {
  return value.replace(/\s+/g, " ").trim();
}

function normalizeSelector(selector) {
  return selector
    .replace(/\s*,\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Finds the matching closing brace index for the `{` at `openIndex`.
 */
function findMatchingBrace(css, openIndex) {
  let depth = 0;
  let inSingle = false;
  let inDouble = false;
  for (let i = openIndex; i < css.length; i += 1) {
    const ch = css[i];
    const prev = i > 0 ? css[i - 1] : "";
    if (!inDouble && ch === "'" && prev !== "\\") {
      inSingle = !inSingle;
    } else if (!inSingle && ch === '"' && prev !== "\\") {
      inDouble = !inDouble;
    } else if (!inSingle && !inDouble) {
      if (ch === "{") depth += 1;
      else if (ch === "}") {
        depth -= 1;
        if (depth === 0) return i;
      }
    }
  }
  throw new Error(`Unclosed CSS block starting at offset ${openIndex}`);
}

/**
 * Parses top-level CSS blocks `{ header, body }` within a CSS string.
 */
function parseBlocks(css) {
  const blocks = [];
  let i = 0;
  while (i < css.length) {
    // Skip leading whitespace
    while (i < css.length && /\s/.test(css[i])) i += 1;
    if (i >= css.length) break;

    const start = i;
    let inSingle = false;
    let inDouble = false;
    let foundBrace = -1;
    let foundSemi = -1;

    for (let j = i; j < css.length; j += 1) {
      const ch = css[j];
      const prev = j > 0 ? css[j - 1] : "";
      if (!inDouble && ch === "'" && prev !== "\\") {
        inSingle = !inSingle;
      } else if (!inSingle && ch === '"' && prev !== "\\") {
        inDouble = !inDouble;
      } else if (!inSingle && !inDouble) {
        if (ch === "{") {
          foundBrace = j;
          break;
        }
        if (ch === ";") {
          foundSemi = j;
          break;
        }
      }
    }

    if (foundSemi !== -1) {
      // Statement like `@import "tailwindcss";`
      i = foundSemi + 1;
      continue;
    }

    if (foundBrace === -1) break;

    const closeBrace = findMatchingBrace(css, foundBrace);
    const header = normalizeSelector(css.slice(start, foundBrace));
    const body = css.slice(foundBrace + 1, closeBrace);
    blocks.push({ header, body });
    i = closeBrace + 1;
  }
  return blocks;
}

/**
 * Parses CSS custom property declarations (including multi-line values)
 * from a flat block body.
 */
function parseCssVars(blockBody) {
  const vars = {};
  const declRe = /(--[\w-]+)\s*:\s*([^;]+);/g;
  let match;
  while ((match = declRe.exec(blockBody)) !== null) {
    const name = match[1].trim();
    const value = normalizeWhitespace(match[2]);
    vars[name] = value;
  }
  return vars;
}

/**
 * Parses a CSS rule body containing declarations and optional nested rules
 * (e.g. `@utility scrollbar-hide { scrollbar-width: none; &::-webkit-scrollbar { ... } }`).
 */
function parseRuleBody(body) {
  const result = {};
  let i = 0;

  while (i < body.length) {
    while (i < body.length && /\s/.test(body[i])) i += 1;
    if (i >= body.length) break;

    const start = i;
    let inSingle = false;
    let inDouble = false;
    let foundBrace = -1;
    let foundSemi = -1;

    for (let j = i; j < body.length; j += 1) {
      const ch = body[j];
      const prev = j > 0 ? body[j - 1] : "";
      if (!inDouble && ch === "'" && prev !== "\\") {
        inSingle = !inSingle;
      } else if (!inSingle && ch === '"' && prev !== "\\") {
        inDouble = !inDouble;
      } else if (!inSingle && !inDouble) {
        if (ch === "{") {
          foundBrace = j;
          break;
        }
        if (ch === ";") {
          foundSemi = j;
          break;
        }
      }
    }

    if (foundSemi !== -1 && (foundBrace === -1 || foundSemi < foundBrace)) {
      const decl = body.slice(start, foundSemi).trim();
      const colonIdx = decl.indexOf(":");
      if (colonIdx !== -1) {
        const prop = decl.slice(0, colonIdx).trim();
        const val = normalizeWhitespace(decl.slice(colonIdx + 1));
        result[prop] = val;
      }
      i = foundSemi + 1;
    } else if (foundBrace !== -1) {
      const closeBrace = findMatchingBrace(body, foundBrace);
      const nestedSelector = normalizeSelector(body.slice(start, foundBrace));
      const nestedBody = body.slice(foundBrace + 1, closeBrace);
      result[nestedSelector] = parseRuleBody(nestedBody);
      i = closeBrace + 1;
    } else {
      break;
    }
  }

  return result;
}

function extractThemeFromGlobals(cssText) {
  const clean = stripComments(cssText);
  const topBlocks = parseBlocks(clean);

  const rootBlock = topBlocks.find((b) => b.header === ":root");
  const darkBlock = topBlocks.find((b) => b.header === ".dark");
  const themeInlineBlock = topBlocks.find((b) => b.header === "@theme inline");
  const baseLayerBlock = topBlocks.find((b) => b.header === "@layer base");
  const scrollbarHideBlock = topBlocks.find(
    (b) => b.header === "@utility scrollbar-hide",
  );

  if (!rootBlock || !darkBlock || !themeInlineBlock) {
    throw new Error(
      "Missing required :root, .dark, or @theme inline block in globals.css",
    );
  }

  const cssVars = {
    theme: parseCssVars(themeInlineBlock.body),
    light: parseCssVars(rootBlock.body),
    dark: parseCssVars(darkBlock.body),
  };

  const css = {};

  if (baseLayerBlock) {
    const baseRules = parseBlocks(baseLayerBlock.body);
    const isolationRule = baseRules.find((rule) =>
      /\bisolation\s*:\s*isolate\b/.test(rule.body),
    );
    if (isolationRule) {
      css[isolationRule.header] = parseRuleBody(isolationRule.body);
    }
  }

  if (scrollbarHideBlock) {
    css[".scrollbar-hide"] = parseRuleBody(scrollbarHideBlock.body);
  }

  if (!css["#root, #__next, .root"]) {
    throw new Error(
      'Expected portal isolation rule "#root, #__next, .root { isolation: isolate; }" in @layer base of globals.css',
    );
  }
  if (!css[".scrollbar-hide"]) {
    throw new Error(
      'Expected "@utility scrollbar-hide" block in globals.css',
    );
  }

  return { cssVars, css };
}

function diffObjects(prefix, actual, expected, diffs) {
  const actualObj = actual ?? {};
  const expectedObj = expected ?? {};
  const allKeys = new Set([
    ...Object.keys(actualObj),
    ...Object.keys(expectedObj),
  ]);

  for (const key of allKeys) {
    const pathKey = prefix ? `${prefix}.${key}` : key;
    const hasActual = Object.prototype.hasOwnProperty.call(actualObj, key);
    const hasExpected = Object.prototype.hasOwnProperty.call(expectedObj, key);

    if (!hasActual) {
      diffs.push(`+ ${pathKey}: ${JSON.stringify(expectedObj[key])}`);
    } else if (!hasExpected) {
      diffs.push(`- ${pathKey}: ${JSON.stringify(actualObj[key])}`);
    } else {
      const aVal = actualObj[key];
      const eVal = expectedObj[key];
      if (
        typeof aVal === "object" &&
        aVal !== null &&
        typeof eVal === "object" &&
        eVal !== null
      ) {
        diffObjects(pathKey, aVal, eVal, diffs);
      } else if (aVal !== eVal) {
        diffs.push(
          `~ ${pathKey}:\n    registry.json: ${JSON.stringify(aVal)}\n    globals.css:   ${JSON.stringify(eVal)}`,
        );
      }
    }
  }
}

const globalsCss = fs.readFileSync(globalsCssPath, "utf8");
const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"));
const themeItem = registry.items.find((item) => item.name === "theme");

if (!themeItem) {
  console.error('Error: Could not find "theme" item in registry.json.');
  process.exit(1);
}

const extracted = extractThemeFromGlobals(globalsCss);

const currentPayload = {
  cssVars: themeItem.cssVars,
  css: themeItem.css,
};

const inSync =
  JSON.stringify(currentPayload) === JSON.stringify(extracted);

if (checkMode) {
  if (inSync) {
    console.log(
      "Theme is in sync: registry.json matches registry/kumi/styles/globals.css.",
    );
    process.exit(0);
  }

  const diffs = [];
  diffObjects("cssVars", themeItem.cssVars, extracted.cssVars, diffs);
  diffObjects("css", themeItem.css, extracted.css, diffs);

  console.error(
    "Theme drift detected between registry/kumi/styles/globals.css and registry.json:",
  );
  if (diffs.length > 0) {
    for (const line of diffs) {
      console.error(`  ${line}`);
    }
  } else {
    console.error("  Key ordering differs between registry.json and globals.css.");
  }
  console.error("\nRun `node scripts/sync-theme.mjs` to update registry.json.");
  process.exit(1);
}

themeItem.cssVars = extracted.cssVars;
themeItem.css = extracted.css;

fs.writeFileSync(registryPath, `${JSON.stringify(registry, null, 2)}\n`);

console.log(
  `Synced theme item in registry.json (${Object.keys(extracted.cssVars.theme).length} @theme tokens, ${Object.keys(extracted.cssVars.light).length} :root tokens, ${Object.keys(extracted.cssVars.dark).length} .dark tokens, ${Object.keys(extracted.css).length} css rules).`,
);

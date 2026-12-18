#!/usr/bin/env node

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

/**
 * Extract the Markdown body for a specific SemVer section (`## [x.y.z]`) from CHANGELOG.md.
 */
export function extractChangelogSection(content, rawVersion) {
  const version = String(rawVersion || "").replace(/^v/, "");
  if (!version) {
    throw new Error("A version or tag argument is required.");
  }

  const lines = String(content || "").split(/\r?\n/);
  const escapedVersion = version.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const headingPattern = new RegExp(`^## \\[${escapedVersion}\\](?:\\s|$)`);

  const startIndex = lines.findIndex((line) => headingPattern.test(line));
  if (startIndex === -1) {
    throw new Error(`No changelog section found for version "${version}" in CHANGELOG.md.`);
  }

  const bodyLines = [];
  for (let i = startIndex + 1; i < lines.length; i += 1) {
    const line = lines[i];
    if (/^## \[/.test(line) || /^\[[^\]]+\]:\s+https?:\/\//.test(line)) {
      break;
    }
    bodyLines.push(line);
  }

  const extracted = bodyLines.join("\n").trim();
  if (!extracted) {
    throw new Error(`Changelog section for version "${version}" is empty.`);
  }

  return extracted;
}

function main() {
  const args = process.argv.slice(2);
  const checkOnly = args.includes("--check");
  const positional = args.filter((arg) => !arg.startsWith("--"));
  const rawVersion = positional[0];

  if (!rawVersion) {
    console.error(
      "Usage: node scripts/extract-changelog.mjs <version-or-tag> [--check]"
    );
    process.exit(1);
  }

  const changelogPath = resolve(process.cwd(), "CHANGELOG.md");

  let content;
  try {
    content = readFileSync(changelogPath, "utf8");
  } catch (error) {
    console.error(`Failed to read ${changelogPath}: ${error.message}`);
    process.exit(1);
  }

  try {
    const extracted = extractChangelogSection(content, rawVersion);
    if (!checkOnly) {
      process.stdout.write(`${extracted}\n`);
    }
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

const isMain =
  process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (isMain) {
  main();
}

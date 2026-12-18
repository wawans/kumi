#!/usr/bin/env node

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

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

const version = rawVersion.replace(/^v/, "");
const changelogPath = resolve(process.cwd(), "CHANGELOG.md");

let content;
try {
  content = readFileSync(changelogPath, "utf8");
} catch (error) {
  console.error(`Failed to read ${changelogPath}: ${error.message}`);
  process.exit(1);
}

const lines = content.split(/\r?\n/);
const escapedVersion = version.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const headingPattern = new RegExp(`^## \\[${escapedVersion}\\](?:\\s|$)`);

const startIndex = lines.findIndex((line) => headingPattern.test(line));
if (startIndex === -1) {
  console.error(`No changelog section found for version "${version}" in CHANGELOG.md.`);
  process.exit(1);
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
  console.error(`Changelog section for version "${version}" is empty.`);
  process.exit(1);
}

if (!checkOnly) {
  process.stdout.write(`${extracted}\n`);
}

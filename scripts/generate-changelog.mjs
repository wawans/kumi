#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const SEMVER_TAG_RE = /^v[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z.-]+)?$/;
const SEMVER_RE = /^[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z.-]+)?$/;
const CONVENTIONAL_RE =
  /^(?<type>[a-z]+)(?:\((?<scope>[^)]+)\))?(?<breaking>!)?:\s*(?<description>.+)$/;
const TRAILER_RE = /^[A-Za-z][A-Za-z0-9-]*:\s+/;

const TYPE_LABELS = {
  "registry:ui": "UI",
  "registry:block": "block",
  "registry:style": "foundation",
  "registry:lib": "foundation",
};

/**
 * Normalize a package.json repository URL into an HTTPS GitHub URL without trailing `.git` or `/`.
 */
export function normalizeRepoUrl(repository) {
  const raw =
    typeof repository === "string"
      ? repository
      : repository && typeof repository.url === "string"
        ? repository.url
        : "";
  if (!raw) return "";

  let url = raw.trim().replace(/^git\+/, "");
  const sshMatch = url.match(/^git@([^:]+):(.+)$/);
  if (sshMatch) {
    url = `https://${sshMatch[1]}/${sshMatch[2]}`;
  }
  return url.replace(/\.git$/, "").replace(/\/+$/, "");
}

/**
 * Parse a single git commit into Conventional Commit + Breaking Change metadata.
 */
export function parseConventionalCommit({ hash = "", shortHash = "", subject = "", body = "" }) {
  const trimmedSubject = subject.trim();
  if (/^Merge (pull request|branch|remote-tracking branch)\b/i.test(trimmedSubject)) {
    return null;
  }

  const breakingNotes = [];
  const bodyLines = (body || "").split(/\r?\n/);
  for (let i = 0; i < bodyLines.length; i += 1) {
    const match = bodyLines[i].match(/^BREAKING[ -]CHANGE:\s*(.*)$/);
    if (!match) continue;

    const noteParts = [match[1].trim()];
    let j = i + 1;
    while (j < bodyLines.length) {
      const nextLine = bodyLines[j];
      if (!nextLine.trim()) break;
      if (TRAILER_RE.test(nextLine) || /^BREAKING[ -]CHANGE:/.test(nextLine)) break;
      noteParts.push(nextLine.trim());
      j += 1;
    }
    i = j - 1;

    const note = noteParts.filter(Boolean).join(" ").trim();
    if (note) breakingNotes.push(note);
  }

  const match = trimmedSubject.match(CONVENTIONAL_RE);
  if (!match || !match.groups) {
    return {
      hash,
      shortHash: shortHash || hash.slice(0, 7),
      subject: trimmedSubject,
      type: "other",
      scope: "",
      description: trimmedSubject,
      breakingHeader: false,
      breaking: breakingNotes.length > 0,
      breakingNotes,
    };
  }

  const breakingHeader = Boolean(match.groups.breaking);
  return {
    hash,
    shortHash: shortHash || hash.slice(0, 7),
    subject: trimmedSubject,
    type: match.groups.type.toLowerCase(),
    scope: (match.groups.scope || "").trim(),
    description: match.groups.description.trim(),
    breakingHeader,
    breaking: breakingHeader || breakingNotes.length > 0,
    breakingNotes,
  };
}

/**
 * Extract normalized file paths/targets for a registry item.
 */
function getItemFileKeys(item) {
  const files = Array.isArray(item?.files) ? item.files : [];
  return files
    .map((file) => (typeof file === "string" ? file : file?.target || file?.path || ""))
    .filter(Boolean)
    .sort();
}

function getItemSourcePaths(item) {
  const files = Array.isArray(item?.files) ? item.files : [];
  return files
    .map((file) => (typeof file === "string" ? file : file?.path || ""))
    .filter(Boolean);
}

/**
 * Diff two registry.json objects (plus git-changed file paths) to detect added,
 * removed, breaking, and updated @kumi/* registry items.
 */
export function diffRegistries(oldRegistry, newRegistry, changedFiles = []) {
  const oldItems = Array.isArray(oldRegistry?.items) ? oldRegistry.items : [];
  const newItems = Array.isArray(newRegistry?.items) ? newRegistry.items : [];

  const oldMap = new Map(oldItems.map((item) => [item.name, item]));
  const newMap = new Map(newItems.map((item) => [item.name, item]));
  const changedFileSet = new Set(changedFiles.map((file) => file.replace(/\\/g, "/")));

  const added = [];
  const removed = [];
  const breakingChanges = [];
  const updated = [];

  for (const newItem of newItems) {
    if (!oldMap.has(newItem.name)) {
      added.push({
        name: newItem.name,
        title: newItem.title || newItem.name,
        type: newItem.type || "registry:ui",
        description: (newItem.description || "").trim(),
      });
    }
  }

  for (const oldItem of oldItems) {
    const newItem = newMap.get(oldItem.name);
    if (!newItem) {
      removed.push({
        name: oldItem.name,
        title: oldItem.title || oldItem.name,
        type: oldItem.type || "registry:ui",
      });
      breakingChanges.push(`Removed \`@kumi/${oldItem.name}\` from the registry.`);
      continue;
    }

    // Breaking check 1: registry item type changed (e.g. registry:ui -> registry:block)
    if (oldItem.type !== newItem.type) {
      breakingChanges.push(
        `Changed \`@kumi/${oldItem.name}\` registry type from \`${oldItem.type}\` to \`${newItem.type}\`.`
      );
    }

    // Breaking check 2: file target/path removed from existing item
    const oldFiles = getItemFileKeys(oldItem);
    const newFileSet = new Set(getItemFileKeys(newItem));
    const removedFiles = oldFiles.filter((fileKey) => !newFileSet.has(fileKey));
    if (removedFiles.length > 0) {
      breakingChanges.push(
        `Removed file target(s) from \`@kumi/${oldItem.name}\`: ${removedFiles.map((f) => `\`${f}\``).join(", ")}.`
      );
    }

    // Check dependency & source updates on existing items
    const oldDeps = new Set(Array.isArray(oldItem.dependencies) ? oldItem.dependencies : []);
    const newDeps = new Set(Array.isArray(newItem.dependencies) ? newItem.dependencies : []);
    const addedDeps = [...newDeps].filter((dep) => !oldDeps.has(dep)).sort();
    const removedDeps = [...oldDeps].filter((dep) => !newDeps.has(dep)).sort();

    const oldRegDeps = new Set(
      Array.isArray(oldItem.registryDependencies) ? oldItem.registryDependencies : []
    );
    const newRegDeps = new Set(
      Array.isArray(newItem.registryDependencies) ? newItem.registryDependencies : []
    );
    const addedRegistryDeps = [...newRegDeps].filter((dep) => !oldRegDeps.has(dep)).sort();
    const removedRegistryDeps = [...oldRegDeps].filter((dep) => !newRegDeps.has(dep)).sort();

    const sourcePaths = getItemSourcePaths(newItem);
    const sourceChanged = sourcePaths.some((p) => changedFileSet.has(p));

    if (
      sourceChanged ||
      addedDeps.length > 0 ||
      removedDeps.length > 0 ||
      addedRegistryDeps.length > 0 ||
      removedRegistryDeps.length > 0
    ) {
      updated.push({
        name: newItem.name,
        type: newItem.type || "registry:ui",
        addedDeps,
        removedDeps,
        addedRegistryDeps,
        removedRegistryDeps,
      });
    }
  }

  return {
    oldCount: oldItems.length,
    newCount: newItems.length,
    added,
    removed,
    breakingChanges,
    updated,
  };
}

function formatCommitRef(commit, repoUrl) {
  if (!commit.shortHash) return "";
  if (repoUrl && commit.hash) {
    return ` ([\`${commit.shortHash}\`](${repoUrl}/commit/${commit.hash}))`;
  }
  return ` (\`${commit.shortHash}\`)`;
}

function formatCommitLine(commit, repoUrl, overrideText = "") {
  const text = overrideText || commit.description || commit.subject;
  const prefix = commit.scope ? `**${commit.scope}:** ` : "";
  return `- ${prefix}${text}${formatCommitRef(commit, repoUrl)}`;
}

/**
 * Render a Keep a Changelog Markdown section for a version.
 */
export function renderReleaseSection({
  version,
  date,
  repoUrl = "",
  commits = [],
  registryDiff = null,
  includeAll = false,
}) {
  const breakingLines = [];
  const addedLines = [];
  const changedLines = [];
  const fixedLines = [];
  const maintenanceLines = [];

  // 1. Registry-level changes first (most valuable for registry consumers)
  if (registryDiff) {
    for (const msg of registryDiff.breakingChanges) {
      breakingLines.push(`- ${msg}`);
    }

    if (registryDiff.added.length > 0) {
      const noun = registryDiff.added.length === 1 ? "Registry Item" : "Registry Items";
      const countNote =
        registryDiff.oldCount > 0
          ? ` (catalog expanded from ${registryDiff.oldCount} → ${registryDiff.newCount} items)`
          : ` (${registryDiff.newCount} items)`;
      const itemBullets = registryDiff.added.map((item) => {
        const label = TYPE_LABELS[item.type] || item.type;
        const summary = item.description ? ` — ${item.description}` : "";
        return `  - \`@kumi/${item.name}\` (${label})${summary}`;
      });
      addedLines.push(`- **${registryDiff.added.length} New ${noun}${countNote}:**\n${itemBullets.join("\n")}`);
    }

    if (registryDiff.updated.length > 0) {
      const names = registryDiff.updated.map((item) => `\`@kumi/${item.name}\``).join(", ");
      const depDetails = registryDiff.updated
        .filter((item) => item.addedDeps.length > 0)
        .map(
          (item) =>
            `  - \`@kumi/${item.name}\` added dependencies: ${item.addedDeps.map((d) => `\`${d}\``).join(", ")}`
        );
      if (depDetails.length > 0) {
        changedLines.push(`- **Updated Registry Items:** ${names}\n${depDetails.join("\n")}`);
      } else {
        changedLines.push(`- **Updated Registry Items:** ${names}`);
      }
    }
  }

  // 2. Commit-level changes
  for (const commit of commits) {
    if (!commit) continue;

    if (commit.breakingNotes.length > 0) {
      for (const note of commit.breakingNotes) {
        breakingLines.push(formatCommitLine(commit, repoUrl, note));
      }
    } else if (commit.breakingHeader) {
      breakingLines.push(formatCommitLine(commit, repoUrl));
      continue;
    }

    switch (commit.type) {
      case "feat":
        addedLines.push(formatCommitLine(commit, repoUrl));
        break;
      case "fix":
      case "revert":
        fixedLines.push(formatCommitLine(commit, repoUrl));
        break;
      case "refactor":
      case "perf":
      case "style":
      case "deps":
        changedLines.push(formatCommitLine(commit, repoUrl));
        break;
      default:
        maintenanceLines.push(formatCommitLine(commit, repoUrl));
        break;
    }
  }

  const sections = [];
  if (breakingLines.length > 0) {
    sections.push(`### Breaking Changes\n${breakingLines.join("\n")}`);
  }
  if (addedLines.length > 0) {
    sections.push(`### Added\n${addedLines.join("\n")}`);
  }
  if (changedLines.length > 0) {
    sections.push(`### Changed\n${changedLines.join("\n")}`);
  }
  if (fixedLines.length > 0) {
    sections.push(`### Fixed\n${fixedLines.join("\n")}`);
  }
  if (
    maintenanceLines.length > 0 &&
    (includeAll || sections.length === 0)
  ) {
    sections.push(`### Maintenance\n${maintenanceLines.join("\n")}`);
  }

  if (sections.length === 0) {
    sections.push("### Changed\n- No user-facing changes recorded.");
  }

  return `## [${version}] - ${date}\n\n${sections.join("\n\n")}`;
}

/**
 * Insert or replace a version section in CHANGELOG.md and maintain compare reference links.
 */
export function upsertChangelogContent(
  existingContent,
  { version, sectionMarkdown, fromRef = "", repoUrl = "", force = false }
) {
  const normalized = (existingContent || "").replace(/\r\n/g, "\n");
  const escapedVersion = version.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const targetHeadingRe = new RegExp(`^## \\[${escapedVersion}\\](?:\\s|$)`);
  const lines = normalized.split("\n");

  const existingIdx = lines.findIndex((line) => targetHeadingRe.test(line));
  if (existingIdx !== -1 && !force) {
    throw new Error(
      `Section "## [${version}]" already exists in CHANGELOG.md. Pass --force to replace it or --stdout to preview.`
    );
  }

  // Separate trailing link reference definitions
  let linkBlockStart = lines.length;
  for (let i = lines.length - 1; i >= 0; i -= 1) {
    const line = lines[i];
    if (!line.trim()) continue;
    if (/^\[[^\]]+\]:\s+https?:\/\//.test(line)) {
      linkBlockStart = i;
    } else {
      break;
    }
  }

  let bodyLines = lines.slice(0, linkBlockStart);
  while (bodyLines.length > 0 && !bodyLines[bodyLines.length - 1].trim()) {
    bodyLines.pop();
  }

  const linkEntries = new Map();
  const linkOrder = [];
  for (let i = linkBlockStart; i < lines.length; i += 1) {
    const match = lines[i].match(/^\[([^\]]+)\]:\s+(https?:\/\/\S+)\s*$/);
    if (match) {
      const key = match[1].toLowerCase();
      if (!linkEntries.has(key)) linkOrder.push(key);
      linkEntries.set(key, { label: match[1], url: match[2] });
    }
  }

  const sectionLines = sectionMarkdown.trim().split("\n");

  if (existingIdx !== -1) {
    // Replace existing section
    let endIdx = bodyLines.length;
    for (let i = existingIdx + 1; i < bodyLines.length; i += 1) {
      if (/^## \[/.test(bodyLines[i])) {
        endIdx = i;
        break;
      }
    }
    const before = bodyLines.slice(0, existingIdx);
    const after = bodyLines.slice(endIdx);
    while (before.length > 0 && !before[before.length - 1].trim()) before.pop();
    while (after.length > 0 && !after[0].trim()) after.shift();

    bodyLines = [
      ...before,
      ...(before.length > 0 ? [""] : []),
      ...sectionLines,
      ...(after.length > 0 ? ["", ...after] : []),
    ];
  } else {
    // Insert right after `## [Unreleased]` (or before the first `## [` heading)
    const unreleasedIdx = bodyLines.findIndex((line) => /^## \[Unreleased\]/i.test(line));
    if (unreleasedIdx !== -1) {
      let insertAt = bodyLines.length;
      for (let i = unreleasedIdx + 1; i < bodyLines.length; i += 1) {
        if (/^## \[/.test(bodyLines[i])) {
          insertAt = i;
          break;
        }
      }
      const before = bodyLines.slice(0, insertAt);
      const after = bodyLines.slice(insertAt);
      while (before.length > 0 && !before[before.length - 1].trim()) before.pop();
      while (after.length > 0 && !after[0].trim()) after.shift();

      bodyLines = [
        ...before,
        "",
        ...sectionLines,
        ...(after.length > 0 ? ["", ...after] : []),
      ];
    } else {
      const firstHeadingIdx = bodyLines.findIndex((line) => /^## \[/.test(line));
      if (firstHeadingIdx !== -1) {
        const before = bodyLines.slice(0, firstHeadingIdx);
        const after = bodyLines.slice(firstHeadingIdx);
        while (before.length > 0 && !before[before.length - 1].trim()) before.pop();
        bodyLines = [...before, ...(before.length > 0 ? [""] : []), ...sectionLines, "", ...after];
      } else {
        bodyLines = [
          "# Changelog",
          "",
          "All notable changes to **Kumi** are documented in this file.",
          "",
          "## [Unreleased]",
          "",
          ...sectionLines,
        ];
      }
    }
  }

  // Update compare reference links if repoUrl is known
  if (repoUrl) {
    const tag = `v${version}`;
    const versionKey = version.toLowerCase();
    const versionUrl = fromRef
      ? `${repoUrl}/compare/${fromRef}...${tag}`
      : `${repoUrl}/releases/tag/${tag}`;

    // Only advance `[unreleased]` to compare against `v<version>` if we're adding a new top version
    // or replacing the top-most version right beneath `## [Unreleased]`.
    const firstReleasedHeading = bodyLines.find(
      (line) => /^## \[/.test(line) && !/^## \[Unreleased\]/i.test(line)
    );
    const isTopVersion = firstReleasedHeading ? targetHeadingRe.test(firstReleasedHeading) : true;

    if (isTopVersion) {
      linkEntries.set("unreleased", {
        label: "unreleased",
        url: `${repoUrl}/compare/${tag}...HEAD`,
      });
    }

    linkEntries.set(versionKey, { label: version, url: versionUrl });

    // Rebuild reference block ordered: [unreleased], then version headings in document order, then any extras
    const orderedKeys = [];
    if (linkEntries.has("unreleased")) orderedKeys.push("unreleased");
    for (const line of bodyLines) {
      const match = line.match(/^## \[([^\]]+)\]/);
      if (!match) continue;
      const key = match[1].toLowerCase();
      if (key !== "unreleased" && linkEntries.has(key) && !orderedKeys.includes(key)) {
        orderedKeys.push(key);
      }
    }
    for (const key of linkOrder) {
      if (linkEntries.has(key) && !orderedKeys.includes(key)) {
        orderedKeys.push(key);
      }
    }

    const linkLines = orderedKeys.map((key) => {
      const entry = linkEntries.get(key);
      return `[${entry.label}]: ${entry.url}`;
    });

    return `${bodyLines.join("\n")}\n\n${linkLines.join("\n")}\n`;
  }

  if (linkOrder.length > 0) {
    const linkLines = linkOrder.map((key) => {
      const entry = linkEntries.get(key);
      return `[${entry.label}]: ${entry.url}`;
    });
    return `${bodyLines.join("\n")}\n\n${linkLines.join("\n")}\n`;
  }

  return `${bodyLines.join("\n")}\n`;
}

// ---------------------------------------------------------------------------
// Git & CLI execution
// ---------------------------------------------------------------------------

function runGit(args, { allowFailure = false } = {}) {
  try {
    return execFileSync("git", args, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    }).trimEnd();
  } catch (error) {
    if (allowFailure) return null;
    throw new Error(`git ${args.join(" ")} failed: ${error.stderr || error.message}`);
  }
}

function resolveDefaultFromRef(targetVersion) {
  const raw = runGit(["-c", "versionsort.suffix=-", "tag", "--sort=-v:refname"], {
    allowFailure: true,
  });
  if (!raw) return "";

  const targetTag = `v${targetVersion}`;
  const tags = raw
    .split(/\r?\n/)
    .map((t) => t.trim())
    .filter((t) => SEMVER_TAG_RE.test(t));

  if (tags.length === 0) return "";
  const exactIdx = tags.indexOf(targetTag);
  if (exactIdx !== -1) {
    return tags[exactIdx + 1] || "";
  }
  return tags[0];
}

function readGitCommits(fromRef, toRef) {
  const range = fromRef ? `${fromRef}..${toRef}` : toRef;
  const format = "%H%x1f%h%x1f%s%x1f%b%x1e";
  const raw = runGit(["log", range, `--format=${format}`], { allowFailure: true });
  if (!raw) return [];

  return raw
    .split("\x1e")
    .map((record) => record.trim())
    .filter(Boolean)
    .map((record) => {
      const [hash = "", shortHash = "", subject = "", body = ""] = record.split("\x1f");
      return parseConventionalCommit({ hash, shortHash, subject, body });
    })
    .filter(Boolean);
}

function readRegistryAtRef(ref, useWorkspace = false) {
  if (useWorkspace) {
    const filePath = resolve(process.cwd(), "registry.json");
    if (!existsSync(filePath)) return null;
    return JSON.parse(readFileSync(filePath, "utf8"));
  }
  if (!ref) return null;
  const raw = runGit(["show", `${ref}:registry.json`], { allowFailure: true });
  if (!raw) return null;
  return JSON.parse(raw);
}

function readChangedFiles(fromRef, toRef) {
  if (!fromRef) return [];
  const args =
    toRef === "HEAD"
      ? ["diff", "--name-only", fromRef]
      : ["diff", "--name-only", fromRef, toRef];
  const raw = runGit(args, { allowFailure: true });
  if (!raw) return [];
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseCliArgs(argv) {
  const options = {
    version: "",
    fromRef: "",
    toRef: "HEAD",
    date: "",
    unreleased: false,
    stdout: false,
    force: false,
    includeAll: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      options.help = true;
    } else if (arg === "--stdout" || arg === "--dry-run") {
      options.stdout = true;
    } else if (arg === "--force" || arg === "-f") {
      options.force = true;
    } else if (arg === "--unreleased") {
      options.unreleased = true;
    } else if (arg === "--all") {
      options.includeAll = true;
    } else if (arg === "--from" && argv[i + 1]) {
      options.fromRef = argv[++i];
    } else if (arg === "--to" && argv[i + 1]) {
      options.toRef = argv[++i];
    } else if (arg === "--date" && argv[i + 1]) {
      options.date = argv[++i];
    } else if (!arg.startsWith("-") && !options.version) {
      options.version = arg;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  return options;
}

function printUsage() {
  console.log(`Usage: pnpm changelog:generate [version] [options]

Generates a Keep a Changelog section by diffing Conventional Commits and
registry.json (automatically flagging removed items, target changes, and
BREAKING CHANGE commits under "### Breaking Changes").

Options:
  --from <ref>    Base git tag/ref to diff from (default: previous SemVer tag)
  --to <ref>      Target git ref (default: HEAD)
  --date <value>  Release date label (default: today's UTC YYYY-MM-DD)
  --unreleased    Use "Unreleased" instead of today's date
  --stdout        Print generated Markdown to stdout without editing CHANGELOG.md
  --dry-run       Alias for --stdout
  --force         Replace an existing ## [<version>] section in CHANGELOG.md
  --all           Also include Maintenance commits (chore/docs/ci/test/build)
  -h, --help      Show this help message`);
}

function main() {
  const options = parseCliArgs(process.argv.slice(2));
  if (options.help) {
    printUsage();
    return;
  }

  const pkgPath = resolve(process.cwd(), "package.json");
  const pkg = existsSync(pkgPath) ? JSON.parse(readFileSync(pkgPath, "utf8")) : {};
  const rawVersion = (options.version || pkg.version || "").replace(/^v/, "");

  if (!SEMVER_RE.test(rawVersion)) {
    throw new Error(
      `Invalid SemVer version "${rawVersion}". Provide a version like 0.5.0 or v0.5.0.`
    );
  }

  const fromRef = options.fromRef || resolveDefaultFromRef(rawVersion);
  const toRef = options.toRef || "HEAD";
  const date = options.unreleased
    ? "Unreleased"
    : options.date || new Date().toISOString().slice(0, 10);
  const repoUrl = normalizeRepoUrl(pkg.repository);

  const commits = readGitCommits(fromRef, toRef);
  const oldRegistry = readRegistryAtRef(fromRef, false);
  const newRegistry = readRegistryAtRef(toRef, toRef === "HEAD");
  const changedFiles = readChangedFiles(fromRef, toRef);
  const registryDiff =
    newRegistry ? diffRegistries(oldRegistry, newRegistry, changedFiles) : null;

  const sectionMarkdown = renderReleaseSection({
    version: rawVersion,
    date,
    repoUrl,
    commits,
    registryDiff,
    includeAll: options.includeAll,
  });

  if (options.stdout) {
    process.stdout.write(`${sectionMarkdown}\n`);
    return;
  }

  const changelogPath = resolve(process.cwd(), "CHANGELOG.md");
  const existing = existsSync(changelogPath) ? readFileSync(changelogPath, "utf8") : "";
  const updated = upsertChangelogContent(existing, {
    version: rawVersion,
    sectionMarkdown,
    fromRef,
    repoUrl,
    force: options.force,
  });

  writeFileSync(changelogPath, updated, "utf8");
  const rangeLabel = fromRef ? `${fromRef}..${toRef}` : toRef;
  const breakingCount =
    (registryDiff?.breakingChanges.length || 0) +
    commits.filter((c) => c.breaking).length;
  console.log(
    `Updated CHANGELOG.md with [${rawVersion}] - ${date} (range: ${rangeLabel}, commits: ${commits.length}, breaking: ${breakingCount}).`
  );
}

const isMain =
  process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (isMain) {
  try {
    main();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

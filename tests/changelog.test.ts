import { describe, expect, it } from "vitest";
import { extractChangelogSection } from "../scripts/extract-changelog.mjs";
import {
  diffRegistries,
  normalizeRepoUrl,
  parseConventionalCommit,
  renderReleaseSection,
  upsertChangelogContent,
} from "../scripts/generate-changelog.mjs";

describe("changelog generation & extraction", () => {
  it("normalizes HTTPS, SSH, and object repository URLs", () => {
    expect(
      normalizeRepoUrl({ url: "git+https://github.com/wawans/kumi.git" })
    ).toBe("https://github.com/wawans/kumi");
    expect(normalizeRepoUrl("git@github.com:wawans/kumi.git")).toBe(
      "https://github.com/wawans/kumi"
    );
    expect(normalizeRepoUrl("")).toBe("");
  });

  it("parses conventional commits, breaking headers, and BREAKING CHANGE footers", () => {
    const feat = parseConventionalCommit({
      hash: "1111111abcdef",
      shortHash: "1111111",
      subject: "feat(sheet): add left and bottom slide-over sides",
      body: "",
    });
    expect(feat).toMatchObject({
      type: "feat",
      scope: "sheet",
      description: "add left and bottom slide-over sides",
      breaking: false,
      breakingHeader: false,
      breakingNotes: [],
    });

    const breakingBang = parseConventionalCommit({
      hash: "2222222abcdef",
      shortHash: "2222222",
      subject: "feat(button)!: remove deprecated legacy size prop",
      body: "",
    });
    expect(breakingBang).toMatchObject({
      type: "feat",
      scope: "button",
      breaking: true,
      breakingHeader: true,
    });

    const breakingFooter = parseConventionalCommit({
      hash: "3333333abcdef",
      shortHash: "3333333",
      subject: "refactor(console-shell): switch layout breakpoints to container queries",
      body: [
        "Improves embedded previews inside narrow frames.",
        "",
        "BREAKING CHANGE: Consumers wrapping ConsoleShell must allow @container",
        "sizing on the parent wrapper.",
        "Co-authored-by: Jane Doe <jane@example.com>",
      ].join("\n"),
    });
    expect(breakingFooter?.breaking).toBe(true);
    expect(breakingFooter?.breakingHeader).toBe(false);
    expect(breakingFooter?.breakingNotes).toEqual([
      "Consumers wrapping ConsoleShell must allow @container sizing on the parent wrapper.",
    ]);

    expect(
      parseConventionalCommit({
        hash: "4444444",
        subject: "Merge pull request #42 from wawans/feat/blocks",
      })
    ).toBeNull();
  });

  it("diffs registry.json to detect added items, updated items, and breaking registry changes", () => {
    const oldRegistry = {
      items: [
        {
          name: "button",
          type: "registry:ui",
          description: "Action button",
          dependencies: ["@base-ui/react"],
          files: [{ path: "registry/kumi/ui/button.tsx", type: "registry:ui" }],
        },
        {
          name: "legacy-panel",
          type: "registry:ui",
          description: "Old panel",
          files: [{ path: "registry/kumi/ui/legacy-panel.tsx", type: "registry:ui" }],
        },
        {
          name: "artifacts",
          type: "registry:ui",
          description: "Code artifacts",
          dependencies: ["shiki"],
          files: [
            { path: "registry/kumi/ui/artifacts.tsx", type: "registry:ui" },
            { path: "registry/kumi/ui/artifacts-old-helper.tsx", type: "registry:ui" },
          ],
        },
      ],
    };

    const newRegistry = {
      items: [
        {
          name: "button",
          type: "registry:ui",
          description: "Action button",
          dependencies: ["@base-ui/react", "class-variance-authority"],
          files: [{ path: "registry/kumi/ui/button.tsx", type: "registry:ui" }],
        },
        {
          name: "artifacts",
          type: "registry:block",
          description: "Code artifacts",
          dependencies: ["shiki"],
          files: [{ path: "registry/kumi/ui/artifacts.tsx", type: "registry:ui" }],
        },
        {
          name: "console-shell",
          type: "registry:block",
          description: "Full-page console shell layout",
          files: [{ path: "registry/kumi/ui/console-shell.tsx", type: "registry:block" }],
        },
      ],
    };

    const diff = diffRegistries(oldRegistry, newRegistry, [
      "registry/kumi/ui/button.tsx",
      "registry/kumi/ui/console-shell.tsx",
    ]);

    expect(diff.oldCount).toBe(3);
    expect(diff.newCount).toBe(3);
    expect(diff.added.map((i) => i.name)).toEqual(["console-shell"]);
    expect(diff.removed.map((i) => i.name)).toEqual(["legacy-panel"]);
    expect(diff.breakingChanges).toEqual([
      "Removed `@kumi/legacy-panel` from the registry.",
      "Changed `@kumi/artifacts` registry type from `registry:ui` to `registry:block`.",
      "Removed file target(s) from `@kumi/artifacts`: `registry/kumi/ui/artifacts-old-helper.tsx`.",
    ]);
    expect(diff.updated).toEqual([
      {
        name: "button",
        type: "registry:ui",
        addedDeps: ["class-variance-authority"],
        removedDeps: [],
        addedRegistryDeps: [],
        removedRegistryDeps: [],
      },
    ]);
  });

  it("renders Keep a Changelog sections with Breaking Changes first and excludes chores by default", () => {
    const commits = [
      parseConventionalCommit({
        hash: "aaaaaaa1111",
        shortHash: "aaaaaaa",
        subject: "feat(dialog)!: drop deprecated overlayBlur prop",
      }),
      parseConventionalCommit({
        hash: "bbbbbbb2222",
        shortHash: "bbbbbbb",
        subject: "feat(banner): add sticky positioning option",
        body: "BREAKING-CHANGE: Banner now requires an explicit tone prop.",
      }),
      parseConventionalCommit({
        hash: "ccccccc3333",
        shortHash: "ccccccc",
        subject: "fix(mobile): prevent horizontal grid overflow",
      }),
      parseConventionalCommit({
        hash: "ddddddd4444",
        shortHash: "ddddddd",
        subject: "chore(ci): cache pnpm store",
      }),
    ];

    const markdown = renderReleaseSection({
      version: "0.5.0",
      date: "2026-12-20",
      repoUrl: "https://github.com/wawans/kumi",
      commits,
      registryDiff: {
        oldCount: 71,
        newCount: 72,
        added: [
          {
            name: "audit-log",
            title: "Audit Log",
            type: "registry:block",
            description: "Filterable audit trail block",
          },
        ],
        removed: [],
        breakingChanges: ["Removed `@kumi/old-card` from the registry."],
        updated: [
          {
            name: "banner",
            type: "registry:ui",
            addedDeps: [],
            removedDeps: [],
            addedRegistryDeps: [],
            removedRegistryDeps: [],
          },
        ],
      },
    });

    expect(markdown).toContain("## [0.5.0] - 2026-12-20");
    expect(markdown.indexOf("### Breaking Changes")).toBeLessThan(
      markdown.indexOf("### Added")
    );
    expect(markdown).toContain("Removed `@kumi/old-card` from the registry.");
    expect(markdown).toContain("**dialog:** drop deprecated overlayBlur prop");
    expect(markdown).toContain("Banner now requires an explicit tone prop.");
    // feat!: without footer should not duplicate into Added
    const addedPart = markdown.split("### Added")[1].split("### Changed")[0];
    expect(addedPart).not.toContain("drop deprecated overlayBlur prop");
    expect(addedPart).toContain("`@kumi/audit-log` (block) — Filterable audit trail block");
    expect(addedPart).toContain("**banner:** add sticky positioning option");
    expect(markdown).toContain("**Updated Registry Items:** `@kumi/banner`");
    expect(markdown).toContain("### Fixed");
    expect(markdown).toContain("**mobile:** prevent horizontal grid overflow");
    expect(markdown).not.toContain("cache pnpm store");
  });

  it("upserts into CHANGELOG.md, protects existing sections without --force, and round-trips extraction", () => {
    const baseChangelog = `# Changelog

All notable changes to **Kumi** are documented in this file.

## [Unreleased]

## [0.2.0] - 2026-12-18

### Added
- Added \`@kumi/sheet\`.

[unreleased]: https://github.com/wawans/kumi/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/wawans/kumi/compare/v0.1.0...v0.2.0
`;

    const newSection = `## [0.5.0] - 2026-12-20

### Breaking Changes
- Removed \`@kumi/legacy-panel\` from the registry.

### Added
- Added \`@kumi/audit-log\`.`;

    const updated = upsertChangelogContent(baseChangelog, {
      version: "0.5.0",
      sectionMarkdown: newSection,
      fromRef: "v0.2.0",
      repoUrl: "https://github.com/wawans/kumi",
    });

    expect(updated).toContain(
      "[unreleased]: https://github.com/wawans/kumi/compare/v0.5.0...HEAD"
    );
    expect(updated).toContain(
      "[0.5.0]: https://github.com/wawans/kumi/compare/v0.2.0...v0.5.0"
    );
    expect(updated).toContain("## [0.2.0] - 2026-12-18");

    // Duplicate without force should fail safely
    expect(() =>
      upsertChangelogContent(updated, {
        version: "0.5.0",
        sectionMarkdown: newSection,
        fromRef: "v0.2.0",
        repoUrl: "https://github.com/wawans/kumi",
        force: false,
      })
    ).toThrow(/already exists/i);

    // Force replaces existing section cleanly
    const forced = upsertChangelogContent(updated, {
      version: "0.5.0",
      sectionMarkdown: "## [0.5.0] - 2026-12-21\n\n### Fixed\n- Hotfix.",
      fromRef: "v0.2.0",
      repoUrl: "https://github.com/wawans/kumi",
      force: true,
    });
    expect(forced).toContain("## [0.5.0] - 2026-12-21");
    expect(forced).not.toContain("2026-12-20");

    // Round-trip through extract-changelog.mjs
    expect(extractChangelogSection(updated, "v0.5.0")).toBe(
      "### Breaking Changes\n- Removed `@kumi/legacy-panel` from the registry.\n\n### Added\n- Added `@kumi/audit-log`."
    );
    expect(extractChangelogSection(updated, "0.2.0")).toBe(
      "### Added\n- Added `@kumi/sheet`."
    );
  });
});

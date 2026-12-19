# Changelog

All notable changes to **Kumi** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.5.0] - 2026-12-19

### Breaking Changes
- **blocks:** `ConsoleShell` and `DocsShell` now render route content via `children` with `activeNavId`, `onNavSelect`, `href`, and `renderNavLink` props (plus `toc`, `prevPage`, and `nextPage` on `DocsShell`), replacing the previous multi-view/mock dataset props (`kpis`, `traffic`, `deployments`, `renderView`, `activeView`, `renderPage`, `activePageId`, `DocsShellPage.sections`, and `DEFAULT_CONSOLE_*` / `DEFAULT_DOCS_*` exports). ([`8372707`](https://github.com/wawans/kumi/commit/8372707daa95a83582b8b4d4e51747c80a70ed89))
- **blocks:** `SettingsPage` is now a composable layout shell (`SettingsPage`, `SettingsTabs`, `SettingsTabPanel`, `SettingsSection`, `SettingsRow`) instead of a fixed 3-tab SaaS form, and removes `DEFAULT_API_TOKENS`. ([`8372707`](https://github.com/wawans/kumi/commit/8372707daa95a83582b8b4d4e51747c80a70ed89))
- **blocks:** `ResourceInspector`, `ConsoleShell`, and `DocsShell` remove `DEFAULT_*` fixture exports and default `resources`, `navGroups`, and `footerItems` to `[]`. ([`8372707`](https://github.com/wawans/kumi/commit/8372707daa95a83582b8b4d4e51747c80a70ed89))

### Changed
- **Updated Registry Items:** `@kumi/console-shell`, `@kumi/docs-shell`, `@kumi/settings-page`, `@kumi/resource-inspector`
- **blocks:** simplify app shells and blocks to composable, fixture-free APIs ([`8372707`](https://github.com/wawans/kumi/commit/8372707daa95a83582b8b4d4e51747c80a70ed89))
- **hosting:** migrate canonical docs and registry URLs to Cloudflare Pages (`https://kumi-ui.pages.dev/` and `https://kumi-ui.pages.dev/r/{name}.json`) with explicit CORS and cache headers in `public/_headers` ([`2954174`](https://github.com/wawans/kumi/commit/29541749f68aac8bd167550b805fbee9c9c63cdb))

## [0.4.0] - 2026-12-18

### Added
- **Blocks Gallery & Information Architecture Split:**
  - Dedicated `/blocks` gallery with interactive Desktop (`100%`), Tablet (`768px`), and Mobile (`390px`) viewport preview toggles.
  - Separated `"Utilities, Code & Blocks"` into `"Utilities & Code"` (7 UI components) and `"Blocks"` (all 10 `registry:block` items) with canonical `/blocks/<slug>` routes and automatic client + static HTML redirects from legacy `/components/<slug>` URLs.
- **5 Full-Page Composed Blocks (catalog expanded from 64 → 72 items):**
  - `@kumi/console-shell` — collapsible app shell with workspace switcher, breadcrumbs, command palette trigger, and container-responsive layout.
  - `@kumi/docs-shell` — documentation and component showcase shell modeled on Kumi's docs app, composing collapsible Sidebar groups, sticky Breadcrumbs topbar, CommandPalette search, scoped light/dark preview toggle, Shiki code blocks, right-hand TableOfContents, and Prev/Next pagination.
  - `@kumi/settings-page` — tabbed workspace settings template with profile, notifications, team, and danger-zone sections.
  - `@kumi/resource-inspector` — split master-detail workspace with inline inspector panel and responsive drawer (`Sheet`) fallback.
  - `@kumi/form-patterns` — multi-section form templates with `Field` validation, error summaries, sticky submit bar, and optimistic feedback.
- **Layered Sheet Docs Example:** Added a `LayerDialog` + `LayerCard` layered-style drawer composition example to `/components/sheet`.
- **Data & Developer-Tool Primitives (Wave 3):**
  - `@kumi/data-table` (block) — TanStack Table v9 (`@tanstack/react-table`) integration with sorting, filtering, column visibility, row selection, bulk actions, and pagination.
  - `@kumi/diff-viewer` — unified and split diff viewer with line numbers, hunk headers, and syntax highlighting.
  - `@kumi/file-tree` — accessible nested tree with keyboard navigation, selection, and file-type icons.
- **Interactive OKLCH Theme Customizer:** Live token editor on `/docs/tokens` with curated presets, light/dark toggle, contrast previews, and one-click CSS export.
- **AI, MCP & Catalog Automation:**
  - `scripts/generate-catalog-docs.mjs` (`pnpm catalog:sync` / `pnpm catalog:check`, enforced by `pnpm verify:registry`) auto-generating `skills/kumi/references/catalog.md`.
  - Full-catalog `public/llms-full.txt` generated during `pnpm build:site`.
  - shadcn MCP Server setup documentation on `/docs/skills`.
- **Release Automation:** Added `CHANGELOG.md`, `scripts/generate-changelog.mjs` (`pnpm changelog:generate` — registry-aware & Conventional Commit changelog generator with breaking-change detection), `scripts/extract-changelog.mjs`, `.github/release.yml`, and `.github/workflows/release.yml` to publish GitHub Releases automatically on `v*` tag pushes.

### Changed
- Refactored `@kumi/artifacts` to compose `@kumi/diff-viewer` and `@kumi/file-tree` (-268 net lines).

### Fixed
- **Tablet & Mobile Responsive Layout:** Fixed horizontal overflow on `/components` at tablet width, mobile grid overflow on block pages (`min-w-0` / `minmax(0, 1fr)`), and embedded `ConsoleShell` container-query clipping (`@container`).
- **Command Palette & Navigation:** Replaced hardcoded item count (`"58"`) in `DocsCommandPalette` with dynamic catalog totals, prevented mid-word `.json` wrapping in `ClipboardText`, and prevented 2-line header breadcrumb wrap on tablet.
- **Static Legacy Redirects:** Made generated static HTML redirect stubs relative to `VITE_BASE_PATH` instead of hardcoding the GitHub Pages origin.

## [0.2.0] - 2026-12-18

### Added
- **4 New UI Components (catalog expanded from 60 → 64 items):**
  - `@kumi/sheet` — slide-over drawer built on Base UI `Dialog` supporting `right`, `left`, `top`, and `bottom` sides.
  - `@kumi/context-menu` — right-click contextual menu built on Base UI `ContextMenu` with checkbox items, radio groups, and submenus.
  - `@kumi/banner` — full-width dismissible announcement and status banner with semantic variants.
  - `@kumi/stat-card` — compact KPI / metric card with trend indicators, sparkline slot, and responsive grid support.
- **Registry Quality & Automated Verification:**
  - `scripts/verify-registry.mjs` (`pnpm verify:registry`) enforcing `DESIGN.md` invariants (Base UI `render` prop only, Phosphor icons only, semantic OKLCH tokens only, zero `dark:` overrides, `data-slot` attributes, `"use client"` directives, `@/components/ui/*` imports, and `registry.json` dependency parity).
  - `scripts/sync-theme.mjs` (`pnpm theme:sync` / `pnpm theme:check`) keeping `registry/kumi/styles/globals.css` and `registry.json` theme tokens synchronized.
  - Vitest SSR smoke, interactive behavior, and `axe-core` accessibility test suites (`pnpm test`).
  - Consumer CLI install E2E smoke test (`scripts/e2e-install.mjs`, `pnpm test:e2e`) verifying real `shadcn@latest add` installations in both Vite (`rsc: false`) and Next.js App Router (`rsc: true`) workspaces with custom aliases.
  - GitHub Actions CI workflow (`.github/workflows/ci.yml`) running typecheck, registry verification, unit/SSR/a11y tests, site build, and consumer E2E tests.

### Changed
- **React Server Components (RSC) & Alias Compatibility:** Added `"use client"` directives to all 39 interactive/hook components, normalized internal relative imports to `@/components/ui/*`, added `@/components/ui/*` path mapping to `tsconfig.registry.json`, and guarded browser globals for SSR safety.

### Fixed
- Fixed truncated `--font-sans` stack and `ui-sans-system` typo (`ui-sans-serif`) in `registry/kumi/styles/globals.css` and `registry.json`, and added `#root, #__next, .root { isolation: isolate; }` for Base UI portal stacking.
- Added missing `data-slot` attribute to `delete-resource.tsx` and removed unused dependencies from `layer-card` in `registry.json`.

## [0.1.0] - 2026-12-17

### Added
- **Initial Kumi UI Component Registry (60 items):**
  - 2 foundation items (`@kumi/theme` OKLCH light/dark CSS tokens and `@kumi/utils` `cn()` helper).
  - 54 Base UI + Tailwind CSS v4 + Phosphor icon UI components across Inputs & Forms, Selection & Search, Layout & Surfaces, Navigation, Overlays & Actions, Data & Feedback, and Utilities & Code.
  - 4 composed blocks (`@kumi/page-header`, `@kumi/resource-list`, `@kumi/delete-resource`, `@kumi/artifacts`).
- **Interactive Docs & Showcase Site:** Component gallery, live demos, token reference, installation guide, and static route/sitemap/`llms.txt` generation (`scripts/generate-routes.mjs`).
- **Agent Skill:** Installable `skills/kumi/` skill (`agentskills.io` format) with component catalog and `DESIGN.md` conventions.
- **GitHub Pages Deployment:** Automated docs and registry (`public/r/*.json`) deployment workflow (`.github/workflows/deploy-pages.yml`).

[unreleased]: https://github.com/wawans/kumi/compare/v0.5.0...HEAD
[0.5.0]: https://github.com/wawans/kumi/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/wawans/kumi/compare/v0.2.0...v0.4.0
[0.2.0]: https://github.com/wawans/kumi/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/wawans/kumi/releases/tag/v0.1.0

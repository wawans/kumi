<img src="assets/icon.svg" width="64" height="64" alt="Kumi">

# Kumi

A copy-paste UI component registry (shadcn/ui-compatible) for compact
dashboards and developer tools. Built on [Base UI](https://base-ui.com)
primitives, Tailwind CSS v4 OKLCH semantic tokens, and
[Phosphor](https://phosphoricons.com) icons — with no Radix dependency.

Kumi uses layered surfaces instead of heavy drop shadows, secondary-default
buttons, `Field`-based form wiring, and `.dark`-class theming without `dark:`
overrides inside components.

- **Docs & Showcase:** https://wawans.github.io/kumi/
- **Registry Endpoint:** `https://wawans.github.io/kumi/r/{name}.json`
- **Plain-Text Catalog (`llms.txt` / `llms-full.txt`):** https://wawans.github.io/kumi/llms.txt · https://wawans.github.io/kumi/llms-full.txt
- **Design System Notes:** [DESIGN.md](DESIGN.md)

## Installation

Kumi is distributed as a [shadcn registry](https://ui.shadcn.com/docs/registry)
for React + Tailwind CSS v4 projects. Components are copied directly into your
project so you own and can edit the source — there is no runtime Kumi package.

1. Register the `@kumi` namespace in your `components.json`:

   ```json
   {
     "registries": {
       "@kumi": "https://wawans.github.io/kumi/r/{name}.json"
     }
   }
   ```

   Or add it via the CLI:

   ```bash
   pnpm dlx shadcn@latest registry add @kumi=https://wawans.github.io/kumi/r/{name}.json
   ```

2. Install the theme first, then add the components you need:

   ```bash
   pnpm dlx shadcn@latest add @kumi/theme
   pnpm dlx shadcn@latest add @kumi/button @kumi/input @kumi/field @kumi/card
   ```

   - `@kumi/theme` merges OKLCH `:root`/`.dark` variables, Tailwind v4
     `@theme inline` mappings, and `#root { isolation: isolate; }` (for Base UI
     portal stacking) into your global CSS. Toggle dark mode with the `.dark`
     class on `<html>`.
   - `@kumi/utils` provides `cn()` at `@/lib/utils` and is pulled in
     automatically as a registry dependency.

## Catalog (72 items)

Includes **2** foundation items, **60** UI components, and **10** composed
blocks & page templates (`page-header`, `resource-list`, `delete-resource`,
`data-table`, `artifacts`, `console-shell`, `docs-shell`, `settings-page`,
`resource-inspector`, `form-patterns`).

| Category | Count | Items |
| --- | ---: | --- |
| **Foundation** | 2 | `theme`, `utils` |
| **Inputs & Forms** | 13 | `button`, `button-group`, `input`, `input-group`, `textarea`, `label`, `field`, `checkbox`, `radio-group`, `switch`, `slider`, `sensitive-input`, `tag-input` |
| **Selection & Search** | 5 | `select`, `combobox`, `autocomplete`, `command-palette`, `date-picker` |
| **Layout & Surfaces** | 7 | `card`, `layer-card`, `grid`, `separator`, `scroll-area`, `collapsible`, `accordion` |
| **Navigation** | 6 | `sidebar`, `tabs`, `breadcrumbs`, `pagination`, `link`, `table-of-contents` |
| **Overlays & Actions** | 7 | `dialog`, `layer-dialog`, `sheet`, `popover`, `dropdown-menu`, `context-menu`, `toolbar` |
| **Data & Feedback** | 15 | `alert`, `banner`, `badge`, `avatar`, `stat-card`, `table`, `progress`, `meter`, `loader`, `skeleton`, `toast`, `tooltip`, `empty`, `text`, `kbd` |
| **Utilities & Code** | 7 | `clipboard-text`, `inline-copy-text`, `code-highlighted`, `diff-viewer`, `file-tree`, `chart`, `flow` |
| **Blocks** | 10 | `page-header`, `resource-list`, `delete-resource`, `data-table`, `artifacts`, `console-shell`, `docs-shell`, `settings-page`, `resource-inspector`, `form-patterns` |

## Agent Skills

Install the Kumi skill (following the open `agentskills.io` format) to provide
Kumi's component catalog, OKLCH tokens, and Base UI `render`-prop conventions
to coding agents such as Claude Code, Cursor, Codex, Antigravity, Gemini CLI,
OpenCode, and Windsurf:

```bash
pnpm dlx skills add wawans/kumi
# or: npx skills add wawans/kumi
```

Skill files live in [`skills/kumi/`](skills/kumi/SKILL.md).

## Local development

```bash
pnpm install
pnpm dev             # run the docs & component showcase locally
pnpm typecheck       # typecheck the docs app and registry sources
pnpm verify:registry # validate DESIGN.md rules, imports, theme parity, and catalog sync
pnpm test            # run Vitest SSR, interaction, and axe accessibility suites
pnpm registry:build  # build public/r/*.json from registry.json
pnpm build:site         # build registry + docs + static route stubs + sitemap.xml + llms.txt
pnpm test:e2e           # run Vite + Next.js App Router consumer CLI install smoke tests
pnpm changelog:generate # draft a CHANGELOG.md section from git commits + registry.json diff
```

To test installing components from a local registry build, serve `public/`
(for example `pnpm dlx serve public -p 4179`) and point a consumer project's
`@kumi` registry entry at `http://localhost:4179/r/{name}.json`.

### Repository layout

- `registry/kumi/` — Component, utility, and theme source files
- `registry.json` — Source catalog consumed by `shadcn build`
- `src/` — Interactive docs site and individual component pages
- `skills/kumi/` — Installable agent skill and reference docs
- `scripts/generate-routes.mjs` — Post-build generator for static route HTML stubs, `sitemap.xml`, and `llms.txt`

## License

[MIT](LICENSE)

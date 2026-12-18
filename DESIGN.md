# Kumi — Design System

> Namespace: `@kumi` (shadcn registry namespaces are a single token, e.g.
> `@kumi/button`). Distribution: shadcn registry (copy-paste ownership).
> Built on Base UI primitives, Tailwind CSS v4, and Phosphor icons. MIT licensed.

## 1. Principles

1. **Compact and scannable.** Designed for dashboards and developer tools: compact text, tight radii, hairline
   dividers, no decorative gradients/shadows. If it doesn't aid scanning, remove it.
2. **Surfaces over shadows.** Depth comes from the surface hierarchy (§3) and hairline
   rings, not drop shadows. Shadows are reserved for true popovers/dialogs.
3. **Semantic tokens, never raw colors.** Components reference semantic token names
   (`bg-card`, `text-muted-foreground`, `border-border`, `bg-success`, …). Raw Tailwind
   palette classes (`bg-blue-500`, `text-neutral-900`) are forbidden in components.
4. **Copy-paste ownership.** Consumers own the code they install. Each component is one
   readable, self-contained file (plus `cn()` and declared deps). No runtime CSS-in-JS,
   no hidden theme objects.
5. **Accessibility via Base UI.** Primitives come from `@base-ui/react` (focus
   management, ARIA, keyboard). Icon-only controls always get `aria-label`.
6. **Secondary is the default button.** Primary (brand blue) is reserved for the single
   main action per view.

## 2. Token system

Token **names** follow shadcn (`background`, `card`, `primary`, `ring`, …) so the
ecosystem mental model carries over, paired with Kumi's OKLCH semantic palette.

| Token | Role | Light | Dark (`.dark`) |
|---|---|---|---|
| `--background` | `canvas` | `oklch(98.75% 0 0)` | `oklch(10% 0 0)` |
| `--foreground` | `default` (text) | `oklch(21% 0.006 285.885)` | `oklch(97% 0 0)` |
| `--card` | `base` | `#fff` | `oklch(17% 0 0)` |
| `--card-foreground` | `default` | as `--foreground` | as `--foreground` |
| `--popover` | `elevated` | `oklch(98% 0 0)` | `oklch(12% 0 0)` |
| `--popover-foreground` | `default` | as `--foreground` | as `--foreground` |
| `--primary` | `brand` | `oklch(0.5772 0.2324 260)` | `color-mix(in oklch, oklch(0.5772 0.2324 260), black 10%)` |
| `--primary-foreground` | on-brand | `#fff` | `#fff` |
| `--secondary` | `control` / `base` | `#fff` | `oklch(21% 0.006 285.885)` |
| `--secondary-foreground` | `default` | as `--foreground` | as `--foreground` |
| `--muted` | `tint` | `oklch(97% 0 0)` | `oklch(26.9% 0 0)` |
| `--muted-foreground` | `subtle` (text) | `oklch(55.6% 0 0)` | `oklch(70.8% 0 0)` |
| `--accent` | `recessed` | `oklch(96% 0 0)` | `oklch(15% 0 0)` |
| `--accent-foreground` | `default` | as `--foreground` | as `--foreground` |
| `--destructive` | `danger` (solid) | `oklch(63.7% 0.237 25.331)` | `oklch(57.7% 0.245 27.325)` |
| `--destructive-foreground` | on-danger | `#fff` | `#fff` |
| `--border` | `hairline` | `oklch(93.5% 0 0)` | `oklch(26.9% 0 0)` |
| `--input` | `line` | `oklch(14.5% 0 0 / 0.1)` | `oklch(32% 0 0)` |
| `--ring` | `focus` | `oklch(15% 0 0)` | `oklch(93.5% 0 0)` |

### Extended status & chart tokens

Each status family ships a solid fill, an on-solid foreground, a tint (for badge/alert
fills), and a tint-foreground (readable text on the tint):

| Token | Light | Dark |
|---|---|---|
| `--success` | `oklch(59.6% 0.145 163.225)` | `oklch(76.5% 0.177 163.223)` |
| `--success-foreground` | `#fff` | `oklch(20.5% 0 0)` |
| `--success-tint` | `oklch(96.2% 0.043 156.7 / 0.57)` | `oklch(39.3% 0.096 152.3 / 0.2)` |
| `--success-tint-foreground` | `oklch(43.2% 0.095 166.913)` | `oklch(90.5% 0.093 164.15)` |
| `--warning` | `oklch(73.9% 0.177 58.2)` | `oklch(64.5% 0.168 50)` |
| `--warning-foreground` | `oklch(20.5% 0 0)` | `oklch(20.5% 0 0)` |
| `--warning-tint` | `oklch(93.1% 0.107 94.6 / 0.2)` | `oklch(35.3% 0.079 65 / 0.37)` |
| `--warning-tint-foreground` | `oklch(59.7% 0.144 57.5)` | `oklch(75% 0.183 55.934)` |
| `--info` | `oklch(68.5% 0.169 237.323)` | `oklch(68.5% 0.169 237.323)` |
| `--info-foreground` | `#fff` | `#fff` |
| `--info-tint` | `oklch(93.2% 0.032 255.6 / 0.45)` | `oklch(38% 0.145 265.5 / 0.22)` |
| `--info-tint-foreground` | `oklch(42.4% 0.199 265.638)` | `oklch(70.7% 0.165 254.624)` |
| `--destructive-tint` | `oklch(93.6% 0.032 17.7 / 0.42)` | `oklch(42.9% 0.176 28.7 / 0.17)` |
| `--destructive-tint-foreground` | `oklch(50.5% 0.213 27.518)` | `oklch(70.4% 0.191 22.216)` |

Also exposed:
- Surface & border aliases: `--canvas`, `--elevated`, `--recessed`, `--tint`,
  `--contrast`, `--hairline`, `--line`, `--brand`, `--brand-hover`.
- Chart series palette: `--chart-1`..`--chart-5` mapped to `--primary`, `--info`,
  `--success`, `--warning`, and `--destructive`.

All tokens are wired through `@theme inline` (`--color-background: var(--background)`,
etc.), so both Tailwind utilities (`bg-success`, `bg-elevated`) and CSS variables work.
The `theme` registry item (`registry:theme`) carries `cssVars.light/dark` + `@theme inline`
rules and merges them into the consumer's stylesheet on install.

### Radius

Derived from a single `--radius: 0.5rem`:

```css
--radius-sm: calc(var(--radius) - 4px);
--radius-md: calc(var(--radius) - 2px);
--radius-lg: var(--radius);
--radius-xl: calc(var(--radius) + 4px);
```

## 3. Surface hierarchy

Outermost → innermost. Pick the surface by nesting depth, not by desired brightness.

```
canvas ── page background (--background)
  └─ base ── default component surface (--card, --secondary)
       └─ elevated ── raised surface, popovers, secondary card layer (--popover)
```

- `recessed` (`--accent`): sunken fills — segmented tracks, wells, inset areas.
- `tint` (`--muted`): table row hover, subtle fills, badge neutral fill.
- `contrast` (`--contrast`): inverted/high-contrast blocks (dark panel in light mode
  and vice-versa).

**Hairline vs line.** `hairline` (`--border`) separates flat adjacent surfaces
(card edges on canvas — no shadow). `line` (`--input`) is the stronger edge used on
inputs and elevated surfaces that also carry a shadow.

## 4. Typography & density

- Body text `text-sm` (14px) is the console default; descriptions/captions
  `text-xs` (12px) in `muted-foreground`. Headings step `text-base/lg` semibold —
  dense UIs avoid display sizes.
- Font: system stack via `--font-sans` in `@theme` (consumers may override).
- Button size scale (heights): `xs` 24px, `sm` 32px, `base` 36px, `lg` 40px.
  Input/textarea match `base` (36px) at default size.

## 5. Component rules

- **One file per component**, `cva` variant maps, `cn()` from `@/lib/utils`
  (clsx + tailwind-merge). Every item declares `registryDependencies` (`@kumi/utils`
  etc.) plus its npm `dependencies`.
- **Data attributes:** `data-slot`, and where meaningful `data-variant`/`data-size`,
  on the root element of each component.
- **Base UI primitives only** (`@base-ui/react`). Base UI composes with the **`render`
  prop**, not Radix `asChild`: `<Button render={<a href="…"/>} />`. Never write
  `asChild` in Kumi code.
- **Phosphor icons only** (`@phosphor-icons/react`). No Lucide. Decorative icons get
  `aria-hidden`.
- **Field composition.** Wrap controls in `Field` rather than bolting label props onto
  every control: `Field` renders label (+ optional tooltip, `*`/`(optional)`), the
  control slot, description, and error from Base UI Field primitives
  (`Field.Root/Label/Description/Error`), so validation state comes from the native
  control. `required={false}` shows muted `(optional)`. Compositional subcomponents
  (`FieldRoot`, `FieldLabel`, `FieldDescription`, `FieldError`) are exported for custom
  layouts.
- **Portal / isolation rule.** Dialogs, popovers, and menus render in portals. The app
  root creates its own stacking context (`#root { isolation: isolate; }`, shipped in
  the theme CSS) so portals layer predictably without escalating `z-index`.
- **No `dark:` variants in components.** Dark mode is token-driven (`--*` variables
  redefined under `.dark`); every component reads cleanly in both modes through tokens
  alone.
- **Button bevel ("emboss").** Raised emphasis buttons (`primary`, `info`, `success`,
  `warning`, `destructive`) combine: (1) a vertical gradient (15% white-mixed at top →
  solid at bottom); (2) a 1px inset top highlight (30% white-mixed); (3) a 1px edge
  ring darkened 10% toward black. Hover lightens the top stop to 30%. Secondary buttons
  use a crisp `--input` ring + `shadow-xs`. Implemented with `color-mix()` over semantic
  tokens.
- **Input edge.** Inputs are flat (no drop shadow). Edge is a 1px `--input` ring;
  focus is 1.5px at `--ring/50`; invalid is 1px `--destructive` (`--destructive/50` at
  1.5px on focus).

## 6. Dark mode

**.dark class** (shadcn convention): toggle `class="dark"` on `<html>`; tokens are
redefined under `.dark`. Tailwind v4 needs `@custom-variant dark (&:is(.dark *));`
only if a consumer app itself uses `dark:` utilities — Kumi components don't.

## 7. Distribution / registry conventions

- Source catalog: root `registry.json` (`name: "kumi"`, consumer namespace `@kumi`).
  Item sources live in `registry/kumi/{ui,lib,styles}`; `pnpm registry:build` runs
  `shadcn build` and emits static JSON to `public/r/` (`registry.json` + one
  `<name>.json` per item, with file contents inlined).
- Item types: `registry:ui` (components), `registry:block` (page/app blocks),
  `registry:lib` (`utils`), `registry:theme` (globals tokens).
- **Import alias contract:** installed components import `cn` from `@/lib/utils`.
- Adding a component: (1) write `registry/kumi/ui/<name>.tsx`, (2) add its item to
  root `registry.json` with `dependencies` + `registryDependencies`, (3) add its docs
  page at `src/pages/components/<name>.tsx` and register it in `src/data/catalog.ts`,
  (4) update this file, `README.md`, and `skills/kumi/references/catalog.md`,
  (5) run `pnpm typecheck && pnpm build:site`.

## 8. Anti-patterns

- Raw Tailwind colors (`bg-blue-500`, `bg-white`, `text-black`) — use tokens.
- `dark:` variants inside components — token-driven instead (§5).
- Mixing icon sets (Lucide alongside Phosphor) — Phosphor only.
- Radix habits: `asChild`, Radix package imports — Base UI `render` prop instead.
- Shadow-first design for flat surfaces — hairline ring + surface step (§3).
- `z-index` escalation for portals — `isolation: isolate` on the app root (§5).
- A primary button per row of actions — one primary per view (§1.6).

## 9. References

- shadcn theming: <https://ui.shadcn.com/docs/theming>
- shadcn registry: <https://ui.shadcn.com/docs/registry>
- Base UI: <https://base-ui.com>
- Phosphor Icons: <https://phosphoricons.com>

## Catalog Overview (72 Registry Items)

`P` = Base UI primitive wrapper. `C` = composed component or block (declares
`registryDependencies` on the `@kumi/*` items it composes).

- **Tier 1 — Core (built):** `utils`, `theme`, `button`, `input`, `textarea`, `label`,
  `field`, `badge`, `card`, `dialog`, `alert`, `banner` (C), `separator`, `skeleton`.
- **Tier 2 — Selection & Disclosure (built):** `checkbox` (P), `radio-group` (P),
  `switch` (P), `progress` (P), `tooltip` (P), `avatar` (P), `accordion` (P),
  `tabs` (P).
- **Custom Foundations (built):** `layer-card` (C), `layer-dialog` (C), `sheet` (P),
  `stat-card` (C), `empty` (C), `sensitive-input` (C), `inline-copy-text` (C).
- **Tier 3 — Overlays, Navigation & Layout (built):** `popover` (P), `dropdown-menu`
  (P), `context-menu` (P), `select` (P), `slider` (P), `collapsible` (P), `scroll-area` (P),
  `toolbar` (P), `meter` (P), `input-group` (C), `button-group` (C), `link` (C), `loader` (C),
  `kbd` (C), `text` (C), `grid` (C), `breadcrumbs` (C), `pagination` (C),
  `clipboard-text` (C), `page-header` (block, C).
- **Tier 4 — Complex Widgets & Blocks (built):** `combobox` (P), `autocomplete` (P),
  `toast` (P), `command-palette` (P), `date-picker` (P), `tag-input` (C), `table` (C),
  `data-table` (TanStack Table v9 block, C), `sidebar` (C), `resource-list` (block, C),
  `delete-resource` (block, C).
- **Tier 5 — Specialized Surfaces & Page Blocks (built):** `table-of-contents` (C),
  `flow` (C), `chart` (Recharts, C), `code-highlighted` (WASM-free `shiki/core` JS
  engine, C), `diff-viewer` (C), `file-tree` (C), `artifacts` (Git/repo browser block
  composing `diff-viewer` + `file-tree`, C), `console-shell` (block, C),
  `docs-shell` (block, C), `settings-page` (block, C),
  `resource-inspector` (block, C), `form-patterns` (block, C).

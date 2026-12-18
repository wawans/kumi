---
name: kumi
description: >-
  Install, compose, and style Kumi UI components (@kumi shadcn-compatible
  registry) built on Base UI (@base-ui/react), Tailwind CSS v4 OKLCH semantic
  tokens, and Phosphor icons (@phosphor-icons/react). Use whenever a project
  uses Kumi or installs @kumi/* components.
---

# Kumi UI Skill

Kumi is a copy-paste UI component registry (shadcn/ui-compatible) for compact dashboards and developer tools. It ships **72 registry items** (2 foundation items, 60 UI components, and 10 composed blocks & page templates) built on **Base UI**, **Tailwind CSS v4**, and **Phosphor icons**.

## 1. Quick Setup & CLI Workflow

Before writing custom UI primitives from scratch, inspect `components.json` and install existing `@kumi/*` items with the shadcn CLI:

1. **Register the `@kumi` namespace** (if missing from `components.json`):
   ```bash
   pnpm dlx shadcn@latest registry add @kumi=https://wawans.github.io/kumi/r/{name}.json
   ```
   Or add to `components.json`:
   ```json
   {
     "registries": {
       "@kumi": "https://wawans.github.io/kumi/r/{name}.json"
     }
   }
   ```
2. **Install the theme first** (merges OKLCH `:root`/`.dark` tokens, `@theme inline` mappings, and `#root { isolation: isolate; }` into global CSS):
   ```bash
   pnpm dlx shadcn@latest add @kumi/theme
   ```
3. **Install components or blocks** (`@kumi/utils` and transitive `@kumi/*` dependencies resolve automatically):
   ```bash
   pnpm dlx shadcn@latest add @kumi/button @kumi/input @kumi/field @kumi/layer-dialog
   ```

## 2. Core Rules (Non-Negotiable)

- **Base UI only — never Radix:** Kumi uses `@base-ui/react` primitives. Customize rendered elements with the **`render` prop** (`render={<a href="..." />}` or `render={<Button />}`), **never** Radix `asChild`.
- **Phosphor icons only:** Import icons from `@phosphor-icons/react` (e.g., `PlusIcon`, `TrashIcon`, `MagnifyingGlassIcon`). Add `aria-hidden` on decorative icons and `aria-label` on icon-only controls.
- **Semantic tokens only — zero `dark:` classes:** Never write raw Tailwind colors (`bg-blue-500`, `text-zinc-900`) or `dark:*` utilities inside Kumi components. Use semantic classes (`bg-background`, `bg-card`, `bg-elevated`, `bg-accent`, `bg-muted`, `text-foreground`, `text-muted-foreground`, `border-border`, `ring-input`, `bg-success-tint`, `text-destructive-tint-foreground`, etc.). Dark mode works automatically via the `.dark` class on `<html>`.
- **Secondary-default buttons:** `Button` defaults to `variant="secondary"`. Reserve `variant="primary"` for the single primary call-to-action in a view; use `destructive` / `outline-destructive` for irreversible actions.
- **Form fields via `Field`:** Always pair form controls (`Input`, `Textarea`, `Select`, `Switch`, `Checkbox`, `SensitiveInput`, `TagInput`) with `Field` (`label`, `description`, `error`, `required`) for automatic `id`, `aria-describedby`, and `aria-invalid` wiring.
- **Portal stacking:** Ensure `#root { isolation: isolate; }` is present in global CSS (installed automatically by `@kumi/theme`) so Base UI popovers, dialogs, and tooltips layer cleanly above app chrome.

## 3. Reference Files

Read the targeted reference file when you need deeper details:

- [references/catalog.md](./references/catalog.md) — Complete auto-generated list of all 72 `@kumi/*` registry items, categories, dependencies, and exported symbols.
- [references/tokens.md](./references/tokens.md) — Surface hierarchy, OKLCH light/dark token table, status/chart tokens, radius, and typography scale.
- [references/patterns.md](./references/patterns.md) — Composition guides for `Field`, `LayerDialog`, `DeleteResourceDialog`, `Tabs`, `Sidebar`, `Toast`, `CommandPalette`, `Chart`, and `CodeHighlighted`.

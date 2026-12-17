<img src="assets/icon.svg" width="64" height="64" alt="Kumi">

# Kumi

A standalone copy-paste component registry (shadcn/ui-compatible) designed for
dense enterprise dashboards: layered surfaces over shadows, semantic status
tokens, secondary-default buttons, Field composition, and Phosphor icons — built
on [Base UI](https://base-ui.com) primitives and Tailwind CSS v4 (no Radix).

See [DESIGN.md](DESIGN.md) for principles, the token system, component rules,
and catalog overview.

## Install components (consumers)

This is a [shadcn registry](https://ui.shadcn.com/docs/registry). You copy the
source into your own project and own it — there is no runtime dependency on
this package.

1. Register the `@kumi` namespace in your `components.json`:

   ```json
   {
     "registries": {
       "@kumi": "https://wawans.github.io/kumi/r/{name}.json"
     }
   }
   ```

   …or with the CLI: `pnpm dlx shadcn@latest registry add @kumi=https://wawans.github.io/kumi/r/{name}.json`

   *(If hosting on another domain or raw GitHub, swap the base URL accordingly.)*

2. Install the theme first (Tailwind v4 project), then components:

   ```bash
   pnpm dlx shadcn@latest add @kumi/theme
   pnpm dlx shadcn@latest add @kumi/button @kumi/input @kumi/field @kumi/badge @kumi/card
   ```

   `theme` merges the tokens into your global CSS (`@theme inline` mappings +
   `:root`/`.dark` values, plus `#root { isolation: isolate }` for portal
   layering). Dark mode: toggle the `.dark` class on `<html>`.

3. Your components import `cn` from `@/lib/utils` (the standard shadcn alias —
   the `utils` registry item provides it and is pulled in automatically as a
   `registryDependency`).

Available items (**60**): `theme`, `utils`, `button`, `input`, `textarea`,
`label`, `field`, `badge`, `card`, `dialog`, `alert`, `separator`, `skeleton`,
`checkbox`, `radio-group`, `switch`, `progress`, `tooltip`, `avatar`,
`accordion`, `tabs`, `popover`, `dropdown-menu`, `select`, `slider`,
`collapsible`, `scroll-area`, `toolbar`, `meter`, `toast`, `combobox`,
`autocomplete`, `command-palette`, `date-picker`, plus composed components &
blocks: `layer-card`, `layer-dialog`, `empty`, `sensitive-input`,
`inline-copy-text`, `input-group`, `button-group`, `link`, `loader`, `kbd`,
`text`, `grid`, `breadcrumbs`, `pagination`, `clipboard-text`, `page-header`,
`table`, `tag-input`, `delete-resource`, `sidebar`, `resource-list`,
`table-of-contents`, `flow`, `chart`, `code-highlighted`, `artifacts`.

### Local serving

The built registry is static JSON in `public/r/`:

```bash
pnpm registry:build   # shadcn build → public/r/*.json
pnpm dlx serve public -p 4179   # or: python3 -m http.server 4179 --directory public
```

Then point `@kumi` at `http://localhost:4179/r/{name}.json` (as this repo's
`components.json` does) and run the `add` commands above.

## Local development

```bash
pnpm install
pnpm typecheck      # typecheck registry (and local demo if present)
pnpm registry:build # rebuild public/r/*.json from registry.json
```

Registry sources live in `registry/kumi/{ui,lib,styles}`; the root
`registry.json` is the source catalog consumed by `shadcn build`.

## License

MIT.

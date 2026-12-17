# Kumi Design Tokens & Surface Hierarchy

Install tokens with `pnpm dlx shadcn@latest add @kumi/theme`. Toggle dark mode by adding/removing `.dark` on `<html>`.

## 1. Surface Hierarchy (Outermost → Innermost)

Pick surfaces by nesting depth, never by hardcoded light/dark shades:

- `bg-background` (`--background` / `--canvas`): Page canvas.
- `bg-card` (`--card` / `--secondary`): Default component and card surface.
- `bg-popover` (`--popover` / `--elevated`): Raised surfaces, popovers, table headers, secondary card strips.
- `bg-accent` (`--accent` / `--recessed`): Sunken tracks, segmented control wells, recessed card shells.
- `bg-muted` (`--muted` / `--tint`): Table row hover, subtle badge/alert fills, copy blocks.
- `bg-contrast` (`--contrast`): High-contrast inverted tooltips and badges.

## 2. Borders & Hairlines

- `border-border` / `ring-border` (`--border` / `--hairline`): Flat adjacent surface separation (cards on canvas — no drop shadow).
- `border-input` / `ring-input` (`--input` / `--line`): Stronger edge for interactive inputs, secondary buttons, and elevated popovers.
- `ring-ring/50` (`--ring`): Focus-visible outlines (`focus-visible:ring-[1.5px] focus-visible:ring-ring/50`).

## 3. Semantic Status Families

Every status family ships 4 coordinated tokens that adapt automatically in `.dark`:

| Family | Solid Fill | On-Solid Text | Tint Fill | Tint Foreground |
|---|---|---|---|---|
| **Success** | `bg-success` | `text-success-foreground` | `bg-success-tint` | `text-success-tint-foreground` |
| **Warning** | `bg-warning` | `text-warning-foreground` | `bg-warning-tint` | `text-warning-tint-foreground` |
| **Info** | `bg-info` | `text-info-foreground` | `bg-info-tint` | `text-info-tint-foreground` |
| **Destructive** | `bg-destructive` | `text-destructive-foreground` | `bg-destructive-tint` | `text-destructive-tint-foreground` |

## 4. Chart Palette

Five CSS variables are pre-mapped to the semantic palette for Recharts (`ChartContainer`):

- `--chart-1` → `--primary`
- `--chart-2` → `--info`
- `--chart-3` → `--success`
- `--chart-4` → `--warning`
- `--chart-5` → `--destructive`

## 5. Radii & Density

- Base radius `--radius: 0.5rem` (`rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`).
- Console default text is `text-sm` (14px); metadata/descriptions are `text-xs` (12px) in `text-muted-foreground`.
- Button height scale: `xs` = 24px (`h-6`), `sm` = 32px (`h-8`), `base` = 36px (`h-9`), `lg` = 40px (`h-10`).

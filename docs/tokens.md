# Design tokens

Single source: `gallery/styles.css` (`:root` and `.dark`, exposed through `@theme inline`). Product templates (`invest-app`, `telegram-app`) mirror the same names in their `src/index.css`. Brand-copy components and templates (`"brandCopy": true`) are exempt.

Product components use tokens only: no hex or rgb values, no arbitrary radii (`rounded-[13px]`), no arbitrary text sizes (`text-[13px]`).

## Colour

| Token | Utility | Light | Dark | Use | Do not use |
|---|---|---|---|---|---|
| `--brand` | `bg-brand`, `text-brand`, `ring-brand` | blue-500 | blue-400 | The one accent: primary action, active state, links, focus accent | Decoration, status meaning, more than one accent per view |
| `--brand-foreground` | `text-brand-foreground` | white | near-black | Text/icons on `bg-brand` | On other backgrounds |
| `--success` / `-foreground` / `-muted` | `text-success`, `bg-success-muted` | green-600 / white / green tint | green-500 / near-black / 15% tint | Completed, positive delta, saved | Generic emphasis |
| `--warning` / `-foreground` / `-muted` | `text-warning`, `bg-warning-muted` | amber / near-black / amber tint | amber / near-black / 15% tint | Needs attention, nearing a limit | Errors |
| `--danger` / `-foreground` / `-muted` | `text-danger`, `bg-danger-muted` | red-600 / white / red tint | red-400 / near-black / 15% tint | Errors, destructive actions, negative delta | Brand emphasis |
| `--info` / `-foreground` / `-muted` | `text-info`, `bg-info-muted` | blue-500 / white / blue tint | blue-400 / near-black / 15% tint | Neutral notices | Primary actions (use `brand`) |

Status colour never carries meaning alone: pair it with an icon or label. Existing shadcn tokens (`background`, `card`, `muted`, `border`, `primary`, `destructive`, `chart-1..5`, `sidebar-*`) are unchanged. Use `destructive` for shadcn primitives and `danger` for status UI.

## Radius

| Token | Value | Use |
|---|---|---|
| `rounded-sm` | 8px | Chips, small badges, inline controls |
| `rounded-md` | 10px | Buttons, inputs, menu items |
| `rounded-lg` | 14px | Popovers, small cards |
| `rounded-xl` | 16px | Cards, panels, dialogs |
| `rounded-2xl` | 24px | Large hero surfaces, sheets |

Use `rounded-full` only for avatars, pills and dots. Nested radii step down one size.

## Type

| Role | Class | Size |
|---|---|---|
| UI text (labels, buttons, tables, inputs) | `text-sm` | 14px |
| Body / long reading | `text-base` | 16px |
| In-app page title | `text-2xl font-semibold` | 24px |
| Marketing display (brand-copy only) | `text-4xl` to `text-6xl` | 36-60px |

Secondary text: `text-muted-foreground`. Figures: `tabular-nums`. Sentence case for all copy. Do not use `text-xs` for content users must read.

## Motion

| Token | Utility | Value | Use |
|---|---|---|---|
| `--duration-fast` | `duration-fast` | 150ms | Hover, press, colour changes |
| `--duration-base` | `duration-base` | 200ms | Menus, tooltips, toggles |
| `--duration-slow` | `duration-slow` | 500ms | Page/section entrances, charts |
| `--ease-out` | `ease-out` | cubic-bezier(.2,.8,.2,1) | Default easing for all of the above |

Product animation uses `motion` (`motion/react`). Respect `prefers-reduced-motion`. Do not animate layout properties on large lists.

## Elevation and icons

- Cards rest at `shadow-sm` and rise to `shadow-md` on hover only when interactive.
- Icons: `lucide-react` only, `size-4` (16px) beside labels.

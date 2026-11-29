# Product UI rules

The rulebook for any page, screen or kit block built from this library. Marketing copies flagged `"brandCopy": true` are exempt. Sources: [practicesat audit](https://practicesat.vercel.app) (shell and token model), NN/g, Primer, GOV.UK, Atlassian, Apple HIG, Vercel web-interface-guidelines (links inline). Tokens live in `gallery/styles.css`; see [conventions](conventions.md).

## 1. Core rule

**Every element is backed by a real field, state, permission or action in the product. Otherwise delete it.**

- Showing something signals importance, and each extra item dilutes the others ([NN/g progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/), [heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)).
- Ask only for data you use ([GOV.UK question pages](https://design-system.service.gov.uk/patterns/question-pages/)).
- When a count or badge has no data, hide it; never invent one ([Primer degraded experiences](https://primer.style/product/ui-patterns/degraded-experiences/)).

Example: single-account app, no email verification. The profile panel shows the **name only**. No email row, no "verified" badge, no "resend" ([GOV.UK](https://design-system.service.gov.uk/patterns/confirm-an-email-address/)).

**Should this element exist?** Ask in order:
1. Does a stored field, state or permission exist that it shows or changes? No: delete.
2. Can the user act on it, or does it change their next decision? No: delete. Status badges only for values that can change.
3. Is it needed in the first step of the task? No: move behind one disclosure level.
4. Is it already on screen (repeated title, duplicate nav)? Yes: delete the duplicate.
5. Does it differ per role, plan or first-use vs returning? Yes: build each variant.
6. Is it a secondary feature that can fail? Yes: degrade or hide it; never block the primary task.

## 2. Derive from the flow

Before drawing anything, write down:
1. **User**: who, and what they already know.
2. **Jobs**: the 1-3 tasks they come to do. One is primary.
3. **Data**: the fields each job reads or writes.
4. **States**: first use, empty, loading, error, partial/degraded, populated, permission-denied.
5. **Permissions**: which roles see or change what.
6. **Then elements**: each maps to a row above. Anything unmapped is removed.

## 3. Shells and page anatomy

Two shells only.

| Shell | Use | Structure |
| --- | --- | --- |
| Marketing | Public pages | Floating nav (logo, links, one primary action), centered content `max-w-6xl px-6`, quiet footer |
| App | Signed-in product | Sidebar (grouped, 16px icon + 14px label), inset rounded panel, sticky 56px header, content `mx-auto max-w-7xl px-3 py-10` |

Page anatomy, top to bottom, no variants:
1. **Title** once (in-app `text-2xl font-semibold`). Never repeated in header and body.
2. **One muted sentence** describing the page, ending with a period.
3. Optional page-level banner, only for system-critical news.
4. **Content**.
5. **One primary action** per view. Forms: one save button, left-aligned, always enabled. Dialogs: bottom right, cancel to its left ([Primer saving](https://primer.style/product/ui-patterns/saving/), [GOV.UK button](https://design-system.service.gov.uk/components/button/)).

Content is never full-bleed except a hero. Keep primary content ahead of chrome.

## 4. Decision trees

**List, card or table** ([NN/g cards](https://www.nngroup.com/articles/cards-component/))
1. Compare or find one item: list or table with fixed column positions.
2. Homogeneous items, several attributes: table on desktop, rows on mobile.
3. Heterogeneous summaries that link to detail: cards.
4. Images only: plain grid, no card chrome.
5. Never nest cards. Border or shadow, not both heavy.
6. Empty: the empty state replaces the table, headers included.

**Confirm or undo** ([NN/g confirmation](https://www.nngroup.com/articles/confirmation-dialog/))
1. Reversible: act now and offer undo in a toast. No dialog.
2. Irreversible, low impact: one dialog naming the object, with verb buttons ("Delete file" / "Keep file"). No default on the destructive button; Esc cancels.
3. Irreversible, high impact: dialog and type the resource name.
4. Routine and repeated: offer to stop asking.

**Loading** ([Primer loading](https://primer.style/product/ui-patterns/loading/))
1. Under 1 s: nothing.
2. 1-3 s: spinner next to the content.
3. 3-10 s: determinate progress. Over 10 s: determinate plus background task.
4. Large areas: skeleton, no layout shift, one indicator per cluster. Use `role="status"` and `aria-busy`.

**Messages** ([Atlassian messages](https://atlassian.design/foundations/content/designing-messages/))
- System-critical: banner at page top.
- Low-interaction confirmation: toast.
- About one field or section: inline message beside it.
- Needs a decision: modal, sparingly.
- No data: empty state.

**Disclosure** ([NN/g](https://www.nngroup.com/articles/progressive-disclosure/))
1. Most users need it: show.
2. Some users need it: one level, with a clear label.
3. Independent steps: separate pages. Interdependent fields: one screen.
4. Never more than 2 levels.

**Disabled controls**: remove a non-critical one. A critical one stays focusable and says why. Dependent selects stay visible with "Select X first".

## 5. States

Every data view specifies all of these.

| State | Rule |
| --- | --- |
| Empty, first use | Heading as a positive statement, 1-2 sentences naming the next step, **one** CTA. Not repeating the heading. |
| Empty, no results | Say what was searched; offer to clear filters. |
| Empty, cleared | Short confirmation; offer the next step. |
| Loading | Per the loading tree. |
| Error | Say what happened and how to fix it, next to the problem. No codes, jokes or blame. |
| Degraded | If the user has data, never show generic empty. Explain what is unavailable or drop the whole section. |
| Permission | Say what is restricted and who can grant access. |

Zero is printed as `0`, never blank. Empty states never mention other areas of the app ([Carbon](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states), [Atlassian](https://atlassian.design/foundations/content/designing-messages/empty-state)).

## 6. Copy

- **Sentence case** everywhere: titles, buttons, labels, menus.
- **Exact numbers**: "615 questions", never "600+". Numerals for counts, tabular numbers, `…` not `...`.
- **Verbs on buttons**, 1-3 words, naming the action: "Save profile", "Delete file". Never "OK", "Yes", "Click here", "Done".
- One term per concept across the product.
- Plain language, short sentences, no jargon or idioms. No "we", "oops", "We're having trouble". Say "Unable to load content".
- Placeholder people and logos are marked `<NAME>`; no invented testimonials.
- Mark optional fields "(optional)", not asterisks.
- No filler: no eyebrow kickers, hype taglines, section numbers.

## 7. Icons

- lucide only. 16px (`size-4`) beside a label; 12px only for chevrons and small badges.
- A text label always accompanies an icon, especially in navigation ([NN/g icons](https://www.nngroup.com/articles/icon-usability/)). If choosing the icon takes over 5 seconds, use text.
- No emoji as icons. Reuse an existing icon instead of a near-duplicate.
- Chevron = expand, kebab = menu, ellipsis = truncation.
- Status: info blue, success green, warning amber, danger red, from `--info`, `--success`, `--warning`, `--danger`.

## 8. Motion

- Library: `motion` (`motion/react`). No gsap, no lenis in product UI.
- Purpose only: feedback, orientation, status. Skip frequent interactions. Always interruptible, never the only channel ([NN/g duration](https://www.nngroup.com/articles/animation-duration/), [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/motion)).
- Tokens: `duration-fast` 150ms (hover, press), `duration-base` 200ms (default, menus), `duration-slow` 500ms (one flourish on the primary CTA at most). Easing `ease-out`. Enter slightly longer than exit.
- Animate `transform` and `opacity` only. Never `transition-all`. Honour `prefers-reduced-motion`.
- Rest `shadow-sm`, hover `shadow-md`.

## 9. Tokens

Use tokens, never literals ([conventions](conventions.md)).
- Colour: `--brand` (accent for actions, one per screen), shadcn neutrals, status `--success`/`--warning`/`--danger`/`--info` with `-foreground` and `-muted`. No hex, rgb or hsl.
- Radius: `rounded-sm` 8, `-md` 10, `-lg` 14, `-xl` 16, `-2xl` 24. No `rounded-[..]`.
- Type: UI `text-sm` 14, body `text-base` 16, in-app h1 `text-2xl`, marketing display 36-60. No `text-[Npx]`.

## 10. Anti-slop checklist

Run on every page and report counts. Failures must be 0.

| # | Check |
| --- | --- |
| A1 | No filler stats, fake KPIs or charts with invented numbers; every metric is a real field the user can act on |
| A2 | No invented testimonials, logos, names or avatars |
| A3 | No decorative buttons or dead controls; remove, don't disable |
| A4 | No redundant labels or copy (title repeated; label, placeholder and helper saying the same) |
| A5 | No icon soup: one icon set, no emoji, icons only where they aid, text with every icon |
| A6 | At most one gradient per screen; neutral shadows; border or shadow |
| A7 | No status badge on a value that never changes |
| A8 | No nested cards; no left-accent "fingernail" cards |
| A9 | No eyebrow kickers, section numbers or hype taglines |
| A10 | No motion without purpose; durations use tokens, at most 300ms except one 500ms CTA flourish |
| A11 | Exactly one primary action per view; no vague verbs |
| A12 | Empty, loading and error states exist (plus permission where relevant) |
| A13 | No off-scale spacing, colour or radius; one accent |
| A14 | No disabled primary buttons |
| A15 | No UI for states that cannot occur |
| A16 | No `transition-all`; reduced motion handled; `tabular-nums` on figures; `…` not `...` |
| A17 | No "Oops!", "We're having trouble", error codes or jokes |

Grounding: [Vercel guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md), [frontend-slop-guard](https://github.com/airtaxi/frontend-slop-guard). Some items are taste, not evidence; they apply to product UI, not brand copies.

## 11. Consistency rules

Adapted from the practicesat audit.
1. Two shells: marketing and app. Every signed-in route uses the app shell.
2. The primary action is always reachable: one in the marketing nav, one in the app header.
3. Page = title + one muted sentence + content in a centered container.
4. One neutral palette plus one accent (`--brand`). Status colours only for meaning.
5. One radius family and shadows `shadow-sm` to `shadow-md`.
6. One sans (Geist). 14px UI, 16px body, 24px in-app h1. Weight carries hierarchy (500/600), not colour.
7. Empty states always teach; zero is printed.
8. Lists are muted two-line items with a right-aligned count; panels are bordered cards.
9. lucide 16px at the left of labels.
10. Motion is small and fast: 150-200ms ease-out, no page transitions.
11. Controls cascade: dependent controls stay visible with a hint, and action labels reflect counts ("Apply filters (3)").
12. Copy is short, exact, sentence case, verb buttons, no jargon.

Practicesat itself breaks these: 4 header variants, 3 empty-state styles, hard-coded blue, mixed radii. Don't copy those.

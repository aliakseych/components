---
name: build-page
description: Use before building any page or screen (app or marketing) from library parts; guides brief, states, kit blocks, copy and self-review. Not for a single new component.
---

# Build a page

Read `docs/product-ui.md` first. It is the rulebook; this skill is the order of work. Skip product rules only for marketing copies flagged `"brandCopy": true`.

1. **Product brief.** Write down: the user, 1-3 jobs (one primary), the fields each job reads or writes, the roles and permissions. If you cannot name a field behind an element, the element is out (rulebook section 1).
2. **Shell.** Pick marketing or app shell. Page = title + one muted sentence + content + one primary action.
3. **States inventory.** For each data view list empty (first use, no results), loading, error, degraded and permission states, and the exact copy for each.
4. **Pick kit blocks.** Search `catalog/index.json` for category `kit` first (use `find-component`), then other categories. Skip `deprecated` entries and follow their `replacedBy`. Choose by decision trees (list/card/table, messages, disclosure). Install with `use-component`.
5. **Copy.** Sentence case, exact numbers, verb buttons, no filler. Real data only; placeholders as `<NAME>`.
6. **Build.** Tokens only (`--brand`, status tokens, radius scale, `text-sm`/`text-2xl`), lucide `size-4`, `motion/react` with duration tokens.
7. **Self-review.** Run the A1-A17 checklist in the rulebook and report counts. Render at 375px and 1280px, view the screenshots, and check every state from step 3. Report anything not exercised.

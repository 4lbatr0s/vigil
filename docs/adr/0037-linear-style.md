# ADR-0037: Linear-style interface

## Status
Accepted (2026-11-28, chosen by the owner). It supersedes the visual decisions of ADR-0035 (warm paper, serif) and decision 4 of ADR-0029. Every other decision of ADR-0029 stays: Bits UI for behaviour, tokens only, `$lib/ui` as the one component home, the lint rules, amber for agent life only, flat by default.

## Context
The owner chose one shared visual standard for their apps, in the style of Linear (linear.app), and tested it first on the ops dashboard (ops.mountain42.dev). The standard was measured on linear.app on 2026-11-28 and is kept outside this repo as the `linear-style` skill (`~/.claude/skills/linear-style/`: `tokens.css`, `DESIGN.md`, `research.md`). It is a calm, dense, keyboard-first interface: neutral surfaces, four text levels, Inter at a 13px UI size, one accent per app, 100/150/250 ms motion. Each app keeps its own accent.

## Decision
1. **Surfaces and ink:** the measured neutrals of the standard, light and dark (`--paper` = page, `--paper-sunk` = sidebar and panels, `--paper-float` = menus and dialogs; `--text`, `--text-2`, `--text-3`). The neutrals carry almost no hue.
2. **Accent:** Vigil's accent is its existing blue (`oklch(55% 0.16 255)`, previously only the focus colour). It marks the primary action, selection, focus and links. Amber stays reserved for agent activity.
3. **Primary action:** an accent fill with white text (was: the ink colour).
4. **Type:** Inter (variable, with optical sizes, self-hosted, OFL) for everything, including the learner's words. Titles render in Inter's display cut through `font-variation-settings: "opsz" auto`. UI text 13px, reading text 15/24 at the same 66ch measure, section headings 16/24, page titles 24/32. Weights 400, 510, 590.
5. **Sizes:** controls 28px (24 small), list rows 44px, navigation rows 28px; icons 14px in rows and navigation, 16px in panels. Touch targets stay 40px on coarse pointers.
6. **Shape and depth:** radius 6 (controls), 8 (surfaces), 12 (floating). Shadows only on floating layers, as measured.
7. **Motion:** 100 ms (hover, press), 150 ms (highlight fade), 250 ms (panels, menus, dialogs), ease-out curves.

## Consequences
- `tokens.css`, `DESIGN.md`, `docs/design/ui-rules.md` (motion values, icon sizes, primary colour) and the `vigil-ui-build` and `vigil-ui-review` skills change with this ADR. Components keep using role names.
- The serif and the warm paper of ADR-0035 are gone. Notes read in Inter at 15/24, which is denser than the 17/28 serif.
- Inter adds a font file (about 73 KB, loaded once and cached). It is not part of the JavaScript first-load budget.
- The legacy tokens in `app.css` (graph and canvas colours) are checked against the new surfaces but otherwise unchanged.

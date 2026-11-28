---
name: Vigil
description: A calm, dense, keyboard-first notes app in the Linear style, where the writing is the interface and agents stay in the margin.
colors:
  paper: "#ffffff"
  paper-dark: "#08090a"
  paper-sunk: "#f8f8f8"
  paper-sunk-dark: "#0f1011"
  text: "#282a30"
  text-dark: "#f7f8f8"
  accent: "#1467c2"
  agent: "#945a00"
  agent-dark: "#e8ab3e"
  danger: "#b02b27"
  focus: "#2171cc"
typography:
  title:
    fontFamily: "Inter Variable, Inter, -apple-system, Segoe UI, sans-serif"
    fontSize: "24px"
    fontWeight: 590
    lineHeight: "32px"
    letterSpacing: "-0.012em"
  heading:
    fontFamily: "Inter Variable"
    fontSize: "16px"
    fontWeight: 590
    lineHeight: "24px"
  body:
    fontFamily: "Inter Variable"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "24px"
  ui:
    fontFamily: "Inter Variable"
    fontSize: "13px"
    fontWeight: 510
    lineHeight: "20px"
  meta:
    fontFamily: "Inter Variable"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "16px"
rounded:
  control: "6px"
  surface: "8px"
  float: "12px"
  pill: "999px"
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s6: "24px"
  s8: "32px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    height: "28px"
    padding: "0 12px"
  button-quiet:
    backgroundColor: "color-mix(text 4%, transparent)"
    border: "1px {line}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    height: "28px"
    padding: "0 12px"
  row:
    rounded: "{rounded.control}"
    height: "44px"
    padding: "8px 12px"
  nav-row:
    height: "28px"
    padding: "0 8px"
---

# Design System: Vigil

The values above are a summary. `apps/web/src/lib/styles/tokens.css` is the source of truth, and the `/design` page (dev server, `/design`) shows every token and component.

## Overview

**Creative North Star: "The Margin"**

Vigil is a page with a margin. The learner's writing is the whole interface; the agents work in the margin and only reach into the page when they have something to ask. Nothing is boxed to look important. Hierarchy comes from type size, weight and three steps of ink, and from space.

The look follows the Linear style (ADR-0037, measured on linear.app on 2026-11-28): calm, dense and keyboard-first. Surfaces are neutral greys with almost no hue, near-white in light and near-black in dark. Everything is set in Inter at a 13 px interface size; notes read at 15/24. Vigil's blue is the one accent. The look stays plain so the learner's own words carry it.

**Key Characteristics:**
- One surface plus whitespace; hairlines separate the sidebar, the top bar and the note list from the page. Text fields and quiet buttons have a 1 px border.
- Selection and hover are soft ink-tinted fills, never outlines.
- One primary action per screen, in the accent blue. Everything else is quiet or in a menu.
- Amber means an agent did or is waiting to do something. It is never decoration.
- Flat by default. Only menus, popovers and dialogs float.

## Colors

Neutral greys, one blue accent, and amber for agents.

### Primary
- **Ink** (`--text`): body text and active states. Three steps: `--text`, `--text-2` (secondary), `--text-3` (hints, times).
- **Accent** (`--accent`, Vigil's blue): the primary button fill, selection, focus. `--accent-ink` for links and accent text.

### Secondary
- **Agent amber** (`--agent`): authorship marks ("written by morning-digest"), a pending approval badge, the landed-note wash.

### Neutral
- **Paper** (`--paper`, white; near-black in dark), **Sunk** (`--paper-sunk`, the sidebar), **Float** (`--paper-float`, menus and dialogs).
- **Fills** (`--fill-hover`, `--fill-selected`, `--fill-pressed`) and **Lines** (`--line-soft`, `--line`) are mixes of ink, so they work on every surface.
- **Danger** (`--danger`), **Good** (`--good`), **Focus** (`--focus`, the ring and text selection).

### Named Rules
**The Amber Rule.** Amber appears only where an agent acts. If a screen has amber and no agent, remove it.
**The One Voice Rule.** Light and dark are one declaration each (`light-dark()`); never write a second palette. High contrast (`data-contrast="high"`, Settings > Appearance) overrides only the ink steps and lines.

## Typography

**Family:** Inter Variable for everything (`--font-prose` and `--font-ui` are the same face), self-hosted from `static/fonts` (OFL), with optical sizes on and the `cv01` and `ss03` features. System mono for code (`--font-code`).

**Character:** neutral, compact and exact. Weights 400, 510 and 590; nothing heavier.

### Hierarchy
- **Title** (590, 24/32, tracking -0.012em): the note title, page headings. 20/28 on phones.
- **Heading** (590, 16/24): section headings, dialog titles.
- **Body** (400, 15/24): note text; keep to `--measure` (66ch). Settings offers 14, 15 or 17 px.
- **UI** (510, 13/20, tracking -0.01em): buttons, labels, rows.
- **Meta** (400, 12/16): times, counts, hints, footers.

### Named Rules
**The No-Shout Rule.** No uppercase labels and no letter-spaced eyebrows. Sentence case everywhere.

## Layout

A left navigation (labelled from 1200 px, icons from 640 px, a drawer below), a note list pane of 280 px, and the page. Content width is capped (`--page-max` 880 px for pages, `--measure` for reading). Spacing is a 4 px grid (`--s-1` to `--s-16`). Touch targets grow to 40 px on coarse pointers. Below 1024 px the note list becomes a slide-over.

## Elevation & Depth

Flat by default; depth is a small step in lightness (`--paper-sunk`, `--paper`, `--paper-float`). Only floating layers cast shadow.

### Shadow Vocabulary
- **Float** (`--elev-float`): menus, popovers, tooltips.
- **Overlay** (`--elev-overlay`): dialogs, with a `--scrim` behind.

### Named Rules
**The Flat-By-Default Rule.** A surface at rest has no shadow and no border.

## Shapes

Small radii: 6 px controls, 8 px surfaces, 12 px floating layers, pill for badges and switches. No other radius.

## Components

### Buttons
- **Primary:** accent fill, white text, 6 px radius, 28 px high. One per screen.
- **Quiet** (default): a 4% ink tint with a 1 px border. **Ghost:** no fill until hover. **Danger:** danger-coloured text, tinted on hover.
- **Icon button:** 28 px square, tooltip required (`label`).

### Fields
- A soft fill with a 1 px border; on focus a 1 px focus-colour edge and a 3 px wash. Label above, hint or error below.

### Rows
- 44 px high, two lines at most: title and time, then a snippet. Selected is a soft fill. Pin and other row actions appear on hover or focus.

### Menus, dialogs, tooltips
- Built on Bits UI for focus and keyboard. Menus hold secondary and destructive actions (destructive last, after a separator). Dialog titles are short noun phrases; the primary button is a verb ("Delete note").

### View switch
- `ViewSwitch`: two to four links that look like tabs, for views on their own pages (List, Graph, Boards). The current view is a raised paper chip on a sunk track. Use `Tabs` when the views share one page.

### Navigation
- 28 px text rows with a 16 px Lucide icon, no gaps between rows; active is a soft fill. Counts use `Badge`; the approvals count is amber.
- Four places by what the learner does (Today, Notes, Study, Ask), then Helpers and Settings at the bottom. A page without its own link lights up the place it belongs to.

## Do's and Don'ts

### Do:
- **Do** compose every screen from `$lib/ui` and tokens; add missing pieces to `ui/` and `/design` first.
- **Do** make hierarchy with type size, weight and ink steps.
- **Do** keep copy to one short sentence; name the action on the button.

### Don't:
- **Don't** outline things to group them; use space.
- **Don't** use gradients, glows, blur, accent stripes on a card edge, uppercase labels, or bounce easing.
- **Don't** put amber on anything an agent did not do.
- **Don't** show a global banner for a state only some screens need.

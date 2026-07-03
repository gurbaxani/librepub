# Design

## Palette

### Strategy

**Committed** — one saturated color (deep olive) carries 30–60% of the surface. It anchors navigation, primary actions, key UI chrome. Content areas (reading surfaces, book listings) stay in the neutral palette for clarity and focus.

### Mood

> A well-curated independent bookstore at golden hour — olive wood shelves, warm paper, serious typography, and the quiet confidence of a place that has always been here.

### Light Mode

| Role      | OKLCH                              | Usage                                                  |
| --------- | ---------------------------------- | ------------------------------------------------------ |
| `--bg`    | `oklch(1.000 0.000 0)`            | Page background — pure white                           |
| `--surface` | `oklch(0.965 0.008 110)`        | Cards, panels, raised sections                         |
| `--primary` | `oklch(0.450 0.140 110)`       | Navigation, primary buttons, branding chrome           |
| `--ink`   | `oklch(0.100 0.008 110)`          | Body text — near-black with a whisper of olive         |
| `--accent` | `oklch(0.720 0.130 45)`         | Links, badges, status pills, call-to-action highlights |
| `--muted` | `oklch(0.460 0.005 110)`          | Secondary text, labels, metadata                       |
| `--line`  | `oklch(0.880 0.006 110)`          | Borders, dividers, rules                               |

### Dark Mode

| Role      | OKLCH                              | Usage                                                  |
| --------- | ---------------------------------- | ------------------------------------------------------ |
| `--bg`    | `oklch(0.060 0.000 0)`            | Page background — near-black, OLED-friendly            |
| `--surface` | `oklch(0.120 0.010 110)`        | Cards, panels, raised sections                         |
| `--primary` | `oklch(0.650 0.110 110)`       | Navigation, primary buttons, branding chrome           |
| `--ink`   | `oklch(0.920 0.006 110)`          | Body text — near-white with a whisper of olive         |
| `--accent` | `oklch(0.780 0.120 45)`         | Links, badges, status pills, CTA highlights            |
| `--muted` | `oklch(0.580 0.004 110)`          | Secondary text, labels, metadata                       |
| `--line`  | `oklch(0.200 0.008 110)`          | Borders, dividers, rules                               |

### OLED Variant

Dark mode base color should switch to literal black on OLED displays:

```css
@media (prefers-color-scheme: dark) and (dynamic-range: high) {
  :root { --bg: oklch(0.000 0.000 0); }
}
```

Or expose an `.oled` class toggle for users who explicitly enable it.

### Text-on-color fills

Primary and accent are both mid-luminance saturated colors. All text on filled primary/accent backgrounds uses **white** (`--bg` in dark mode or a dedicated `--on-primary` / `--on-accent` token at `oklch(0.950 0.000 0)`).

---

## Typography

### Strategy

One versatile family, with **user-toggleable typefaces** that persist across sessions. The reader chooses what's most comfortable — no cognitive overhead from switching between multiple font stacks on different surfaces.

### Stack

| Typeface              | Role                      | Source                          |
| --------------------- | ------------------------- | ------------------------------- |
| **Source Serif 4**    | Default body + headings   | Google Fonts (serif)            |
| **Source Sans 3**     | Alternate UI / body       | Google Fonts (sans-serif)       |
| **Atkinson Hyperlegible** | Accessibility toggle  | Google Fonts (hyperlegible)     |

**Why these three**: They share a common DNA — all from the Source / Latinotype / Adobe lineage — so switching between them feels like adjusting weight, not relearning a layout. Atkinson Hyperlegible is purpose-built for low-vision readers and e-ink clarity.

### User preference toggle

Persist the reader's choice:

```ts
type ReadingFont = 'serif' | 'sans' | 'atkinson';
```

Store in `localStorage` / PocketBase user profile. Apply via a `data-font` attribute on `<html>`:

```css
[data-font="serif"]    { --font-body: 'Source Serif 4', serif; }
[data-font="sans"]     { --font-body: 'Source Sans 3', sans-serif; }
[data-font="atkinson"] { --font-body: 'Atkinson Hyperlegible', sans-serif; }
```

Headings and UI text use the same family as body (one-family discipline), distinguished by weight and size.

### Sizes

| Token          | Value                       | Usage                           |
| -------------- | --------------------------- | ------------------------------- |
| `--text-xs`    | `clamp(0.75rem, …)`         | Captions, metadata              |
| `--text-sm`    | `clamp(0.875rem, …)`        | Labels, secondary UI            |
| `--text-base`  | `clamp(1rem, …)`            | Body text, paragraphs           |
| `--text-lg`    | `clamp(1.125rem, …)`        | Enlarged body, article excerpts |
| `--text-xl`    | `clamp(1.25rem, …)`         | Subheadings                     |
| `--text-2xl`   | `clamp(1.5rem, …)`          | Section headings                |
| `--text-3xl`   | `clamp(1.875rem, …)`        | Page headings                   |
| `--text-4xl`   | `clamp(2.25rem, 4vw, 3rem)` | Display / hero headings         |

### Reading surface

| Rule                       | Value                      |
| -------------------------- | -------------------------- |
| Max line length            | `65ch` (body), `45ch` (tight) |
| Line height (body)         | `1.6`                      |
| Line height (headings)     | `1.15` – `1.3`             |
| Paragraph spacing          | `1em`                      |
| Font weight (body)         | `400`                      |
| Font weight (headings)     | `600` – `700`              |
| `text-wrap` (h1–h3)        | `balance`                  |
| `text-wrap` (prose)        | `pretty`                   |

---

## Motion

**Zero animations. Zero motion. No exceptions.**

Every transition, hover effect, scroll reaction, and page load animation is excluded by design. The platform must work on e-ink displays with sub-1Hz refresh rates, on low-end mobile devices, and in grayscale reading mode — where motion either fails, flickers, or adds zero value.

Beauty comes from:
- **Color** — the olive primary and amber accent do the expressive work
- **Typography** — weight, size, spacing, and rhythm provide hierarchy
- **Layout** — spacing, alignment, and contrast between sections create flow
- **Instant loading** — the fastest interaction is the one that feels immediate

No `transition`, `animation`, `@keyframes`, or scroll-driven effects anywhere in the codebase. No parallax, no reveals, no loading spinners replaced by skeleton screens (use static skeleton markup instead).

---

## Layout

### Breakpoints

| Name        | Min width | Target                         |
| ----------- | --------- | ------------------------------ |
| `sm`        | 640px     | Large phone                    |
| `md`        | 768px     | Tablet                         |
| `lg`        | 1024px    | Desktop                        |
| `xl`        | 1280px    | Wide desktop                   |
| `2xl`       | 1536px    | Ultra-wide reader              |

### Reading surface (book / article view)

- Centered single column
- Max width: `40rem` (640px) / `36rem` (576px) on very wide screens to preserve readable line length
- Padding: `clamp(1rem, 5vw, 3rem)` on each side
- No sidebar, no floating widgets, no persistent share bars during reading
- Pagination: simple previous / next links, no infinite scroll

### Marketplace / discovery

- Responsive grid: `repeat(auto-fill, minmax(160px, 1fr))` on narrow, `repeat(auto-fill, minmax(220px, 1fr))` on wide
- Cards are flat (no shadow, no border-radius > 8px) — they use the `--surface` token and a thin `1px solid var(--line)` border

### Spacing scale

```css
--space-1: 0.25rem;
--space-2: 0.5rem;
--space-3: 0.75rem;
--space-4: 1rem;
--space-6: 1.5rem;
--space-8: 2rem;
--space-12: 3rem;
--space-16: 4rem;
--space-24: 6rem;
```

Section spacing varies: `--space-12` between sections, `--space-16` before major headings, `--space-6` between related elements.

---

## Accessibility

- WCAG AA minimum on all surfaces (AAA on reading surfaces where feasible)
- Type toggle (serif / sans / Atkinson Hyperlegible) persisted per user
- All color information paired with textual or iconographic alternatives
- No information conveyed through color alone
- Focus indicators: `2px solid var(--accent)` with `outline-offset: 2px`
- Reduced motion is the default — no animation to turn off
- All interactive elements are reachable and operable via keyboard
- Screen reader support: semantic `<nav>`, `<main>`, `<article>`, `<section>` landmarks, proper ARIA labels on icon-only controls

---

## Component direction (brief)

| Component       | Direction                                               |
| --------------- | ------------------------------------------------------- |
| Primary button  | Filled `--primary` bg, white text, 8px radius, no shadow |
| Secondary btn   | Outlined `1px solid var(--primary)`, transparent bg      |
| Ghost btn       | Text only, hover uses `var(--surface)` bg                |
| Cards           | `var(--surface)` bg, thin `var(--line)` border, 8px radius |
| Inputs          | `var(--bg)` bg, `var(--line)` border, focus ring `var(--primary)` |
| Nav             | `var(--primary)` bg in light, `var(--surface)` bg in dark |
| Badges          | Filled `var(--accent)` bg, white text, 4px radius, small |
| Links           | `var(--accent)` color, no underline by default, underline on hover |

---

## Implementation notes

### CSS Variables

Root variables should be defined using `@property` or plain `--` custom properties in `:root` and `@media (prefers-color-scheme: dark)`:

```css
:root {
  --bg: oklch(1.000 0 0);
  --surface: oklch(0.965 0.008 110);
  --primary: oklch(0.450 0.140 110);
  --ink: oklch(0.100 0.008 110);
  --accent: oklch(0.720 0.130 45);
  --muted: oklch(0.460 0.005 110);
  --line: oklch(0.880 0.006 110);
  --font-body: 'Source Serif 4', serif;
  --font-size: clamp(1rem, 0.5vw + 0.875rem, 1.125rem);
}
```

### Tailwind CSS v4

With Tailwind v4, use `@theme` in the CSS entry point to register custom tokens:

```css
@import "tailwindcss";

@theme {
  --color-bg: oklch(1.000 0 0);
  --color-surface: oklch(0.965 0.008 110);
  --color-primary: oklch(0.450 0.140 110);
  --color-ink: oklch(0.100 0.008 110);
  --color-accent: oklch(0.720 0.130 45);
  --color-muted: oklch(0.460 0.005 110);
  --color-line: oklch(0.880 0.006 110);
  --font-body: 'Source Serif 4', serif;
}
```

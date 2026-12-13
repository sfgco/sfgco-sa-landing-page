# SFGCO TECH — brand identity, as implemented

Source: the Claude Design canvas “SFGCO TECH — Brand Identity”. This file records how
the brand is encoded in this codebase.

## Company

|                          |                                                                   |
| ------------------------ | ----------------------------------------------------------------- |
| English name             | SFGCO TECH — Technology Company                                   |
| Arabic name              | شركة إس إف جي سي أو تيك (short: إس إف جي سي أو تيك)               |
| Arabic tagline           | حلول تقنية                                                        |
| Brand line (EN)          | We build dependable technology for businesses across the Kingdom. |
| Address (EN)             | Al Sahil, Hajr District, Dhahran, Saudi Arabia                    |
| Address (AR)             | الساحل، حي هجر، الظهران، المملكة العربية السعودية                 |
| Phone                    | +966 55 593 0749                                                  |
| C.R. No. · السجل التجاري | 7054825109                                                        |
| VAT No. · الرقم الضريبي  | 314911944700003                                                   |

Code: `src/lib/brand.ts` → `COMPANY`.

## Colours

Defined as Tailwind v4 `@theme` tokens in `src/styles/index.css`. The default palette is
reset (`--color-*: initial`) so these are the only colours available as utilities.

| Token    | Name         | Hex       | Use                                                              |
| -------- | ------------ | --------- | ---------------------------------------------------------------- |
| `navy`   | Gulf Navy    | `#0B1F3A` | Headings, dark sections, footer, logo mark background            |
| `signal` | Signal Teal  | `#0FA3B1` | The “spark”: lines, nodes, highlights, focus rings, CTAs on dark |
| `deep`   | Deep Teal    | `#0A6E78` | **All** teal text on light backgrounds                           |
| `sand`   | Dhahran Sand | `#F3F0E8` | Soft section backgrounds, cards                                  |
| `slate`  | Slate        | `#5B6573` | Secondary text, captions, borders                                |
| `white`  |              | `#FFFFFF` | Main background                                                  |

Proportion: mostly white and sand, anchored by navy; Signal Teal used sparingly.

Contrast (WCAG 2.x, computed):

| Pair                 | Ratio    | Use                                             |
| -------------------- | -------- | ----------------------------------------------- |
| navy on white        | 16.5 : 1 | body headings                                   |
| navy on sand         | 14.4 : 1 | cards                                           |
| deep on white        | 6.0 : 1  | eyebrows, links, errors (AA)                    |
| deep on sand         | 5.3 : 1  | (AA)                                            |
| slate on white       | 5.9 : 1  | secondary text (AA)                             |
| slate on sand        | 5.2 : 1  | (AA)                                            |
| white on navy        | 16.5 : 1 | dark sections                                   |
| white @ 75 % on navy | ≈ 9 : 1  | secondary text on navy                          |
| signal on navy       | 5.4 : 1  | eyebrows / labels on navy (AA)                  |
| navy on signal       | 5.4 : 1  | step numbers (AA)                               |
| signal on white      | 3.0 : 1  | **never used for text** — decorative lines only |

## Typography

Self-hosted with `@fontsource` (`font-display: swap`), imported in `src/styles/index.css`.

| Family               | Weights       | Role                                      |
| -------------------- | ------------- | ----------------------------------------- |
| Space Grotesk        | 500, 700      | Headlines (EN), wordmark, display numbers |
| Inter                | 400, 500, 600 | English body, UI, forms                   |
| IBM Plex Sans Arabic | 400, 500, 700 | All Arabic text, headings and body        |

Font stacks switch on `<html lang>`: `--ff-body` / `--ff-heading` are redefined under
`:root:lang(ar)`. The utility `font-latin` pins Space Grotesk for Latin pieces inside
Arabic pages (wordmark, phone, C.R./VAT numbers, step numbers).

## Logo

`src/components/logo/Logo.tsx`, geometry in `src/components/logo/geometry.ts` (`MARK`).

- **Mark**: Gulf Navy rounded square, corner radius 22 % of its width. Inside, an “S”
  drawn as a circuit trace in Signal Teal (thick stroke, round caps): node top-right →
  left along the top → down the left side to the middle → right across the middle → down
  the right side → left along the bottom → node bottom-left. Nodes are white rings with a
  navy centre. Meaning: input → output.
- **Wordmark**: “SFGCO” in Gulf Navy + “TECH” in Deep Teal, Space Grotesk Bold. Optional
  subline “TECHNOLOGY COMPANY” in Slate with wide tracking; optional Arabic line
  إس إف جي سي أو تيك.
- **Variants** (`variant` prop): `horizontal` (header), `stacked`, `mark`.
- **Tones** (`tone` prop): `default` (on white/sand), `reversed` (white square, Signal
  Teal S, navy-ringed nodes; “SFGCO” white, “TECH” Signal Teal), `mono` (black).
- **Rules** encoded in the component: clear space = ¼ of the mark width on every side
  (applied as padding); below 32 px the nodes are dropped and the trace thickens
  (`MARK.compactBelowPx`, `MARK.strokeCompact`); minimum 24 px for the mark and 120 px
  for the horizontal lockup (`MARK.minMarkPx`, `MARK.minHorizontalPx`). Never stretch,
  recolour, rotate, or add effects.
- Generated assets (`pnpm icons`): `public/favicon.svg`, `public/apple-touch-icon.png`
  (180 px), `public/og-image.png` (1200 × 630, navy background, reversed logo).

## Motifs

- **Divider** (`src/components/Divider.tsx`): thin navy rule with a short Signal Teal
  segment at its start (right in RTL, left in LTR). `tone="dark"` for navy sections.
- **Watermark** (`src/components/Watermark.tsx`): large faint “S” trace, navy at 5 %
  opacity, used once behind the hero on the end side.
- **Footer**: Gulf Navy band with a 4 px Signal Teal bottom border; C.R., VAT and phone
  with bilingual labels (“C.R. No. · السجل التجاري”), address in both languages.
- **Process section**: four steps on one Signal Teal trace; the first and last steps are
  ring nodes labelled Input / Output, echoing the logo.
- **Feel**: calm, precise, corporate-tech. Generous whitespace, no gradients, no stock
  photos; motion limited to colour transitions and respects `prefers-reduced-motion`.

## Focus & interaction

Every focusable element shows a 3 px Signal Teal outline (`:focus-visible`). Buttons:
`primary` (navy → deep on hover), `secondary` (outlined navy), `onDark` (Signal Teal with
navy text), `ghostOnDark`.

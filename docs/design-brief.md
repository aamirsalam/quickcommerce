# Kora design brief (phase 1)

Sources: ui-ux-pro-max (style: Minimalism & Swiss, low variance, subtle motion, spacious), hallmark floor rules, frontend-design plan review. Placeholder brand until the client's arrives.

## Point of view
A quiet shop window for independent Indian makers and sellers. The products sit on large, softly tinted stages, like a store shelf with good light. Every product shows who sells it: that is the marketplace. Everything else stays out of the way.

**The memorable thing:** oversized product stages. One object per tile, generous space around it, seller name under every title.

## Colour (all via tokens in `app/tokens.css`)
| Token | Hex | Use |
|---|---|---|
| `--paper` | `#F7F6F3` | page background, barely warm (unbleached paper, not cream) |
| `--surface` | `#FFFFFF` | panels, forms, admin tables |
| `--stage` | `#ECEAE4` | product image tiles |
| `--ink` | `#1A1A18` | text, primary icons |
| `--ink-soft` | `#5E5D58` | secondary text (≥ 6:1 on paper) |
| `--line` | `#E1DFD8` | dividers, input borders |
| `--indigo` | `#33498A` | the one accent: primary buttons, links, focus. Indigo dye, a nod to Indian textiles |
| `--ok` / `--danger` | `#2F6B3F` / `#B3261E` | status only, always with words |

Plan review: first draft was cream + clay-brown accent. That is the stock "generated warm" look, so the accent became indigo and the paper moved towards neutral.

Dark mode: not in phase 1 (store is light by brand). Noted, not built.

## Type
- **Mukta** (Ek Type, Indian foundry), Latin + Devanagari, weights 400 and 600, self-hosted via `next/font`. One family: Devanagari product names render in the same voice.
- Scale (1.25, mobile → desktop with clamp): 14 / 16 (body) / 18 / 22 / 28 / 36 / display `clamp(2.25rem, 5.5vw, 4rem)`.
- Headings 600, line-height 1.1, letter-spacing -0.01em. Body 400, line-height 1.55, measure ≤ 68ch.
- No eyebrows, no tracked capitals, no one-word accents in headings.

## Space and shape
- 4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Container max 1200px, gutters 16px (mobile) → 32px (desktop).
- Radius: 16px stages, 999px buttons and chips, 8px inputs. Nothing nested in a card.
- No shadows except the sticky header's hairline.

## Layout
```
mobile (375)                      desktop (1280)
┌──────────────────────┐          ┌──────────────────────────────────────────┐
│ Kora        ⌕   Bag  │          │ Kora  Home Kitchen Clothing Bath   ⌕ Bag │
│ Home Kitchen Cloth…  │ chips    ├──────────────────────────────────────────┤
├──────────────────────┤          │ Headline            │  [  big stage  ]   │
│ [   big stage   ]    │          │ one sentence        │  [   object    ]   │
│ Headline             │          │ (Shop) (Sell)       │                    │
│ sentence  (Shop)     │          ├──────────────────────────────────────────┤
├──────────────────────┤          │ [cat][cat][cat][cat]   category tiles    │
│ [cat][cat] scroll →  │          ├──────────────────────────────────────────┤
├──────────────────────┤          │ New this week   4-col grid of stages     │
│ grid 2-col stages    │          ├──────────────────────────────────────────┤
│ title / seller / ₹   │          │ Meet the sellers   seller rows           │
└──────────────────────┘          └──────────────────────────────────────────┘
│ Demo: Shopper ▾      │ fixed demo bar
```
Left-aligned text throughout; centred only inside product stages.

## Components
Header (sticky, wordmark, category nav, search, bag count) · category chips (mobile) · product card (stage, title max 2 lines, seller, price) · product gallery · pincode check · quantity stepper · primary/secondary/quiet buttons · form field (label above, help, inline error) · status pill with words · admin table (stacks to cards under 720px) · demo bar.

## Motion (emil-design-eng)
transform/opacity only; `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`; 160–220ms; press scale 0.97; hover effects only under `(hover: hover) and (pointer: fine)`; reduced motion = no movement. No scroll reveals.

## Imagery
No product photos exist yet. Products use flat SVG object studies on the stage colour (`public/img/p/*.svg`), clearly stand-ins that the client's photos replace at the same paths/aspect (1:1).

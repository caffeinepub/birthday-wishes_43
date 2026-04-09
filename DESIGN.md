# Design Brief — Happy Birthday App

**Purpose:** Celebratory social gathering space for milestone birthdays. Users create birthday pages, invite guests via links, and guests post wishes without signing in.

**Tone:** Warm, festive, joyful, inclusive. Refined celebration — no kitsch.

**Differentiation:** User-uploaded sticker gallery transforms each birthday page into a unique, decorated celebration space. No two birthdays look identical.

| Element | Value |
|---------|-------|
| **Primary Font (Display)** | Fraunces (serif, warm personality) |
| **Body Font** | Figtree (friendly, readable, modern) |
| **Mono Font** | GeistMono (timestamps, structured data) |
| **Border Radius** | 12–16px (cards), 24px (buttons), 8px (inputs) |
| **Type Scale** | 2xl (heading), lg (subheading), base (body), sm (meta) |

## Color Palette

| Token | OKLCH | Usage |
|-------|-------|-------|
| **Primary** | 0.58 0.19 48 | Warm coral/orange — CTAs, accents, primary actions |
| **Secondary** | 0.78 0.12 100 | Soft golden yellow — subtle highlights, badges |
| **Accent** | 0.65 0.16 18 | Warm pink — festive highlights, hover states |
| **Background** | 0.98 0.01 70 | Off-white/cream — main canvas |
| **Card** | 0.99 0 0 | Pure white — wish cards, input fields |
| **Muted** | 0.93 0.02 70 | Subtle warm grey — alternating backgrounds, dividers |
| **Foreground** | 0.25 0.03 260 | Deep navy — body text, strong contrast |
| **Border** | 0.94 0.01 70 | Subtle warm grey — card borders, dividers |
| **Destructive** | 0.55 0.22 25 | Red-orange — delete actions |

## Structural Zones

| Zone | Surface | Treatment |
|------|---------|-----------|
| **Header** | bg-primary | Gradient (primary→accent), text-primary-foreground, no border |
| **Content Container** | bg-background | Off-white, generous padding |
| **Wish Cards** | bg-card | White, subtle shadow, rounded-lg |
| **Alternating Sections** | bg-muted | Warm grey tint, separates rhythm |
| **Sticker Gallery** | bg-background | Transparent/same, images float |
| **Input Fields** | bg-input | Subtle warm grey, rounded-md |
| **Buttons (Primary)** | bg-primary | Rounded-full, text-primary-foreground, shadow-elevated on hover |
| **Buttons (Secondary)** | bg-secondary | Rounded-full, text-secondary-foreground |
| **Footer** | bg-muted | Subtle tint, border-t |

## Spacing & Rhythm

- **Container padding:** 2rem (mobile), 4rem (desktop)
- **Card spacing:** 1.5rem vertical, 1rem horizontal
- **Gap between sections:** 2rem
- **Sticker gallery:** 3rem grid gap, centered layout
- **Wish feed:** Alternating bg-card and bg-muted/5 for visual rhythm

## Component Patterns

- **Birthday Card:** White card, rounded-lg, subtle shadow, displays date prominently (Fraunces, 3xl)
- **Wish Item:** White card, avatar circle, name, timestamp (sm text, muted), message body
- **Post-Wish Form:** bg-card, rounded-lg, textarea with bg-input, primary button (rounded-full)
- **Sticker Gallery:** Flex wrap, generous gaps, images on white cards (optional border-sm)
- **Invite Link:** bg-secondary, text-secondary-foreground, copy button, rounded-md

## Motion

- **Transitions:** 0.3s cubic-bezier(0.4, 0, 0.2, 1) for all interactive elements
- **Button hover:** Lift shadow (shadow-elevated), slight scale (1.02)
- **Wish entry:** Fade in + subtle slide from below over 0.4s
- **No exit animations** — keep UX predictable for guest users

## Constraints

- Light mode only (celebratory aesthetic favors brightness; dark mode optional future)
- No animations on page load (respect prefers-reduced-motion)
- Minimum tap target: 44px (for guest accessibility on mobile)
- Guest form requires no account — name and message only
- Stickers max dimensions: 240px height for gallery display

## Signature Detail

Warm coral/orange primary color consistently applied to CTAs and interactive elements creates a cohesive, energetic feel. Soft rounded corners (12–16px) on cards convey warmth and inclusion. Sticker gallery spacing and image-first presentation makes user-contributed decoration the visual hero.

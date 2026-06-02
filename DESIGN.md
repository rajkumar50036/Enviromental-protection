---
name: Nature's Guardian
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#414844'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#717973'
  outline-variant: '#c1c8c2'
  surface-tint: '#3f6653'
  primary: '#012d1d'
  on-primary: '#ffffff'
  primary-container: '#1b4332'
  on-primary-container: '#86af99'
  inverse-primary: '#a5d0b9'
  secondary: '#006591'
  on-secondary: '#ffffff'
  secondary-container: '#39b8fd'
  on-secondary-container: '#004666'
  tertiary: '#252629'
  on-tertiary: '#ffffff'
  tertiary-container: '#3a3c3f'
  on-tertiary-container: '#a6a6aa'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c1ecd4'
  primary-fixed-dim: '#a5d0b9'
  on-primary-fixed: '#002114'
  on-primary-fixed-variant: '#274e3d'
  secondary-fixed: '#c9e6ff'
  secondary-fixed-dim: '#89ceff'
  on-secondary-fixed: '#001e2f'
  on-secondary-fixed-variant: '#004c6e'
  tertiary-fixed: '#e2e2e6'
  tertiary-fixed-dim: '#c6c6ca'
  on-tertiary-fixed: '#1a1c1f'
  on-tertiary-fixed-variant: '#45474a'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-xl:
    fontFamily: Literata
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Literata
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Literata
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Literata
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
  stats-display:
    fontFamily: Hanken Grotesk
    fontSize: 56px
    fontWeight: '800'
    lineHeight: '1'
    letterSpacing: -0.04em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  section-gap-desktop: 120px
  section-gap-mobile: 64px
  grid-margin: 24px
  grid-gutter: 24px
  container-max-width: 1280px
---

## Brand & Style

The design system is anchored in the balance between scientific authority and environmental vitality. It targets a global audience ranging from individual donors to policy makers, requiring a UI that feels both grounded and visionary. 

The aesthetic follows a **Modern Minimalist** approach with organic influences. It prioritizes clarity and breathability to reflect the openness of natural landscapes. High-quality nature photography acts as a primary secondary element, while the UI stays out of the way to let the data and the "mission" take center stage. The emotional response is one of **urgent hope**: the situation is serious, but the solution is clean, organized, and achievable.

## Colors

The palette is derived from the natural world but refined for digital precision.
- **Deep Forest Green (Primary):** Used for navigation, primary buttons, and headings to establish stability and growth.
- **Sky Blue (Secondary):** Used for interactive elements, links, and illustrative accents, representing transparency and the atmosphere.
- **Urgent Orange (Accent):** A high-contrast color used sparingly for critical calls-to-action (CTAs) and "Impact Alerts."
- **Clean White & Slate (Neutral):** Provides the canvas, ensuring the content feels modern and uncluttered.

## Typography

This design system utilizes a "Serif for Story, Sans for Science" pairing. 

**Literata** brings a human, editorial quality to headlines, making reports and calls-to-action feel authoritative and narrative-driven. 
**Hanken Grotesk** is used for body text and functional labels, providing a contemporary, high-legibility experience that feels professional and efficient. 

For **Impact Statistics**, a bold, heavy weight of Hanken Grotesk is used to create a sense of scale and urgency.

## Layout & Spacing

The layout utilizes a **12-column fluid grid** for desktop and a **4-column grid** for mobile. 

A generous spacing rhythm is essential to convey "cleanliness." Large vertical gaps (120px+) between sections prevent information density from becoming overwhelming. Content should be centered within a max-width container to maintain readability on ultra-wide monitors. 

Impact metrics and card layouts should use a standard 24px gutter to maintain a tight, organized relationship between related data points.

## Elevation & Depth

This design system avoids heavy shadows, opting instead for **Tonal Layers** and **Soft Insets**. 
- **Surface Level 0:** The main background (#F8FAFC).
- **Surface Level 1 (Cards):** Pure white (#FFFFFF) with a very thin (1px) neutral-200 border. No shadow.
- **Interactive Depth:** When hovered, cards should lift slightly using an extremely soft, low-opacity forest-green tinted shadow (e.g., `0 10px 30px rgba(27, 67, 50, 0.08)`).

This approach maintains a "flat-modern" look that feels accessible and lightweight.

## Shapes

The shape language is "Soft Professional." Elements use a **0.25rem (4px)** base radius. This provides just enough softness to feel approachable without losing the architectural rigor required for a scientific/environmental organization. 

Large-scale images and hero containers may use **rounded-lg (8px)** to feel more integrated into the organic theme, while buttons and input fields remain more disciplined at the base radius.

## Components

### Buttons
- **Primary Action:** Solid Deep Forest Green with white text. Reserved for high-level navigation.
- **Urgent CTA:** Solid Urgent Orange (#F97316). Used for "Donate Now" or "Take Action."
- **Secondary:** Sky Blue ghost buttons (border and text only) for supporting information.

### Cards & Impact Stats
- **Data Cards:** White background, 1px border. Headlines in Literata, body in Hanken Grotesk.
- **Impact Ticker:** Large `stats-display` typography paired with `label-caps` descriptions. These should be framed in Sky Blue containers to highlight positive progress.

### Inputs & Forms
- Input fields use a subtle Slate-100 background and transition to a Sky Blue border on focus, signaling clarity and "the light of truth."

### Progress Indicators
- Visualizing conservation goals should use horizontal bars with a Forest Green to Sky Blue gradient, symbolizing the transition from earth to sky/future.
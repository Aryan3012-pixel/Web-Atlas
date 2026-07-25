---
name: Aura Precision
colors:
  surface: '#0e1417'
  surface-dim: '#0e1417'
  surface-bright: '#333a3d'
  surface-container-lowest: '#080f11'
  surface-container-low: '#161d1f'
  surface-container: '#1a2123'
  surface-container-high: '#242b2d'
  surface-container-highest: '#2f3638'
  on-surface: '#dde4e6'
  on-surface-variant: '#bbc9ce'
  inverse-surface: '#dde4e6'
  inverse-on-surface: '#2a3234'
  outline: '#859398'
  outline-variant: '#3c494d'
  surface-tint: '#00d9ff'
  primary: '#afecff'
  on-primary: '#003641'
  primary-container: '#00d9ff'
  on-primary-container: '#005b6c'
  inverse-primary: '#00687b'
  secondary: '#b9c5f3'
  on-secondary: '#222f54'
  secondary-container: '#39456c'
  on-secondary-container: '#a8b4e1'
  tertiary: '#e1e3e7'
  on-tertiary: '#2d3134'
  tertiary-container: '#c5c7cb'
  on-tertiary-container: '#505356'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#aeecff'
  primary-fixed-dim: '#00d9ff'
  on-primary-fixed: '#001f26'
  on-primary-fixed-variant: '#004e5d'
  secondary-fixed: '#dbe1ff'
  secondary-fixed-dim: '#b9c5f3'
  on-secondary-fixed: '#0c193e'
  on-secondary-fixed-variant: '#39456c'
  tertiary-fixed: '#e0e2e6'
  tertiary-fixed-dim: '#c4c7ca'
  on-tertiary-fixed: '#191c1f'
  on-tertiary-fixed-variant: '#44474a'
  background: '#0e1417'
  on-background: '#dde4e6'
  surface-variant: '#2f3638'
typography:
  display-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 84px
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  mono-data:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style
The brand personality is rooted in "Visionary Security"—a blend of high-end luxury and cutting-edge transparency. It targets sophisticated Indian investors looking for fractional ownership in premium real estate. The UI evokes a sense of being "ahead of the curve" while maintaining the rock-solid reliability required for high-stakes financial transactions.

The design style is **Futuristic Glassmorphism** mixed with **Apple-inspired Minimalism**. It utilizes deep, dark backgrounds to create infinite depth, allowing UI elements to float on translucent layers. High-contrast typography and neon-tinged accents signal the blockchain-backed technical foundation, while generous white space and soft blurs maintain an air of exclusivity and calm.

## Colors
The palette is centered on the depth of the Indian midnight sky. 
- **Midnight Black (#0B0F19):** The foundational canvas, providing maximum contrast for glass effects.
- **Electric Cyan (#00D9FF):** Used sparingly for high-action items, progress indicators, and "active" blockchain states.
- **Deep Blue (#101D42):** The core of the glassmorphic containers, often applied with varying opacities to create hierarchy.
- **Platinum Silver / Soft White (#F8FAFC):** Reserved for high-legibility content and sophisticated editorial accents.

Gradients should transition from **Deep Blue** to a slightly desaturated **Midnight Black** to simulate curvature and lighting on glass surfaces.

## Typography
The typography system uses **Plus Jakarta Sans** for its approachable yet modern geometry, ensuring high-end readability. For technical data, blockchain hashes, and financial metrics, **Geist** provides a precise, developer-grade aesthetic that reinforces the feeling of transparency and security.

Headlines should be tightly tracked and bold to command attention, while body text maintains generous leading to allow the background depth to "breathe" through the letters.

## Layout & Spacing
The layout follows a **fluid grid system** with a 12-column structure on desktop. To maintain a "premium" feel, we use significantly wider margins (64px+) on desktop than standard SaaS applications, forcing content into a centered, cinematic column.

Spacing relies on an 8px base unit. Component internal padding should be generous—prioritizing white space over information density. On mobile, the layout reflows to a single column with 20px side margins, with glass cards spanning the full width to maximize touch targets.

## Elevation & Depth
Depth is created through **Glassmorphism** and **Z-axis Layering** rather than traditional drop shadows.
- **Level 0 (Base):** Solid Midnight Black background.
- **Level 1 (Cards/Containers):** Deep Blue (#101D42) at 40% opacity with a 20px backdrop-blur. 1px stroke border in Soft White at 10% opacity (inner glow effect).
- **Level 2 (Popovers/Modals):** Deep Blue at 60% opacity with a 40px backdrop-blur and a subtle outer glow using the Electric Cyan color at 5% opacity.
- **Floating Elements:** Use a "Linear Gradient Stroke" on borders to simulate a light source hitting the edge of a glass pane.

## Shapes
This design system uses **Rounded (0.5rem)** corners as the standard for all interactive elements. This strikes a balance between the precision of luxury tech and the approachability of a lifestyle brand. Larger container cards should use `rounded-xl` (1.5rem) to create a softer, "nested" appearance for the content within the dark interface.

## Components
- **Buttons:** Primary buttons use a solid Electric Cyan fill with black text for maximum visibility. Secondary buttons use the glassmorphic style: semi-transparent background with a 1px border.
- **Investment Cards:** Large, high-resolution property imagery should sit behind a glass overlay that contains the investment metrics (Yield, Funding %, Location).
- **Chips:** Small, pill-shaped tags with Geist Mono text. Used for status indicators like "Verified Asset" or "Fully Funded."
- **Input Fields:** Minimalist design—only a bottom border (1px Platinum) that glows Electric Cyan on focus. No heavy boxes.
- **Progress Bars:** Thin, sleek lines using a gradient of Deep Blue to Electric Cyan to show funding status.
- **Data Visualizations:** Line charts should use the Electric Cyan for the data path, with a subtle glow (neon effect) and a transparent gradient fill underneath the line.
---
name: Academic Meridian
colors:
  surface: '#f8f9fb'
  surface-dim: '#d9dadc'
  surface-bright: '#f8f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f6'
  surface-container: '#edeef0'
  surface-container-high: '#e7e8ea'
  surface-container-highest: '#e1e2e4'
  on-surface: '#191c1e'
  on-surface-variant: '#43474e'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f3'
  outline: '#74777f'
  outline-variant: '#c4c6cf'
  surface-tint: '#455f88'
  primary: '#002045'
  on-primary: '#ffffff'
  primary-container: '#1a365d'
  on-primary-container: '#86a0cd'
  inverse-primary: '#adc7f7'
  secondary: '#775a19'
  on-secondary: '#ffffff'
  secondary-container: '#fed488'
  on-secondary-container: '#785a1a'
  tertiary: '#122413'
  on-tertiary: '#ffffff'
  tertiary-container: '#273a27'
  on-tertiary-container: '#8fa48b'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d6e3ff'
  primary-fixed-dim: '#adc7f7'
  on-primary-fixed: '#001b3c'
  on-primary-fixed-variant: '#2d476f'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e9c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4201'
  tertiary-fixed: '#d2e9cd'
  tertiary-fixed-dim: '#b6cdb2'
  on-tertiary-fixed: '#0e1f0e'
  on-tertiary-fixed-variant: '#384c37'
  background: '#f8f9fb'
  on-background: '#191c1e'
  surface-variant: '#e1e2e4'
typography:
  display-lg:
    fontFamily: Source Serif 4
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Source Serif 4
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Source Serif 4
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-md:
    fontFamily: Source Serif 4
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Public Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Public Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Public Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  section-gap: 80px
---

## Brand & Style

This design system is engineered to bridge the gap between traditional prestige and modern accessibility. It targets a diverse demographic of students, faculty, and alumni, evoking a sense of "approachable excellence." The visual language is rooted in **Corporate / Modern** principles but incorporates editorial flourishes through typography to signify its academic heritage.

The emotional response should be one of clarity and trust. By utilizing generous whitespace and a "map-inspired" spatial logic, the interface reduces cognitive load, making complex institutional information easy to navigate. The aesthetic is orderly, architectural, and intentionally quiet, allowing the university's research and community stories to take center stage.

## Colors

The color palette is derived directly from the cartographic clarity of a campus map. 
- **Scholarly Navy (#1A365D):** Used for primary navigation, footers, and authoritative headers to ground the design.
- **Academic Gold (#C5A059):** Reserved for high-value interactions like "Apply Now" or distinguishing honors and excellence.
- **Sage Green (#768B73):** Utilized for organizational categorization, campus life updates, and environmental initiatives.
- **Surface & Background:** We employ a range of clean whites and "Map Gray" (#F4F5F7) to create a layered hierarchy without relying on heavy borders.

## Typography

This design system employs a dual-typeface strategy to balance tradition with utility.
- **Headings (Source Serif 4):** A sturdy, book-inspired serif that communicates authority and intellectual depth. It is used for all major headlines and section titles.
- **UI & Body (Public Sans):** Chosen for its institutional clarity and exceptional legibility at small sizes. It handles all functional text, navigation, and long-form body copy.

**Scale Logic:** Headlines use a tighter tracking to feel "established," while labels and captions use increased letter-spacing for better scanning in dense information environments like course catalogs or faculty directories.

## Layout & Spacing

The layout follows a **Fixed Grid** model for desktop to maintain a sophisticated, editorial feel, while transitioning to a fluid model for mobile devices. 
- **Desktop:** 12-column grid with a 1280px max-width, allowing the "clean white" background to frame the content.
- **Rhythm:** A strict 8px baseline grid ensures vertical harmony. Section gaps are generous (80px+) to prevent the academic density of the content from feeling overwhelming.
- **Breakpoints:** 
    - Mobile: 4 columns, 16px margins.
    - Tablet: 8 columns, 32px margins.
    - Desktop: 12 columns, centered container.

## Elevation & Depth

To maintain the "clean lines" requested, this design system avoids heavy shadows. Depth is communicated through **Tonal Layers** and **Subtle Ambient Shadows**:
- **Level 0 (Base):** Clean White (#FFFFFF) for the primary content canvas.
- **Level 1 (Sub-surface):** Map Gray (#F4F5F7) used for sidebars and secondary navigation areas.
- **Level 2 (Cards):** Elevated with a very soft, diffused shadow (0px 4px 20px rgba(26, 54, 93, 0.05)) to suggest they are "floating" slightly above the map.
- **Interaction:** Upon hover, elements slightly increase their shadow spread and lift (y-axis -2px) to provide tactile feedback without breaking the professional aesthetic.

## Shapes

The shape language is "Soft" (0.25rem/4px). This subtle rounding takes the edge off the "brutalist" sharp lines found in traditional blueprints while remaining more professional and disciplined than the pill-shaped trends of consumer apps. 

- **Primary Buttons:** 4px radius for a crisp, buttoned-down appearance.
- **Image Containers:** Use the same 4px radius to feel integrated with the UI.
- **Avatars/Badges:** These are the only exceptions, utilizing a fully circular (pill) shape to distinguish "People" and "Status" from "Navigation" and "Structure."

## Components

### Buttons
- **Primary:** Solid Scholarly Navy with white text. 4px radius.
- **Secondary:** Outlined in Navy or Gold with a 1px border. 
- **Ghost:** Transparent background with Sage Green text for low-priority actions.

### Input Fields
Fields should use a light gray fill (#F4F5F7) and a bottom-border only or a very subtle 1px gray outline. When focused, the border transitions to Academic Gold to provide a clear, scholarly highlight.

### Cards & Information Units
Campus "Map Cards" use Level 2 elevation. They feature a Sage Green or Navy top-accent bar (2px) to categorize content (e.g., Green for "Events," Navy for "Academics").

### Navigation
The Main Navigation should be a "Sticky" bar with a white background and a subtle shadow. Top-level links use Label-MD typography. A "Mega Menu" approach is recommended for the expansive university hierarchy, utilizing the Map Gray background for sub-menu panels to differentiate them from the main content.

### Chips & Tags
Used for course tags or department categories. These should have a light tinted background (e.g., Sage Green at 10% opacity) and dark Sage Green text for high legibility and a modern, soft feel.
---
name: High-Contrast Professional
colors:
  surface: '#f8f9ff'
  surface-dim: '#ccdbf3'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e6eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d5e3fc'
  on-surface: '#0d1c2e'
  on-surface-variant: '#474651'
  inverse-surface: '#233144'
  inverse-on-surface: '#eaf1ff'
  outline: '#777682'
  outline-variant: '#c8c5d3'
  surface-tint: '#5654a8'
  primary: '#1a146b'
  on-primary: '#ffffff'
  primary-container: '#312e81'
  on-primary-container: '#9c9af4'
  inverse-primary: '#c3c0ff'
  secondary: '#712ae2'
  on-secondary: '#ffffff'
  secondary-container: '#8a4cfc'
  on-secondary-container: '#fffbff'
  tertiary: '#222426'
  on-tertiary: '#ffffff'
  tertiary-container: '#383a3b'
  on-tertiary-container: '#a3a4a5'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#100563'
  on-primary-fixed-variant: '#3e3c8f'
  secondary-fixed: '#eaddff'
  secondary-fixed-dim: '#d2bbff'
  on-secondary-fixed: '#25005a'
  on-secondary-fixed-variant: '#5a00c6'
  tertiary-fixed: '#e2e2e3'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1d'
  on-tertiary-fixed-variant: '#454748'
  background: '#f8f9ff'
  on-background: '#0d1c2e'
  surface-variant: '#d5e3fc'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  table-header:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  section-gap: 80px
  container-max: 1280px
---

## Brand & Style
The design system is engineered for high-stakes event management, prioritizing clarity, professional authority, and effortless navigation. The aesthetic sits at the intersection of **Corporate Modern** and **High-Contrast**, utilizing a rigid structural grid to organize complex data into digestible, spacious interfaces.

The emotional response is one of confidence and precision. By pairing a deep, authoritative Indigo with a vibrant, forward-leaning Violet, the UI signals both reliability and modern innovation. The style avoids unnecessary decoration, relying instead on deliberate white space and strict typographic hierarchy to guide the user through multi-step registration flows and dense information displays.

## Colors
This design system utilizes a high-contrast palette to distinguish between structural elements and interactive calls to action. 

- **Primary (Deep Indigo):** Used for global navigation, headers, and primary branding elements to establish a grounded, professional foundation.
- **Secondary (Vibrant Violet):** Reserved exclusively for primary actions, success states, and highlighted information to draw the eye immediately.
- **Neutral (Slate Grays):** A refined range of slates (from #0F172A to #F8FAFC) manages text hierarchy and subtle surface divisions.
- **Background:** A crisp white (#FFFFFF) is the primary canvas, ensuring maximum legibility and a sense of "air" in the layout.

## Typography
The system relies entirely on **Inter** to maintain a systematic, utilitarian aesthetic. 

- **Headlines:** Use a tighter letter-spacing and heavier weights to create impact against the white space.
- **Body Text:** Set with generous line heights to ensure readability in long-form event descriptions.
- **Data Labels:** Utilize the `label-caps` style for small-scale metadata, providing a "technical" feel to the registration dashboard.
- **Contrast:** High-contrast ratios between headers (Indigo) and body text (Slate) are mandatory for accessibility and visual hierarchy.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy on desktop to maintain a premium, editorial feel. 

- **Grid Model:** A 12-column system is used. Event discovery pages utilize a **4-column event card grid** (spanning 3 columns each).
- **Sticky Sidebars:** Dashboard and registration views utilize a sticky left-hand rail (width: 280px) for persistent navigation, or a sticky right-hand summary sidebar for checkout flows.
- **Mobile Reflow:** On mobile devices (below 768px), the 4-column grid collapses to a single-column stack with 16px side margins. 
- **Vertical Rhythm:** Large section gaps (80px) are used to separate distinct content blocks, reinforcing the spacious, high-end positioning.

## Elevation & Depth
In alignment with the professional aesthetic, the design system uses **Tonal Layers** and **Low-contrast outlines** rather than aggressive shadows.

- **Surfaces:** Secondary content is placed on "Surface-Dim" backgrounds (#F8FAFC) to create subtle separation from the primary white background.
- **Outlines:** Use 1px borders in Slate-200 (#E2E8F0) for cards and input fields.
- **Elevation Shadows:** Reserved only for floating elements like modals or dropdown menus. Use a single, highly diffused shadow: `0 10px 25px -5px rgba(0, 0, 0, 0.05)`.
- **Interactive States:** On hover, cards may transition to a slightly thicker border or a very soft, ambient shadow to indicate interactivity.

## Shapes
The shape language is **Soft** and disciplined. A 4px (0.25rem) base radius is applied to maintain a sharp, professional edge while avoiding the harshness of 0px corners.

- **Buttons & Inputs:** Follow the `rounded` (4px) standard.
- **Cards & Modals:** Use `rounded-lg` (8px) to provide a distinct container feel.
- **Selection Indicators:** Use a 2px vertical bar or a subtle background tint rather than large rounded pills, maintaining the architectural integrity of the grid.

## Components
- **Buttons:** Primary buttons are Solid Violet with white text. Secondary buttons are Indigo outlines. High-contrast "Ghost" buttons are used for utility actions.
- **Event Cards:** Vertical orientation featuring a full-width image, followed by a tight 16px padded content area. Use `label-caps` for the event date.
- **Data Tables:** High-density with 1px horizontal dividers. Table headers use `table-header` styling with a light gray background tint. Row hover states use #F8FAFC.
- **Registration Inputs:** Large, clear labels placed above the field. Focus states use a 2px Violet border.
- **Sticky Sidebar:** Includes a "Registration Progress" stepper for multi-page forms, utilizing a vertical line-and-dot motif.
- **Chips:** Small, square-edged status indicators (e.g., "Live", "Sold Out") using subtle background tints (e.g., Success-Green-50 with Success-Green-700 text).
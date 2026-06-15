---
name: Lumina Learning System
colors:
  surface: '#f9f9ff'
  surface-dim: '#d3daea'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eefe'
  surface-container-high: '#e2e8f8'
  surface-container-highest: '#dce2f3'
  on-surface: '#151c27'
  on-surface-variant: '#434655'
  inverse-surface: '#2a313d'
  inverse-on-surface: '#ebf1ff'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#712ae2'
  on-secondary: '#ffffff'
  secondary-container: '#8a4cfc'
  on-secondary-container: '#fffbff'
  tertiary: '#006056'
  on-tertiary: '#ffffff'
  tertiary-container: '#007b6e'
  on-tertiary-container: '#b1fff1'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#eaddff'
  secondary-fixed-dim: '#d2bbff'
  on-secondary-fixed: '#25005a'
  on-secondary-fixed-variant: '#5a00c6'
  tertiary-fixed: '#71f8e4'
  tertiary-fixed-dim: '#4fdbc8'
  on-tertiary-fixed: '#00201c'
  on-tertiary-fixed-variant: '#005048'
  background: '#f9f9ff'
  on-background: '#151c27'
  surface-variant: '#dce2f3'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '700'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
---

## Brand & Style
The brand personality is rooted in intellectual clarity and modern professionalism. It seeks to evoke a sense of calm confidence, making the daunting task of learning feel structured and achievable. Drawing inspiration from the precision of developer tools and the aesthetic polish of premium consumer hardware, the design system employs a **Modern-Minimalist** style with **Glassmorphic** accents.

The interface prioritizes content above all else, using generous white space to reduce cognitive load. Interaction patterns should feel fluid and intentional, characterized by soft transitions and a "light-as-air" depth model. The target audience includes lifelong learners and professionals who value efficiency, aesthetics, and a clutter-free environment.

## Colors
The palette is centered around a "Calm Blue" primary, chosen for its associations with stability and intelligence. This is supported by an "Elegant Purple" for secondary actions and milestones, providing a sophisticated contrast. 

- **Primary (#2563EB):** Used for main CTAs, progress indicators, and active states.
- **Secondary (#7C3AED):** Reserved for specialized pathways, premium features, and celebratory UI elements.
- **Accent/Success (#14B8A6):** Specifically for completion states, correct answers, and growth metrics.
- **Background & Surface:** The UI uses a layered approach where the background is a cool-tinted gray-blue (#F8FAFC) and active surfaces are pure white (#FFFFFF), creating a subtle but clear distinction between the canvas and the content.
- **Typography:** Deep Navy (#111827) ensures maximum contrast and readability, while Muted Gray (#6B7280) handles secondary metadata.

## Typography
The system uses a pairing of **Plus Jakarta Sans** for headings and **Inter** for body copy. 

Plus Jakarta Sans provides a friendly, contemporary geometric touch that feels approachable yet high-end. Headings should utilize tight letter spacing and heavy weights to create a strong visual anchor. 

Inter is utilized for all functional text and long-form reading. Its neutral, systematic nature ensures high legibility across all device types. Body text is set with a generous line height (1.6) to prevent eye strain during long study sessions. Labels and small metadata use medium to semi-bold weights to maintain hierarchy even at reduced scales.

## Layout & Spacing
The layout follows a **Fluid Grid** model with a 12-column structure for desktop and a 4-column structure for mobile. 

- **Desktop:** 1280px max-width container, centered. 24px gutters.
- **Margins:** 40px on tablet, 16px on mobile.
- **Rhythm:** An 8px linear scale (4, 8, 16, 24, 40, 64) governs all padding and margins. 

Large-scale components like course cards or lesson players should use "LG" (40px) spacing to create a premium, uncrowded feel. Smaller elements like input groups or list items should adhere to "SM" (16px) spacing.

## Elevation & Depth
Hierarchy is established through **Tonal Layering** and **Ambient Shadows**. This design system avoids harsh borders, preferring to use soft shadows to lift elements off the light-gray background.

- **Level 0 (Background):** #F8FAFC. The lowest plane.
- **Level 1 (Surface/Cards):** White (#FFFFFF) with a very soft, diffused shadow (0px 4px 20px rgba(0, 0, 0, 0.05)).
- **Level 2 (Hover/Modals):** A more pronounced shadow (0px 12px 32px rgba(0, 0, 0, 0.08)) to indicate interactivity or focus.
- **Glassmorphism:** Navigation bars and sticky headers should use a 20px backdrop blur with a 70% opaque white fill to maintain a sense of space and context.

## Shapes
The shape language is overtly **Rounded** to project friendliness and modernity. 

- **Main Components (Cards, Modals, Sections):** 16px (1rem) corner radius.
- **Secondary Components (Buttons, Inputs):** 12px (0.75rem) corner radius.
- **Pills:** Full rounded (999px) for tags, category chips, and badges.

This consistent use of rounded corners softens the technical nature of the platform, making the learning experience feel more organic.

## Components
### Buttons
- **Primary:** Solid Blue fill, White text. No border. On hover, shifts to a slightly darker shade with a 2px vertical lift.
- **Secondary:** White fill with a subtle 1px border (#E2E8F0). Violet text.
- **Ghost:** No fill or border. Primary Blue text.

### Cards
Cards are the core vessel for content. They feature 16px padding, a 16px corner radius, and a subtle white-to-gray gradient border (1px). Hover states must include a gentle scale-up (1.02x) and an increased shadow spread.

### Input Fields
Inputs use a light gray background (#F1F5F9) that transitions to White on focus, accompanied by a 2px Primary Blue glow/outline.

### Chips & Filters
Filter chips should be pill-shaped. Inactive: Light gray background, dark text. Active: Primary Blue background, white text.

### Progress Bars
Use the Secondary Purple for progress bars to signify achievement. The track should be a very light tint of the same color, with a 100% rounded cap.

### Learning Specifics
- **Lesson Lists:** Use 24px vertical padding and subtle dividers (#F1F5F9).
- **Course Badges:** Small, circular icons with the Accent Teal background for "Completed" status.
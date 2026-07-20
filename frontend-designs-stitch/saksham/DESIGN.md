---
name: Saksham
colors:
  surface: '#f9f9ff'
  surface-dim: '#cadaff'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f3ff'
  surface-container: '#e8edff'
  surface-container-high: '#e0e8ff'
  surface-container-highest: '#d7e2ff'
  on-surface: '#041b3c'
  on-surface-variant: '#434654'
  inverse-surface: '#1d3052'
  inverse-on-surface: '#edf0ff'
  outline: '#737685'
  outline-variant: '#c3c6d6'
  surface-tint: '#0c56d0'
  primary: '#003d9b'
  on-primary: '#ffffff'
  primary-container: '#0052cc'
  on-primary-container: '#c4d2ff'
  inverse-primary: '#b2c5ff'
  secondary: '#5e4db9'
  on-secondary: '#ffffff'
  secondary-container: '#9f8eff'
  on-secondary-container: '#341d8d'
  tertiary: '#7b2600'
  on-tertiary: '#ffffff'
  tertiary-container: '#a33500'
  on-tertiary-container: '#ffc6b2'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2ff'
  primary-fixed-dim: '#b2c5ff'
  on-primary-fixed: '#001848'
  on-primary-fixed-variant: '#0040a2'
  secondary-fixed: '#e5deff'
  secondary-fixed-dim: '#c9bfff'
  on-secondary-fixed: '#1a0063'
  on-secondary-fixed-variant: '#4633a0'
  tertiary-fixed: '#ffdbcf'
  tertiary-fixed-dim: '#ffb59b'
  on-tertiary-fixed: '#380d00'
  on-tertiary-fixed-variant: '#812800'
  background: '#f9f9ff'
  on-background: '#041b3c'
  surface-variant: '#d7e2ff'
typography:
  headline-xl:
    fontFamily: manrope
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: manrope
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base-unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  max-width: 1200px
---

## Brand & Style
The design system is built on a foundation of reliability and professional empowerment. It targets users in productivity, finance, and enterprise sectors who require a tool that feels both high-performance and effortlessly clear.

The design style is **Corporate / Modern** with a focus on **Minimalism**. It utilizes generous whitespace to reduce cognitive load and relies on precise typography to establish hierarchy. The interface prioritizes functional clarity over decorative elements, ensuring that every interaction feels intentional and systematic.

## Colors
This design system uses a primary blue to signify trust and professional stability. The secondary violet provides a modern accent for interactive states and highlights. 

- **Primary:** Used for main actions, active states, and brand-defining components.
- **Secondary:** Used for secondary highlights and subtle categorization.
- **Neutral:** A deep slate used for typography and structural borders to maintain high legibility and a grounded feel.
- **Backgrounds:** Utilize subtle off-whites and light grays to separate content areas without harsh transitions.

## Typography
The typography strategy pairs **Manrope** for headlines with **Inter** for body text. 

**Manrope** is used for all display and headline roles to provide a modern, refined, and balanced appearance. Its geometric qualities add a sense of precision to the brand.

**Inter** is the workhorse for all UI elements, body copy, and labels. It is selected for its exceptional legibility at small sizes and its neutral, systematic feel that aligns with professional environments.

## Layout & Spacing
The design system employs a **fixed grid** model for desktop and a **fluid grid** model for mobile devices.

- **Desktop:** A 12-column grid centered within a maximum width of 1200px. Gutters are fixed at 24px.
- **Tablet:** An 8-column fluid grid with 24px gutters and 32px side margins.
- **Mobile:** A 4-column fluid grid with 16px gutters and 16px side margins.

The spacing rhythm is based on a 4px baseline, ensuring all components and vertical rhythms are multiples of 4 or 8 to maintain visual harmony.

## Elevation & Depth
Visual hierarchy is established through **Tonal Layers** and **Ambient Shadows**. 

Higher elevation levels are signified by softer, more diffused shadows with a slight primary-tinted neutral color (e.g., #172B4D at 8% opacity). This prevents shadows from looking "dirty" and integrates them into the UI color story. 

- **Level 0 (Base):** Used for the main background.
- **Level 1 (Card/Surface):** Subtle 1px border or a very soft shadow (2px blur) to separate primary containers.
- **Level 2 (Dropdown/Tooltip):** Medium shadow (8px blur) for floating elements.
- **Level 3 (Modal):** High-contrast shadow (24px blur) to focus user attention.

## Shapes
This design system uses a **Rounded** shape language to balance professional structure with approachability. 

Standard components like buttons and input fields use a 0.5rem (8px) radius. Larger containers, such as cards and modals, utilize `rounded-lg` (16px) or `rounded-xl` (24px) to create a soft, modern container feel that avoids the harshness of sharp corners.

## Components
- **Buttons:** Primary buttons use solid fills with white text. Secondary buttons use an outline or ghost style. All buttons have 8px corner radii and height increments of 8px (32px, 40px, 48px).
- **Input Fields:** Use a 1px neutral-light border that transitions to the primary color on focus. Labels are positioned above the field using `label-md` typography.
- **Chips:** Highly rounded (pill-shaped) with subtle background tints of the primary or status colors.
- **Cards:** White backgrounds with a level 1 elevation or a subtle 1px border. Internal padding should follow the `lg` (24px) spacing token.
- **Lists:** Clean rows separated by 1px dividers. Use `body-md` for primary list text and `body-sm` for secondary metadata.
- **Checkboxes/Radios:** Use the primary color for selected states. Checkboxes have a 4px radius; radios are fully circular.
- **Data Tables:** High-density layouts with `body-sm` text, utilizing zebra striping or subtle borders for row differentiation.
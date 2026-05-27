---
name: Appetite & Intelligence
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#5b403f'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#8f6f6e'
  outline-variant: '#e4bebc'
  surface-tint: '#bb162c'
  primary: '#b7122a'
  on-primary: '#ffffff'
  primary-container: '#db313f'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb3b1'
  secondary: '#5e5e5d'
  on-secondary: '#ffffff'
  secondary-container: '#e1dfdd'
  on-secondary-container: '#636361'
  tertiary: '#5c5c5c'
  on-tertiary: '#ffffff'
  tertiary-container: '#747474'
  on-tertiary-container: '#fefcfc'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad8'
  primary-fixed-dim: '#ffb3b1'
  on-primary-fixed: '#410007'
  on-primary-fixed-variant: '#92001c'
  secondary-fixed: '#e4e2e0'
  secondary-fixed-dim: '#c8c6c4'
  on-secondary-fixed: '#1b1c1b'
  on-secondary-fixed-variant: '#464746'
  tertiary-fixed: '#e4e2e2'
  tertiary-fixed-dim: '#c7c6c6'
  on-tertiary-fixed: '#1b1c1c'
  on-tertiary-fixed-variant: '#464747'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  headline-xl:
    fontFamily: DM Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: DM Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: DM Sans
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 28px
  body-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: DM Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  headline-xl-mobile:
    fontFamily: DM Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  gutter: 16px
  margin-mobile: 20px
  margin-desktop: 40px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
---

## Brand & Style

The design system is engineered to bridge the gap between high-tech AI precision and the sensory, emotional world of food. Designed for the vibrant, fast-paced urban India context, it prioritizes trust and appetite-appeal. The aesthetic is **Modern/Corporate** with a "Warm Minimalist" overlay, ensuring the interface feels like a high-end concierge rather than a dry utility.

The visual narrative relies on high-quality food photography framed by clean, high-contrast layouts. We evoke a "Premium Urban" feeling through generous whitespace, sophisticated neutral tones, and a single, energetic primary color that stimulates the appetite and signals action. AI-driven elements are integrated through subtle "Sparkle" motifs and elevated surface treatments, making the technology feel helpful and magical rather than intrusive.

## Colors

The palette is anchored by a high-energy Coral Red, used strategically for primary actions and brand presence. To ensure a premium feel, we balance this intensity with a warm off-white background that prevents the "digital fatigue" often found in pure white apps.

- **Primary (#E23744):** Used for primary buttons, active states, and key brand moments.
- **Surface (#F9F7F5):** The primary background color, providing a warm, parchment-like canvas that makes food photography "pop."
- **Secondary Surface (#F1F1F1):** A soft gray used for subtle grouping, such as input fields or secondary card backgrounds.
- **Text (#1A1A1A):** A deep, high-contrast charcoal for maximum legibility on small screens.
- **AI Accent:** A subtle gradient blend of the Primary Red and a soft Violet may be used exclusively for AI-generated recommendation headers.

## Typography

The design system utilizes **DM Sans** across all levels to maintain a friendly, geometric, and modern character. The hierarchy is intentionally "top-heavy," with bold headlines to make restaurant names and AI insights immediately scannable.

For editorial AI descriptions, use `body-lg` to create a comfortable reading experience. `Label-lg` and `Label-sm` should be used for metadata like pricing, distance, and AI "match scores." Always ensure a 4px or 8px vertical rhythm between text blocks to maintain the clean, structured look required for high-density information.

## Layout & Spacing

This design system follows a **Fluid Grid** model based on an 8px square rhythm. On mobile devices, use a 4-column grid with 20px side margins and 16px gutters. For tablet and desktop, the grid expands to 12 columns.

Spacing is used to create clear semantic groupings:
- **8px (sm):** Spacing between related elements, such as a star rating and a review count.
- **16px (md):** Standard padding for cards and vertical spacing between list items.
- **24px (lg):** Separation between distinct sections or major UI blocks.

Layouts should prioritize "Thumb-Zone" accessibility, placing key AI filters and recommendation toggles within easy reach at the bottom of the screen.

## Elevation & Depth

To maintain a premium and clean feel, the design system avoids heavy shadows. Instead, it utilizes **Ambient Shadows** and **Tonal Layers**:

1.  **Level 0 (Base):** The #F9F7F5 warm off-white background.
2.  **Level 1 (Cards/Surfaces):** Pure white (#FFFFFF) surfaces with a very soft, diffused shadow (0px 4px 20px, 4% opacity of Neutral). This level is used for restaurant cards and input fields.
3.  **Level 2 (Modals/Overlays):** White surfaces with a more pronounced shadow (0px 12px 32px, 8% opacity of Neutral) and a slight backdrop blur of the layers beneath.
4.  **AI Highlights:** AI-specific blocks use a "Tonal Glow" rather than a shadow—a subtle 1px border with a soft tint of the primary color to denote intelligence and importance.

## Shapes

The shape language is defined by **Soft Corners**, evoking a friendly and approachable personality. 

- **Standard Elements:** Buttons and input fields use a 12px corner radius (`rounded-md`).
- **Containers:** Restaurant cards and major surface blocks use a 16px corner radius (`rounded-lg`).
- **Badges/Chips:** Use the `rounded-xl` (24px) or full pill-shape to distinguish them from actionable buttons.

This consistent rounding softens the high-contrast typography and red primary color, ensuring the app feels "tasty" and inviting rather than aggressive.

## Components

### Buttons
- **Primary:** Coral-red background, white text, 12px roundedness. Bold weight.
- **Secondary:** Transparent background, 1px gray border, dark gray text.
- **AI-Action:** Coral-red background with a subtle sparkle icon (SVG) placed to the left of the label.

### Cards
Restaurant cards are the core of the experience. They must feature a high-aspect-ratio image (16:9) with a 16px radius. The "AI Match Score" should be floating in the top-right corner as a semi-transparent white glassmorphic badge with a sparkle icon.

### AI Ranking Badges
Rankings (e.g., "#1 Best Biryani") should use a high-contrast dark gray background with white text or a soft coral-tinted background to ensure they are the first thing a user sees after the food image.

### Input Fields
Soft gray background (#F1F1F1), 12px radius, no border. On focus, add a 1.5px Coral Red border. Use the `body-md` typography for placeholder text.

### Chips
Small, pill-shaped elements for cuisine types or dietary filters. Use a white background with a light gray border for inactive states, and a Coral Red background for active states.
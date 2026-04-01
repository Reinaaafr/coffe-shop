# The Design System: Digital Craft & Organic Precision

## 1. Overview & Creative North Star: "The Botanical Lab"
This design system is built on the intersection of raw organic beauty and high-tech precision. Our Creative North Star is **"The Botanical Lab"**—a concept that treats coffee not just as a beverage, but as a curated, engineered experience. 

To move beyond the "standard template" look, we employ **Intentional Asymmetry**. We break the rigid 12-column grid by allowing high-quality imagery to bleed off-canvas or overlap containers. We use whitespace as a functional element, not just a gap, creating an editorial feel that mimics a premium lifestyle magazine rather than a generic e-commerce site.

## 2. Colors & Surface Architecture
Our palette transitions from deep, forest-inspired greens to warm, paper-like neutrals. We avoid sterile whites in favor of `surface` (#fbf9f6) to provide a more "human" and premium foundation.

### The "No-Line" Rule
**Strict Mandate:** Designers are prohibited from using 1px solid borders for sectioning. 
Boundaries must be defined solely through background color shifts. For example, a "Related Products" section should sit on `surface-container-low` (#f5f3f0) to distinguish it from the `background` (#fbf9f6). This creates a seamless, fluid transition that feels high-end and custom.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Use the surface-container tiers to create depth:
*   **Base:** `surface` (#fbf9f6)
*   **Deepest Inset:** `surface-container-highest` (#e4e2df)
*   **Elevated Card:** `surface-container-lowest` (#ffffff)
By nesting a `surface-container-lowest` card inside a `surface-container-low` section, you achieve a "soft lift" without a single line of CSS border.

### The "Glass & Gradient" Rule
To emphasize the "Tech-Forward" aspect, use **Glassmorphism** for floating elements (like the navigation bar or mobile fab). Apply a `backdrop-blur` of 12px-20px with a 70% opacity version of `surface`. 

### Signature Textures
Main CTAs and Hero backgrounds should utilize subtle linear gradients—transitioning from `primary` (#00462e) to `primary-container` (#006041) at a 135-degree angle. This adds "visual soul" and prevents the green from feeling flat or dated.

## 3. Typography: The Editorial Voice
We utilize **Plus Jakarta Sans** as our primary typeface to convey a modern, geometric, yet approachable personality.

*   **Display (Lg/Md):** Used for "Hero" headlines. Set with a tight `letter-spacing` (-0.02em) to feel authoritative and bespoke.
*   **Headlines:** Large, spacious, and always given ample `margin-bottom` (using scale `8` or `10`) to allow the type to breathe.
*   **Body (Md/Lg):** This is our workhorse. We prioritize legibility by using a generous `line-height` (1.6) to maintain the "Spacious" brand promise.
*   **Labels:** Always uppercase with a slight letter-spacing (+0.05em) when used for categories or eyebrow headlines to create a distinct visual hierarchy from body copy.

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are largely discarded in favor of **Tonal Layering**. 

*   **The Layering Principle:** Depth is achieved by "stacking." A white card (`surface-container-lowest`) placed on a light grey background (`surface-container-low`) provides enough contrast for the eye to perceive elevation without artificial effects.
*   **Ambient Shadows:** If a "floating" effect is required for a modal or primary button, use an extra-diffused shadow: `box-shadow: 0 20px 40px rgba(27, 28, 26, 0.05)`. The shadow color is a tint of `on-surface`, never pure black.
*   **The "Ghost Border" Fallback:** If accessibility requires a container definition, use `outline-variant` (#bec9c1) at **15% opacity**. Anything higher is too aggressive for this system.

## 5. Components

### The Transparent Navbar
*   **State:** Fully transparent on scroll-top, transitioning to a glassmorphic `surface` with backdrop-blur upon scroll.
*   **Layout:** Asymmetric logo placement (Left) with hyper-minimalist navigation links (Center-Right) to maximize the "Premium" feel.

### Product Cards & Lists
*   **Rule:** Forbid the use of divider lines. Separate items using `spacing-6` or background tonal shifts.
*   **Interaction:** On hover, the card should not lift with a shadow. Instead, the image should subtly scale (1.05x) within its container, and the background should shift from `surface-container-low` to `surface-container-high`.

### Buttons
*   **Primary:** `primary` background with `on-primary` text. Use `rounded-full` for a modern, tech-forward look.
*   **Secondary:** No background. Use a "Ghost Border" (15% opacity `outline`) and a `primary` text color.
*   **Tertiary:** Purely typographic with a custom underline that expands from the center on hover.

### Inputs & Selection
*   **Fields:** Use `surface-container` as the fill color. No bottom line. On focus, the background shifts to `surface-container-lowest` with a subtle `primary` tint.
*   **Chips:** Use `secondary-container` (#dbe796) for active filters to provide an organic, "leaf-like" accent that complements the emerald green.

## 6. Do's and Don'ts

### Do:
*   **Do** use asymmetrical margins. If the left margin is `spacing-12`, try a `spacing-24` right margin for hero text to create a dynamic, editorial flow.
*   **Do** use high-resolution photography featuring macro shots of coffee texture and minimalist cafe architecture.
*   **Do** respect the whitespace. If a section feels "busy," double the spacing scale value between elements.

### Don't:
*   **Don't** use 1px solid dividers or borders. This is the fastest way to make the design look like a generic framework.
*   **Don't** use standard "Drop Shadows." Stick to tonal layering and ambient, low-opacity blurs.
*   **Don't** use pure black (#000000). Always use `on-surface` (#1b1c1a) for text to maintain a premium, soft-contrast feel.
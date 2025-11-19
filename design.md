# Explorer Feed – Design Guidelines

These guidelines define the **visual system** for the Explorer Feed MVP (desktop only).
All components on `/explore` and `/explore?garage=open` should follow this spec.

---

## 1. Brand Palette

### 1.1 Core Brand Colors

* **CarMax Blue (Primary)**

  * Hex: `#003366`
  * Usage:

    * Primary actions (buttons, toggles)
    * Active nav tab underline / pill
    * Key headings and labels
    * Video frame outline

* **CarMax Yellow (Accent)**

  * Hex: `#FFD700`
  * Usage:

    * High-emphasis CTAs (“View Details”, “Get Started” secondary buttons)
    * Highlight states (hover on primary buttons, progress bar accent)
    * Very sparingly for emphasis (do NOT overuse).

### 1.2 Supporting Neutrals

Use a **clean white + gray system** for cards and backgrounds:

* **Background**

  * `#F5F7FA` – App background (page body)
  * `#FFFFFF` – Cards, video surface, Garage surface

* **Borders**

  * `#E0E4EC` – Card borders, dividers
  * `#C5CCD8` – Stronger dividers when needed

* **Text**

  * `#111827` – Primary text (titles, main body)
  * `#4B5563` – Secondary text (subtitles, metadata)
  * `#9CA3AF` – Muted text (helper text, “3 options • Scroll to browse”)

### 1.3 Status / Utility Colors

Use a **single green** for Fit Score and “good” statuses:

* **Fit Score Green**

  * Hex: `#1FBF97`
  * Usage: Fit Score badges, progress bars

* **Warning / Medium Fit**

  * Hex: `#F59E0B` (Orange)
  * Usage: Mid-range Fit Score (60–79%)

* **Low Fit / Error**

  * Hex: `#EF4444` (Red)
  * Usage: Low Fit (<60%) or “Unable to load video” icon

> **Rule:** Outside of Fit Score and status states, avoid additional color families.
> Base UI should feel mostly **blue, white, and gray** with small green/yellow accents.

---

## 2. Typography

Use a simple, modern sans-serif (e.g., Inter, system UI stack).

**Font stack:**

```css
font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
  sans-serif;
```

### 2.1 Type Scale (Desktop)

* **H1 – Page Title**

  * `text-2xl` / `font-semibold` (e.g., “Explorer Feed”, “Recommended for You`)
* **H2 – Section Title**

  * `text-xl` / `font-semibold` (e.g., “Mini Garage”, “Recommended Vehicles”)
* **H3 – Card Title**

  * `text-lg` / `font-semibold` (car title)
* **Body**

  * `text-sm` or `text-base` / `font-normal`
* **Labels / Meta**

  * `text-xs` / `uppercase` / `tracking-wide` / `text-gray-500`
  * Example: “RECOMMENDED”, “GARAGE”

> **Rule:** Never go below `text-xs` for any on-screen text.

---

## 3. Layout & Spacing

### 3.1 Global Layout

* Content max-width: `max-w-6xl` or `max-w-7xl`, centered horizontally.
* Page padding: `px-8` and `py-6` on desktop.
* Top nav height: ~64px, sticky at top if possible.

### 3.2 Explore Layout (Split View)

* Left **video**: 60% width (`basis-3/5`)
* Right **mini garage**: 40% width (`basis-2/5`)
* Gap between columns: `gap-6`

### 3.3 Spacing Tokens

* Small spacing: `4px` (`gap-1`)
* Default: `8px` (`gap-2`)
* Comfortable: `16px` (`gap-4`)
* Large: `24px` (`gap-6`)
* Card padding: `p-4` or `p-5`
* Section padding (Garage top): `p-6`

> **Rule:** Use consistent multiples of 4; no odd sizes like `11px`.

---

## 4. Surfaces, Cards & Elevation

### 4.1 Cards (Garage & Vehicle Cards)

* Background: `#FFFFFF`
* Border: `1px solid #E0E4EC`
* Border radius: `rounded-2xl`
* Shadow: `shadow-md` (subtle, not heavy)
* Hover:

  * Slight lift: `shadow-lg`
  * Border darkens: `border-[#C5CCD8]`
  * Cursor: `cursor-pointer` on clickable elements

### 4.2 Mini Garage Panel

* Background: `#FFFFFF` at **80% opacity** over a slight tinted background

  * Tailwind: `bg-white/80` with `backdrop-blur-sm`
* Panel radius: `rounded-3xl`
* Inner car cards with `rounded-2xl` and `shadow-sm`

### 4.3 Full Garage Surface

* Full-width white card with:

  * `rounded-3xl`
  * `shadow-lg`
  * Slight gradient background behind: `bg-gradient-to-br from-[#F5F7FA] to-[#EAF4FF]` for the page, **not** the card.

---

## 5. Video Panel Styling

The current video area is too dark and empty. Use the following:

* Video container:

  * Background: deep navy gradient

    * `from-[#020617] via-[#020824] to-[#020617]`
  * Border radius: `rounded-[32px]`
  * Border: `border border-[#1F2937]`
  * Shadow: `shadow-2xl`

* “Unable to load video” state:

  * Text: `text-sm text-gray-400`
  * Optional icon in red (`#EF4444`)

* Chips in top-left (“INVENTORY”, etc.):

  * Background: `bg-gray-100`
  * Text: `text-gray-700 text-xs uppercase tracking-wide`
  * Rounded pill: `rounded-full px-3 py-1`

* Floating action buttons (right side of video):

  * Round: `h-10 w-10 rounded-full`
  * Background: `bg-white shadow-md`
  * Icon: CarMax blue
  * Hover: increase shadow, subtle translate-y

---

## 6. Buttons & CTAs

### 6.1 Primary Button

Use CarMax blue as the primary color.

* Background: `#003366`
* Text: `#FFFFFF`
* Border radius: `rounded-full` or `rounded-xl`
* Padding: `px-5 py-2.5`
* Font: `text-sm font-semibold`
* Hover:

  * Background: slightly lighter blue (`#004C99`)
  * Shadow: `shadow-md`
* Focus: `ring-2 ring-offset-2 ring-[#003366]`

**Usage:** “Expand Garage”, “Minimize Garage”, key CTAs.

### 6.2 Secondary Button

* Outline or muted background.

Variant A (Outline):

* Background: `transparent`
* Border: `border border-[#C5CCD8]`
* Text: CarMax blue
* Hover: `bg-gray-50`

Variant B (Soft):

* Background: `#F3F4F6`
* Text: `#111827`
* Hover: `bg-gray-200`

### 6.3 Set Button Colors by Context

* “View Details” in Garage:

  * Use **primary blue** for now, not green.
* Fit Score uses green; keep CTAs blue so roles are distinct.

---

## 7. Fit Score Visual System

### 7.1 Badge

* Shape: pill
* Background:

  * High Fit (80–100): `bg-[#1FBF97]/10`
  * Medium Fit (60–79): `bg-[#F59E0B]/10`
  * Low Fit (<60): `bg-[#EF4444]/10`
* Text color: corresponding saturated color
* Dot before label:

  * `h-2 w-2 rounded-full bg-[color]`
* Text: `text-xs font-semibold`
* Example text: `Fit Score: 90%`

### 7.2 Progress Bar (Full Garage)

* Track: `bg-gray-200 rounded-full h-2`
* Fill: `bg-[#1FBF97] rounded-full`
* Percent label aligned right: `text-xs text-gray-600`

---

## 8. Chips, Tags & Labels

* Label text: uppercase, `text-xs`, `tracking-wide`, `text-gray-500`
* Chip backgrounds:

  * Default: `bg-gray-100 text-gray-700`
  * Active filter: CarMax blue background, white text
* 360° tags:

  * Pill on bottom-left of thumbnail
  * `bg-black/70 text-white text-xs px-2 py-1 rounded-full`

---

## 9. Iconography

* Use a simple, consistent icon set (Heroicons or Lucide).
* Icon size: `h-4 w-4` or `h-5 w-5`.
* Icon color:

  * Default: `text-gray-500`
  * Primary buttons: `text-white`
  * Save / heart: Fit Score green
* Do not mix multiple icon libraries.

---

## 10. Hover, Active & Selected States

### Vehicle Cards

* Hover:

  * `shadow-lg`
  * Slight upward move: `-translate-y-0.5`
* Active (mouse down):

  * `translate-y-0`
  * `shadow-md`

### Save Button

* Default: thin outline heart `text-gray-400`
* Saved: filled heart, `text-[#1FBF97]`
* Hover: subtle scale (`scale-105`) and stronger shadow.

### Nav Tabs

* “Home”, “Explore”

  * Default text: `text-gray-600`
  * Active: CarMax blue text and pill background `bg-[#E0ECFF] rounded-full px-3 py-1`

---

## 11. Tailwind Token Cheatsheet

Suggested utility combos you’ll use a lot:

```tsx
// Page container
<div className="min-h-screen bg-[#F5F7FA]">
  <main className="max-w-6xl mx-auto px-8 py-6">...</main>
</div>

// Main split layout
<div className="flex gap-6">
  <section className="basis-3/5">...</section>
  <aside className="basis-2/5">...</aside>
</div>

// Video shell
<div className="relative rounded-[32px] border border-slate-800 bg-gradient-to-br from-[#020617] via-[#020824] to-[#020617] shadow-2xl">
  ...
</div>

// Card
<div className="bg-white rounded-2xl border border-[#E0E4EC] shadow-md p-4">
  ...
</div>

// Mini garage panel
<aside className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-4">
  ...
</aside>

// Primary button
<button className="inline-flex items-center justify-center rounded-full bg-[#003366] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#004C99] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#003366] focus:ring-offset-2">
  ...
</button>

// Fit score badge
<span className="inline-flex items-center gap-2 rounded-full bg-[#1FBF97]/10 px-3 py-1 text-xs font-semibold text-[#1FBF97]">
  <span className="h-2 w-2 rounded-full bg-[#1FBF97]" />
  Fit Score: 90%
</span>
```

---

## 12. Clean-Up Notes (How to Improve Current MVP Quickly)

Looking at your current screenshots:

1. **Unify card styling**

   * Make all garage cards and top “Top Match” sections use the **same card style** (radius, shadow, border).

2. **Tone down navy panel**

   * Keep it dark, but apply the gradient + clear border to feel intentional, not flat.

3. **Use consistent spacing**

   * Ensure equal padding around sections (`p-6`) and consistent `gap-4` between elements.

4. **Make Explore + Home nav consistent**

   * Use pill-style active state for Explore; Home is a simple text link.

5. **Simplify colors**

   * Replace any random greens/oranges with the defined **Fit Score Green** and CarMax blue/yellow only.

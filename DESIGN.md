---
name: Jonathan Funk — Web Designer
description: A warm, human portfolio where evident craft is the proof of the pitch — a split-screen violet world.
colors:
  seance-50: "#FBF4FF"
  seance-100: "#F6E8FF"
  seance-200: "#EED0FE"
  seance-300: "#E4ABFC"
  seance-400: "#D479F9"
  seance-500: "#A626D3"
  seance-700: "#8C1CAF"
  seance-800: "#74198F"
  seance-900: "#621A75"
  seance-950: "#270239"
  ink-body: "#475569"
  surface-slate: "#F8FAFC"
  white: "#FFFFFF"
  black: "#000000"
typography:
  display:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 5vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "normal"
  stat:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "normal"
  title:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "normal"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "normal"
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.05em"
rounded:
  sm: "4px"
  xl: "12px"
  full: "9999px"
spacing:
  section-x: "1.75rem"
  section-x-lg: "5rem"
  section-y: "5rem"
  section-y-lg: "9rem"
  gap: "1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.seance-900}"
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "{colors.seance-950}"
    textColor: "{colors.white}"
  button-inverse:
    backgroundColor: "{colors.white}"
    textColor: "{colors.seance-700}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    typography: "{typography.label}"
  button-outline:
    backgroundColor: "{colors.seance-950}"
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    typography: "{typography.label}"
  project-card:
    backgroundColor: "{colors.black}"
    textColor: "{colors.white}"
    rounded: "{rounded.xl}"
    padding: "24px"
---

# Design System: Jonathan Funk — Web Designer

## 1. Overview

**Creative North Star: "The Warm Craftsman"**

This is the portfolio of a solo web designer, and the site itself is the argument. Every detail — the confident type, the soft lift under a button, the way the hero holds still while the story scrolls past it — is evidence that this is someone whose care shows in their work. The warmth is human, the craft is precise, and the two are never in tension: precision here reassures rather than intimidates. A visitor should feel welcomed by a real person, not processed by an agency funnel.

The signature move is a **split-screen composition**: on large screens the deep-violet hero is fixed to the left half of the viewport while the content (about, proof, projects, testimonials, CTA) scrolls through the right half against a pale violet-tinted white. The brand is carried by a single committed color — a vivid magenta-violet that deepens to near-black — used across roughly half the surface. This is a *Committed* color strategy, not a restrained one: the violet is the voice, and it is never hedged with neutral chrome around the edges.

The system explicitly rejects the interchangeable Wix/Squarespace designer template — the anonymous portfolio that could belong to anyone. It rejects the cluttered agency look: no wall of stock photography, no buzzword sections, no endless card grids. It rejects cheap execution (inconsistent spacing, clashing color) because sloppiness here would disprove the entire pitch. And it rejects style-over-substance trend-chasing: motion and polish must never cost clarity or performance.

**Key Characteristics:**
- Split-screen: a fixed violet hero paired with a scrolling content column (desktop).
- One committed brand color (magenta-violet → near-black), carried across the surface.
- Warm, confident, single-typeface voice (Inter) sized and weighted for hierarchy.
- Soft, friendly elevation — gentle lift, never harsh or floating.
- Craft-as-proof: the site is the best case study in the portfolio.

## 2. Colors

A single committed magenta-violet ramp carries the whole brand, from the palest tint used as a page ground to a near-black used for dark sections and headings. Neutrals are kept minimal and deliberately cool, so the violet never has to compete.

### Primary
- **Seance Violet** (#A626D3): The core brand hue — a vivid, energetic magenta-violet. Appears as the italic accent word in the hero ("website designer"), in the gradient hero background, and as the saturated heart of the ramp.
- **Seance Deep** (#621A75): The action color. Backgrounds the primary "Book a Discovery Call" buttons and supplies borders on solid controls.
- **Seance Near-Black** (#270239): The anchor. Backgrounds the dark statistics band, the closing CTA, the footer, and project-card gradient overlays; also the color of body headings on light sections.

### Neutral
- **Violet Mist** (#FBF4FF, seance-50): The pale violet-tinted page ground for the "about" and home sections. Warmth comes from this faint violet cast, never from a cream/beige tint.
- **Cool Paper** (#F8FAFC, surface-slate): The near-white ground for the testimonial section, a cooler counterpoint to Violet Mist.
- **Ink Body** (#475569, slate-600): Default long-form body text on light grounds.
- **Light Violet** (#E4ABFC, seance-300) & **Pale Violet** (#EED0FE, seance-200): Light-on-dark type — nav links, footer text/icons, and hero supporting copy sitting on the violet hero.
- **White** (#FFFFFF): Text and controls on dark violet grounds; the inverse-button surface.
- **Black** (#000000): Project-card base beneath full-bleed imagery.

### Named Rules
**The One Violet Rule.** The brand runs on a single hue. Do not introduce a second accent color (teal, gold, coral) for "variety" — variety comes from lightness and depth within the violet ramp, not from a new hue. The commitment is the identity.

**The Warmth-Without-Cream Rule.** Warmth is carried by the violet cast, typography, and voice — never by a beige/sand/parchment background. The page ground is a violet-tinted near-white (#FBF4FF), not a warm neutral.

## 3. Typography

**Display / Body / Label Font:** Inter (with `ui-sans-serif, system-ui, sans-serif` fallback), loaded via `next/font`.

**Character:** One humanist-geometric sans, worked hard across weights and sizes. Inter is the committed identity typeface here; hierarchy is built entirely through weight (400 body → 600 labels → 700 headings) and a wide size range rather than a second family. The result reads clean, modern, and unpretentious — approachable without being casual.

### Hierarchy
- **Display** (700, `clamp(1.875rem, 5vw, 3rem)`, line-height 1.1): The hero H1 ("I am a *website designer* based in Vancouver, BC"), with a Seance-Violet italic accent word.
- **Headline** (700, 1.875rem / text-3xl, line-height 1.2): Section titles — "About Me", "Featured Projects", "Ready to Discuss Your Project?".
- **Stat** (700, 3rem / text-5xl, line-height 1.1): The animated CountUp numbers in the dark statistics band.
- **Title** (700, up to 1.5rem / text-2xl, line-height 1.35): Testimonial quotes (text-2xl, Seance Near-Black) and project-card titles (base, bold, white).
- **Body** (400, 1.125rem / text-lg, line-height 1.625): Long-form paragraphs in Ink Body. Cap measure at 65–75ch; the content column already constrains to roughly `max-w-xl`.
- **Label** (600, 1rem, letter-spacing 0.05em / tracking-wider): Button text and navigation links.

### Named Rules
**The One Family Rule.** Inter alone carries the system. Do not pair it with a second sans (that would read as indecision) or bolt on a display serif for "editorial" flavor — that is the wrong register for this brand. Contrast lives in weight and size, not in a second typeface.

## 4. Elevation

Softly lifted. Surfaces are calm and mostly flat; shadow is used sparingly and gently, to give a friendly sense of physical lift to the few elements that invite interaction or should feel present — primary buttons, project cards, and the device mockups in the hero banner. Shadows are diffuse and never harsh: nothing floats, nothing casts a hard 2014-era drop shadow. If a shadow reads as a dark hard edge rather than a soft cushion of air, it is wrong.

### Shadow Vocabulary
- **Button lift** (`box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)` — Tailwind `shadow-md`): The resting lift under a primary CTA, reinforcing that it is the page's main action.
- **Card lift** (`box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)` — Tailwind `shadow-xl`): The pronounced, still-soft lift under project cards, letting the imagery feel like a physical print resting on the page.
- **Mockup drop** (`filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1))` — Tailwind `drop-shadow-md`): Applied to the parallax device mockups so they separate gently from the hero ground.

### Named Rules
**The Soft-Lift Rule.** Elevation is a cushion of air, not a hard edge. Prefer diffuse, low-opacity shadows; if depth needs emphasis, increase blur and spread before you increase darkness.

## 5. Components

### Buttons
- **Shape:** Gently squared corners (4px radius, `rounded`). Padding 12px 24px (`py-3 px-6`), semibold label text with 0.05em tracking.
- **Primary ("Book a Discovery Call"):** Seance Deep (#621A75) background, white text, matching border, resting `shadow-md`. This is the conversion action and appears in every major section.
- **Hover:** Deepens to Seance Near-Black (#270239) background and border over a 500ms color transition. No movement, no scale — just a confident darken.
- **Inverse (on dark hero/CTA grounds):** White background, Seance Deep text; on hover flips to Seance Deep background with white text.
- **Outline (on dark grounds):** Transparent with a white border and white text; on hover fills white with Seance Deep text. Used for the secondary "See Projects" path.

### Cards / Containers
- **Project card:** A full-bleed image tile — fixed 225px tall, 12px radius (`rounded-xl`), black base, `shadow-xl` lift, `overflow-hidden`.
- **Hover:** The image scales to 110% over 500ms (`group-hover:scale-110`) inside the clipped frame — the one lively, tactile motion in the system.
- **Overlay:** Title (bold, white) with an external-link glyph and a small description sit in a bottom gradient fading from transparent to Seance Near-Black, so text stays legible over any photo.
- **Internal padding:** 24px (`p-6`).

### Navigation
- **Desktop:** A horizontal nav in the fixed header, Light Violet (#E4ABFC) links that brighten to white on hover (500ms). A code-glyph logo sits opposite. Scroll-spy drives active state.
- **Mobile:** A Seance-Near-Black circular hamburger button (45px, `rounded-full`) with Light Violet bars that animate into an X (300ms). Tapping slides a full-screen white panel in from the right; links are large (text-2xl) Seance Deep, staggering in with a fade-and-rise. Body scroll locks while open.

### Statistics Band
- A full-width Seance-Near-Black section holding three centered CountUp figures (Stat type, white) with labels, animating once on scroll into view.

### Testimonial Slider
- A centered Swiper carousel on Cool Paper: large (text-2xl) Seance-Near-Black quotes with a name beneath, and Seance-Near-Black active pagination bullets. Loops, auto-heights per slide.

### Hero (Signature Component)
- On large screens the hero is `position: fixed` to the left half of the viewport (`lg:w-1/2 lg:fixed`), a violet gradient from Seance Near-Black to Seance-800, holding the introduction and the two CTAs. The content `<main>` is offset into the right half (`lg:ml-[50%]`) and scrolls independently past the held hero. On mobile it stacks conventionally at the top.

## 6. Do's and Don'ts

### Do:
- **Do** carry the brand on the single Seance Violet ramp — build variety from lightness and depth, per **The One Violet Rule**.
- **Do** keep the split-screen signature (fixed violet hero + scrolling content column) as the desktop backbone; it is what makes this portfolio *not* interchangeable.
- **Do** use Inter alone across weights (400 / 600 / 700) for all hierarchy, per **The One Family Rule**.
- **Do** keep shadows soft and diffuse (`shadow-md` on CTAs, `shadow-xl` on cards), per **The Soft-Lift Rule**.
- **Do** treat "Book a Discovery Call" as the primary action in every major section, with email and "See Projects" as the fallbacks.
- **Do** verify text contrast: body copy must clear 4.5:1. Ink Body (#475569) on Violet Mist (#FBF4FF) passes; light-violet type (seance-200/300) is for large text on dark grounds only — never small body copy.

### Don't:
- **Don't** ship anything that reads as a **generic template / AI-made portfolio** — the anonymous Wix/Squarespace designer site that could belong to anyone. Distinctiveness is the whole point.
- **Don't** drift toward a **cluttered agency look**: no wall of stock photography, no buzzword sections, no endless identical card grids.
- **Don't** let **cheap or amateur execution** slip in — inconsistent spacing, clashing color, misaligned type. Sloppiness here disproves the pitch.
- **Don't** chase **trend over usability**: no flashy motion that hurts clarity or performance. The one indulgence is the project-card image zoom.
- **Don't** introduce a second accent hue or a second typeface for "variety."
- **Don't** carry warmth with a cream/beige/sand background — warmth lives in the violet cast, type, and voice (**The Warmth-Without-Cream Rule**).
- **Don't** use hard, dark drop shadows or decorative glassmorphism; keep elevation as a soft cushion of air.

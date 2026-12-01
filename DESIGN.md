---
name: Goon Client
description: The launcher's front door, built from the launcher's own parts.
colors:
  goon-pink: "#e16b78"
  goon-pink-hover: "#ec8b96"
  goon-ink: "#161e36"
  page: "#11171c"
  elevated: "#151c22"
  card: "#1a2229"
  component: "#1e262b"
  component-hover: "#252d32"
  line: "rgba(255, 255, 255, .10)"
  line-strong: "rgba(255, 255, 255, .17)"
  text: "#d5dbff"
  heading: "#eef0ff"
  text-secondary: "#8f93a3"
  text-tertiary: "#757883"
  doc-body: "#b9bfdf"
  warn: "#f0b45a"
typography:
  display:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(44px, 5.6vw, 76px)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(32px, 3.6vw, 46px)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  lead:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.2
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1
    fontFeature: "tnum"
rounded:
  sm: "6px"
  md: "8px"
  seg: "9px"
  lg: "10px"
  xl: "14px"
  pill: "999px"
spacing:
  inline: "8px"
  cluster: "12px"
  row: "14px"
  block: "28px"
  head: "52px"
  section: "96px"
  nav: "80px"
  wrap: "1180px"
components:
  button:
    backgroundColor: "{colors.component}"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "6px 14px"
    height: "36px"
  button-hover:
    backgroundColor: "{colors.component-hover}"
  button-primary:
    backgroundColor: "{colors.goon-pink}"
    textColor: "{colors.goon-ink}"
    rounded: "{rounded.md}"
    padding: "6px 14px"
    height: "36px"
  button-primary-hover:
    backgroundColor: "{colors.goon-pink-hover}"
  button-large:
    rounded: "{rounded.lg}"
    padding: "8px 28px"
    height: "52px"
  button-ghost:
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.md}"
  toggle:
    backgroundColor: "{colors.component}"
    width: "40px"
    height: "22px"
  toggle-on:
    backgroundColor: "{colors.goon-pink}"
  segmented-control:
    backgroundColor: "{colors.page}"
    rounded: "{rounded.seg}"
    padding: "3px"
    height: "36px"
  segmented-option-selected:
    backgroundColor: "{colors.component-hover}"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
    height: "30px"
  bundle-row:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.lg}"
    padding: "10px 12px"
  chip:
    backgroundColor: "{colors.component}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    padding: "0 9px"
    height: "24px"
  navbar:
    height: "{spacing.nav}"
  window-panel:
    backgroundColor: "{colors.elevated}"
    rounded: "{rounded.xl}"
  progress-track:
    backgroundColor: "{colors.component}"
    height: "6px"
---

# Design System: Goon Client

## Overview

**Creative North Star: "The Launcher's Front Door"**

The site is assembled from the Goon Client launcher's own parts: its "Dark" theme surfaces, its Poppins type, its toggles, segmented version control, progress track, 80px navbar and icon set. A visitor should recognise the app before they install it. Nothing here is a marketing skin over the product; where the page needs proof, it shows a live, labelled reconstruction of a launcher screen rather than a picture of one.

Density is calm and app-like: dark tonal layers separated by 10% white hairlines, one pink accent taken from the G mark, and type that does the work without decoration. Motion is limited to what the launcher itself does: the welcome-screen write-on of the headline, the cursor-following dot field, and the small state transitions of real controls. The site rejects the generic gamer landing page: no neon, no glow, no hero screenshot in a laptop frame.

**Key Characteristics:**
- Launcher "Dark" palette, tonal layering from page to component, 10% white hairlines.
- One accent: the G mark pink, always carrying dark ink, never white text.
- Poppins 400 to 700 for everything; JetBrains Mono only for version strings.
- Controls reproduce launcher dimensions exactly (40x22 toggle, 36px segmented control, 80px navbar).
- Proof is interactive reconstruction of launcher UI, never fabricated screenshots or numbers.

## Colors

A near-black blue-slate ladder lit by lavender-white text and a single warm pink.

### Primary
- **G Mark Pink** (goon-pink): the brand mark, primary buttons, toggle on-state, progress fill, icon accents in lists and meta rows, the accented phrase of the hero headline, focus rings, list markers. Tints of it (16% fill, 32% border) mark selected bundle rows, selected tabs and the SkyBlock chip.
- **Pink Lift** (goon-pink-hover): primary hover. It lightens rather than darkens so dark ink keeps contrast (6.8:1).
- **Night Ink** (goon-ink): the only text color allowed on pink (5.2:1 at rest). Also the toggle handle when on.

### Neutral
- **Page** (page): the canvas, navbar (at 86% with blur), launcher title bars and footers, segmented control track, package tab rail.
- **Elevated** (elevated): window panels and setup "part" frames; the first lift off the page.
- **Card** (card): bundle rows, callouts, inline code, the account pill.
- **Component** (component): default button fill, toggle off-state, chips, icon wells, progress track. **Component Hover** (component-hover) is its hover and the selected segment.
- **Hairline** (line) and **Strong Hairline** (line-strong): all dividers, section rules, card and table borders; the strong step frames window panels and toggles.
- **Lavender White** (text): body text. **Heading White** (heading) is reserved for h1 to h3, FAQ questions and version numbers.
- **Slate Secondary** (text-secondary): supporting copy, nav links, captions, descriptions. This is the launcher's secondary lifted for web body contrast (5.9:1 on page, 5.0:1 on component).
- **Slate As Shipped** (text-tertiary): the launcher's original secondary. Decoration only: toggle handle at rest, caption icons, neutral loader dots, the dot field. It is 4.1:1 on page and never carries text.
- **Document Body** (doc-body): paragraph and list text on long-form legal pages, a softer step between text and secondary for sustained reading.
- **Caution Amber** (warn): the in-row warning under an enabled bundle. Status only.

### Named Rules
**The Dark Ink Rule.** Anything filled with G Mark Pink carries Night Ink. White on pink is never used; hover lightens the pink so the pairing keeps its contrast.

**The One Accent Rule.** Pink is the only chromatic accent. Loader dots (Fabric, Ornithe) and the caution amber are data and status colors, not decoration.

**The Lifted Secondary Rule.** Secondary text uses the lifted slate. The launcher's shipped slate stays on non-text marks.

## Typography

**Display Font:** Poppins (with system-ui, sans-serif)
**Body Font:** Poppins
**Label/Mono Font:** JetBrains Mono (version strings only)

**Character:** One geometric sans in four weights, as in the launcher. Bold, tightly tracked headlines over regular body copy at a generous 1.65 line height; hierarchy comes from size and weight, not from a second display face.

### Hierarchy
- **Display** (700, clamp(44px, 5.6vw, 76px), 1.02, -0.025em): the hero h1 only, max 11ch. Document and 404 h1s use the same treatment at clamp(36px, 4.4vw, 54px) and clamp(40px, 5vw, 64px).
- **Headline** (700, clamp(32px, 3.6vw, 46px), 1.1, -0.02em): section titles. The closing download headline steps up to clamp(36px, 4.6vw, 60px).
- **Title** (700, 20 to 24px, -0.01em): setup steps (22px), in-game features (20px), package panel and document h2 (24px). FAQ questions are 600 at 17px.
- **Body** (400, 16px, 1.65): default copy. Lead paragraphs under heads are 18 to 19px in slate secondary, held to 40 to 44ch in the hero and closer; FAQ answers to 68ch.
- **Label** (500 to 600, 12 to 14px): buttons (14px, 500; primary 600), nav links, bundle names (14px, 600), descriptions and captions (12 to 13px), table headers (13px, 500, secondary).
- **Mono** (JetBrains Mono, tabular figures): segmented version options (500, 12px) and the version column of the versions table (600, 17px). Inline code on document pages.

### Named Rules
**The Version-Only Mono Rule.** JetBrains Mono appears only where a version string or code is shown. Labels, numbers in prose and counts stay in Poppins.

**The No Uppercase Rule.** Type is sentence case throughout; there is no tracked uppercase label tier.

## Layout

A centred column of min(1180px, 100% - 48px) (32px gutters under 560px) under a sticky 80px navbar (64px under 560px). The hero is a two-column grid, copy beside a window illustration capped at 540px, top-aligned so the headline holds still while the picker changes height; it stacks under 1020px. Sections are separated by a hairline and 96px of vertical padding (84px under 860px); section heads hold 640px and sit 52px above their content. Setup steps run in three equal columns that stack under 860px; the package browser is a 260px tab rail beside a panel, becoming a wrapping row of tabs under 860px. The in-game section pairs a section head with a hairline-ruled feature list. Document pages are a single 760px column. Inner rhythm is small and app-like: 6 to 8px between rows, 12px clusters, 14px between a control and its context, 28px between groups.

## Elevation & Depth

Depth is tonal first: page, elevated, card and component are successive steps, each edged with a 10% hairline. The navbar goes translucent with a 14px blur and gains a hairline once scrolled. Shadows are reserved for the objects that represent the launcher itself.

### Shadow Vocabulary
- **Window lift** (`box-shadow: 0 40px 80px -30px rgba(0,0,0,.75), 0 12px 28px -12px rgba(0,0,0,.55)`): the launcher window illustration only, so it reads as an app window resting over the page.
- **Selected segment** (`box-shadow: 0 1px 2px rgba(0,0,0,.4)`): the active option in the segmented control, as in the launcher.

### Named Rules
**The Tone Before Shadow Rule.** Separate surfaces with a tonal step and a hairline. A soft shadow appears only on a launcher window or a launcher control that casts one in the app.

## Shapes

Gently rounded and consistent with the launcher: 6px for small pills, chips, segments and the focus ring; 8px for medium buttons, nav links and icon wells; 9px for the segmented track; 10px for large buttons, bundle rows, tabs and callouts; 14px for window panels and setup frames; full pills for the account chip and the toggle (11px on a 22px height). List markers and loader dots are 6 to 8px squares at 2px radius. Icons come from the launcher's set: 2px round-cap strokes at 15 to 22px, filled only for platform logos and the G mark.

## Components

### Buttons
Solid, compact and quiet until pressed, as in the launcher.
- **Shape:** medium 8px radius at 36px minimum height; large 10px radius at 52px, 17px type.
- **Primary:** G Mark Pink fill and border, Night Ink text at 600.
- **Default:** component fill, hairline border, lavender text.
- **Hover / Focus:** fill shifts one step (component-hover, or Pink Lift on primary) over 160ms; default buttons also take the strong hairline; active nudges down 1px; focus is a 2px pink outline at 3px offset.
- **Ghost:** transparent, slate secondary text, 5% white wash on hover. Used for icon-only nav actions.

### Toggle
The launcher switch: 40x22, 11px radius, strong hairline, component fill; a 16px handle in Slate As Shipped slides 18px over 180ms on the expo-out curve. On: pink fill and border, Night Ink handle. Always a `role="switch"` button labelled by its row.

### Segmented Control
36px tall, 3px inset, 9px-radius page-colored track with a hairline; 30px options with 6px radius in mono 12px slate. Selected: component-hover fill, white text, 1px soft shadow. Scrolls horizontally when crowded, with an 18px edge fade mask.

### Bundle Row (signature)
A card-colored row with 10px radius and hairline: 36px icon well, name over description, toggle at the end. Enabled rows take a 32% pink border and a 16% pink icon well with pink icon; a caution note in amber appears under a risky bundle when it is on. The same row is reused in the setup steps and, as a tab, in the package browser.

### Cards / Containers
- **Corner Style:** 14px for windows and frames, 10px for rows and callouts.
- **Background:** elevated for windows and frames, card for rows and callouts; title bars and footers drop back to page.
- **Shadow Strategy:** see Elevation; only the window carries the lift.
- **Border:** strong hairline on windows and the package browser, hairline elsewhere.
- **Internal Padding:** 20px window body, 18px frames and callouts, 28 to 32px package panel.

### Chips
24px tall, 6px radius, component fill, 12px Poppins 500. The SkyBlock chip uses a 16% pink tint with light pink text.

### Progress Track
6px tall, 3px radius, component track with a pink fill that scales from the left. Used for installs in the picker and setup steps.

### Navigation
Sticky 80px bar on 86% page with blur; hairline appears on scroll. Wordmark left (30px tall), slate nav links (14px, 500, 8px radius, 5% wash on hover), then a ghost GitHub icon button and a primary Download. Under 860px the links drop; under 560px the bar is 64px and Download collapses to its icon.

### Dot Field (signature)
A canvas port of the launcher's onboarding ParallaxGrid behind the hero and 404: 26px lattice, 1.6px dots in Slate As Shipped, squared radial falloff to 0.7 peak alpha, 14px drift toward the cursor eased at 0.12 per frame. It pauses offscreen and stays still under reduced motion.

### Write-on Headline (signature motion)
The launcher welcome-screen reveal: the hero h1 is masked by a left-to-right gradient with a soft 12% edge, sweeping over 1700ms on cubic-bezier(.45, 0, .55, 1). Only with JavaScript and without reduced motion. It is the single authored entrance on the site.

### FAQ Rows
Hairline-ruled disclosure rows: 17px 600 questions in heading white, a slate chevron that turns pink and rotates 180 degrees when open, answers in slate at 68ch.

## Do's and Don'ts

### Do:
- **Do** build new surfaces from launcher parts: page/elevated/card/component steps, 10% hairlines, the toggle, segmented control, bundle row and progress track at their launcher dimensions.
- **Do** put Night Ink (#161e36) on every pink fill and lighten to #ec8b96 on hover.
- **Do** use the lifted slate (#8f93a3) for secondary text and keep the shipped slate (#757883) on marks and decoration.
- **Do** keep JetBrains Mono to version strings and code.
- **Do** use icons from the launcher icon sprite at 2px stroke; draw the G mark in pink.
- **Do** show proof as interactive, labelled reconstructions of launcher UI.
- **Do** honour reduced motion: the write-on, dot-field drift and transitions all switch off.

### Don't:
- **Don't** use neon, glow effects or a hero screenshot in a laptop or device frame.
- **Don't** fabricate screenshots, download counts, FPS numbers, user counts or testimonials.
- **Don't** name upstream projects anywhere on the site.
- **Don't** put white text on pink or introduce a second accent hue.
- **Don't** add authored entrance animations beyond the headline write-on.
- **Don't** add tracked uppercase labels or eyebrow text above headings.
- **Don't** lift ordinary cards with shadows; the window lift belongs to launcher windows.

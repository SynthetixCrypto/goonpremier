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
  light-lavender: "#c4c9ea"
  text-secondary: "#8f93a3"
  text-tertiary: "#757883"
  doc-body: "#b9bfdf"
  glow-pink: "rgba(225, 107, 120, .13)"
  glow-lavender: "rgba(120, 132, 220, .06)"
  warn: "#f0b45a"
typography:
  display:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(42px, 6.2vw, 84px)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  display-light:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(42px, 6.2vw, 84px)"
    fontWeight: 300
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(34px, 4.2vw, 54px)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "16px"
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
  mark: "2px"
  track: "3px"
  sm: "6px"
  md: "8px"
  seg: "9px"
  lg: "10px"
  toggle: "11px"
  xl: "14px"
  pill: "999px"
spacing:
  inline: "8px"
  cluster: "12px"
  row: "14px"
  block: "28px"
  blurb-gap: "48px"
  head: "52px"
  section: "120px"
  nav: "80px"
  stage: "720px"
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
  button-outline:
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    padding: "8px 28px"
    height: "52px"
  button-ghost:
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.md}"
  split-download-chevron:
    backgroundColor: "{colors.goon-pink}"
    textColor: "{colors.goon-ink}"
    width: "48px"
    height: "52px"
  download-menu:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.lg}"
    padding: "6px"
  toggle:
    backgroundColor: "{colors.component}"
    rounded: "{rounded.toggle}"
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
  package-tab-selected:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.lg}"
    padding: "8px 10px"
  setup-part:
    backgroundColor: "{colors.elevated}"
    rounded: "{rounded.xl}"
    padding: "18px"
    height: "132px"
  mod-pill:
    backgroundColor: "{colors.card}"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    padding: "0 18px"
    height: "46px"
  blurb-icon-tile:
    textColor: "{colors.goon-pink}"
    rounded: "{rounded.lg}"
    padding: "11px"
    size: "44px"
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
    width: "{spacing.stage}"
  progress-track:
    backgroundColor: "{colors.component}"
    rounded: "{rounded.track}"
    height: "6px"
---

# Design System: Goon Client

## Overview

**Creative North Star: "The Launcher's Front Door"**

The site is assembled from the Goon Client launcher's own parts: its "Dark" theme surfaces, its Poppins type, its toggles, segmented version control, package list, progress track, 80px navbar and icon set. A visitor should recognise the app before they install it. Where the page needs proof, it shows a live, labelled reconstruction of a launcher screen rather than a picture of one.

The page is laid out as a clean, centered product page: a two-weight headline, a split pink download button, and the launcher window set under the hero, tilted back and standing upright as it scrolls in. Atmosphere comes from soft radial light on a fixed layer behind everything (pink from the G mark at the top, faint launcher lavender at the sides), not from the surfaces themselves, which stay flat, tonal and hairline-edged. Motion is one short blur-in for the first screen, the scroll-driven tilt, two slow rows of mod-name pills, and the small state transitions of real controls. The site rejects the generic gamer landing page: no neon, no glowing elements, no hero screenshot in a laptop frame.

**Key Characteristics:**
- Launcher "Dark" palette, tonal layering from page to component, 10% white hairlines.
- One accent: the G mark pink, always carrying dark ink, never white text.
- Centered composition: two-weight hero headline (Poppins 300 then 700), centered section heads, no rules between sections.
- Ambient light lives only on the fixed backdrop: soft pink and lavender radial glows, never on components.
- Controls reproduce launcher dimensions exactly (40x22 toggle, 36px segmented control, 6px progress track, 80px navbar).
- Proof is interactive reconstruction of launcher UI, never fabricated screenshots or numbers.

## Colors

A near-black blue-slate ladder lit by lavender-white text, a single warm pink, and a faint ambient haze of both.

### Primary
- **G Mark Pink** (goon-pink): the brand mark, primary and split download buttons, toggle on-state, progress fill, blurb icon tiles, mod-pill and list markers, focus rings, document list markers. Tints of it (12% in blurb icon tiles, 16% in selected icon wells and the SkyBlock chip, 32% as the border of selected rows and tabs) mark the active and the featured.
- **Pink Lift** (goon-pink-hover): primary hover. It lightens rather than darkens so dark ink keeps its contrast.
- **Night Ink** (goon-ink): the only text color on pink, including the split button's chevron; a 28% ink hairline divides the two halves of the split button. Also the toggle handle when on.

### Neutral
- **Page** (page): the canvas, scrolled navbar (82% with blur), launcher title bars and window footers, segmented control track, package tab rail.
- **Elevated** (elevated): window panels, the package browser and setup "part" frames; the first lift off the page.
- **Card** (card): bundle rows, mod pills, the download menu, callouts, inline code, selected package tab, the account pill.
- **Component** (component): default button fill, toggle off-state, chips, icon wells, progress track. **Component Hover** (component-hover) is its hover, the selected segment and download-menu item hover.
- **Hairline** (line) and **Strong Hairline** (line-strong): dividers inside components, card and table borders, footer rules; the strong step frames windows, the package browser, toggles, outline buttons and the download menu.
- **Lavender White** (text): body text. **Heading White** (heading) is reserved for h1 to h3, FAQ questions and version numbers.
- **Light Lavender** (light-lavender): the light half of a two-weight headline ("Pick your mods.", "Read the code."), always at Poppins 300.
- **Slate Secondary** (text-secondary): supporting copy, nav links, captions, descriptions, footer links. The launcher's secondary lifted for web body contrast.
- **Slate As Shipped** (text-tertiary): the launcher's original secondary. Decoration only: toggle handle at rest, caption icons, neutral loader dots, the 404 dot field. Never carries text.
- **Document Body** (doc-body): paragraph and list text on long-form legal pages.
- **Caution Amber** (warn): the in-row warning under an enabled SkyBlock bundle. Status only.

### Ambient
- **Pink Glow** (glow-pink): a 1100x620 radial at the top center of the fixed backdrop, fading to transparent at 70%.
- **Lavender Glow** (glow-lavender): two 900x700 radials at the left (40%) and right (70%) edges of the fixed backdrop.

### Named Rules
**The Dark Ink Rule.** Anything filled with G Mark Pink carries Night Ink. White on pink is never used; hover lightens the pink so the pairing keeps its contrast.

**The One Accent Rule.** Pink is the only chromatic accent. The lavender glow is the launcher's own text hue at 6% as ambient light, not a second accent; loader dots (Fabric, Ornithe) and caution amber are data and status colors.

**The Backdrop Light Rule.** Glow belongs to the fixed page backdrop only. Components never take colored box-shadows, text-shadows or luminous edges.

**The Lifted Secondary Rule.** Secondary text uses the lifted slate. The launcher's shipped slate stays on non-text marks.

## Typography

**Display Font:** Poppins (with system-ui, sans-serif)
**Body Font:** Poppins
**Label/Mono Font:** JetBrains Mono (version strings and code only)

**Character:** One geometric sans in five weights, as in the launcher. Headlines pair a light lavender first phrase with a bold white answer; body copy is regular at a generous 1.65 line height. Hierarchy comes from size and weight, not from a second display face.

### Hierarchy
- **Display** (700, clamp(42px, 6.2vw, 84px), 1.04, -0.03em): the hero h1, centered, max 15ch. Its first phrase is set as **Display Light** (300, Light Lavender). Document h1s use clamp(36px, 4.4vw, 54px) and the 404 h1 clamp(40px, 5vw, 64px), both -0.025em.
- **Headline** (700, clamp(34px, 4.2vw, 54px), 1.1, -0.025em): centered section titles. The closing download headline steps up to clamp(34px, 4.6vw, 60px) at -0.03em and may take a Display Light phrase.
- **Title** (700, 21 to 24px, -0.01em): blurb titles (21px), setup steps (22px), package panel and document h2 (24px). FAQ questions are 600 at 17px.
- **Lead** (400, 18px, 1.65, slate secondary): paragraphs under section heads, the closer and the 404. The hero subtitle is 19px (17px under 560px), held to 46ch.
- **Body** (400, 16px, 1.65): default copy; blurb and setup text in slate secondary; FAQ answers to 68ch.
- **Label** (500 to 600, 12 to 15px): buttons (14px, 500; primary 600; large 17px), nav links, mod pills (15px, 500), bundle names (14px, 600), descriptions and captions (12 to 13px), table headers (13px, 500, secondary), footer column heads (14px, 600).
- **Mono** (JetBrains Mono, tabular figures): segmented version options (500, 12px), the version column of the versions table (600, 17px), inline code on document pages.

### Named Rules
**The Two-Weight Headline Rule.** A display or closing headline may split into a light phrase (300, Light Lavender) followed by a bold one (700, Heading White). Weight changes, family never does.

**The Version-Only Mono Rule.** JetBrains Mono appears only where a version string or code is shown. Labels, counts and numbers in prose stay in Poppins.

**The No Uppercase Rule.** Type is sentence case throughout; there is no tracked uppercase label tier and no eyebrow above headings.

## Layout

A centered column of min(1180px, 100% - 48px) (100% - 32px under 560px) under a sticky 80px navbar (64px under 560px). The hero is a single centered stack: headline, subtitle, a centered row of a split download button and an outline GitHub button, a one-line requirements note, then the launcher window at min(720px, 100%) 64px below (44px under 560px), where both buttons go full width. Sections carry 120px top and 40px bottom padding (88px and 24px under 860px) with no dividing rules; section heads are centered, max 720px, 52px above their content. Feature blurbs run in three equal columns with 48px gaps, stacking to one 520px column under 1020px. The mod-pill marquee runs full bleed with a 12% fade at each edge. Setup steps are three columns stacking under 860px; the package browser is a 260px tab rail beside a panel, becoming a wrapping row of tabs under 860px. The closing section is centered with 140px of padding. The footer is a 2fr 1fr 1fr grid (brand, product links, legal), becoming two columns with the brand spanning both under 860px, over a hairline-ruled base row. Document pages are a single 760px column. Inner rhythm is small and app-like: 6 to 8px between rows, 12px clusters, 14px between a control and its context, 28px between groups.

## Elevation & Depth

Depth is tonal first: page, elevated, card and component are successive steps, each edged with a hairline. Light comes from the fixed backdrop of soft radial glows, which never moves with content. The navbar is transparent with a 14px blur at the top and gains an 82% page fill and a hairline once scrolled. The hero window sits in 3D: a 1800px perspective, tilted back up to 20 degrees from its top edge and returning to upright as it scrolls into view. Shadows are reserved for objects that float: launcher windows and the download menu.

### Shadow Vocabulary
- **Window lift** (`box-shadow: 0 40px 80px -30px rgba(0,0,0,.75), 0 12px 28px -12px rgba(0,0,0,.55)`): launcher window illustrations.
- **Stage lift** (`box-shadow: 0 60px 120px -40px rgba(0,0,0,.8), 0 0 0 1px rgba(255,255,255,.04)`): the tilted hero window, deeper so it reads as standing off the page.
- **Menu drop** (`box-shadow: 0 24px 48px -16px rgba(0,0,0,.7)`): the download menu popover.
- **Selected segment** (`box-shadow: 0 1px 2px rgba(0,0,0,.4)`): the active option in the segmented control, as in the launcher.

### Named Rules
**The Tone Before Shadow Rule.** Separate surfaces with a tonal step and a hairline. Shadows are black and soft, and appear only on a launcher window, a popover menu, or a launcher control that casts one in the app.

## Shapes

Gently rounded and consistent with the launcher: 6px for chips, segments and the focus ring; 8px for medium buttons, nav links, icon wells and menu items; 9px for the segmented track; 10px for large buttons, bundle rows, tabs, mod pills, blurb icon tiles, the download menu and callouts; 14px for window panels, the package browser and setup frames. Two radii come straight from launcher component dimensions: the toggle's 11px (half its 22px height) and the progress track's 3px (half its 6px height). The split download button squares its inner corners so the two halves read as one 10px-radius button. List markers, mod-pill markers and loader dots are 6 to 8px squares at 2px radius. Icons come from the launcher's sprite: 2px round-cap strokes at 15 to 22px, filled only for platform logos and the G mark.

## Components

### Buttons
Solid, compact and quiet until pressed, as in the launcher.
- **Shape:** medium 8px radius at 36px minimum height; large 10px radius at 52px, 17px type.
- **Primary:** G Mark Pink fill and border, Night Ink text at 600.
- **Default:** component fill, hairline border, lavender text.
- **Outline:** 2% white wash with a strong hairline; 6% wash and a 26% border on hover. The GitHub companion to a download.
- **Ghost:** transparent, slate secondary text, 5% white wash on hover. Icon-only nav actions.
- **Hover / Focus:** fill shifts one step over 160ms; active nudges down 1px; focus is a 2px pink outline at 3px offset.

### Split Download Button (signature)
A large primary button labelled for the visitor's detected OS, fused to a 48px chevron half by squared inner corners and a 28% Night Ink divider. The chevron opens a card-colored menu (10px radius, strong hairline, 6px inset, menu drop shadow) of OS rows: icon, name, and a 12px slate sub-line. The chevron rotates 180 degrees when open. Always paired with an outline GitHub button; both go full width under 560px.

### Tilted Stage (signature motion)
The live launcher picker at 720px under the hero, tilted back with rotateX up to 20 degrees from its top edge. The tilt is mapped to scroll position and reaches upright as the window nears the upper part of the viewport. Off under reduced motion, where it stays upright.

### First-Screen Entrance
One blur-in for the first screen only: 10px blur and 10px rise to rest over 700ms on the expo-out curve, staggered 0, 80 and 160ms for headline, subtitle and buttons, then 260ms and 900ms for the stage. JavaScript and motion-permitting only. No other authored entrances.

### Mod-Name Marquee
Two full-bleed rows of card-colored pills (46px, 10px radius, hairline, 15px 500 with an 8px pink square marker) drifting in opposite directions over 70s and 80s. Both pause on hover. Under reduced motion they stop and wrap as centered static rows with the duplicate tracks hidden.

### Feature Blurbs
Three columns of icon, title and slate copy, no card around them. The icon sits in a 44px pink-tinted tile (12% pink, 10px radius, pink 22px stroke icon).

### Toggle
The launcher switch: 40x22, 11px radius, strong hairline, component fill; a 16px handle in Slate As Shipped slides 18px over 180ms on the expo-out curve. On: pink fill and border, Night Ink handle. Always a `role="switch"` button labelled by its row.

### Segmented Control
36px tall, 3px inset, 9px-radius page-colored track with a hairline; 30px options with 6px radius in mono 12px slate. Selected: component-hover fill, white text, 1px soft shadow. Scrolls horizontally when crowded, with an 18px edge fade mask.

### Bundle Row and Package Tabs
A card-colored row with 10px radius and hairline: 36px icon well, name over description, toggle at the end. Enabled rows take a 32% pink border and a 16% pink icon well with pink icon; an amber caution appears under SkyBlock when on. The package browser reuses the row as a tab (selected: card fill, 32% pink border) on a page-colored rail, beside a panel listing packages in up to three columns with pink square markers.

### Setup Parts
132px elevated frames (14px radius, hairline, 18px padding), each holding the one launcher control a step uses: the Add Account button, a bundle row, or a status line with progress track beside Play.

### Progress Track
6px tall, 3px radius, component track with a pink fill that scales from the left. Installs in the picker and setup steps.

### Chips
24px tall, 6px radius, component fill, 12px Poppins 500. The SkyBlock chip uses a 16% pink tint with light pink text.

### Navigation
Sticky 80px bar, transparent with blur at the top; 82% page fill and a hairline once scrolled. Wordmark left (30px tall), centered slate nav links with 16px icons (14px, 500, 8px radius, 5% wash on hover), then a ghost GitHub icon button and a primary Download. Under 860px the links drop; under 560px the bar is 64px and Download collapses to its icon.

### Footer
Multi-column grid on 60% page over a hairline: wordmark with the one-line tagline, then titled link columns (14px 600 heads, slate links that brighten on hover), then a hairline-ruled base row for copyright and the non-affiliation line.

### FAQ Rows
Hairline-ruled disclosure rows in an 820px column: 17px 600 questions in heading white, a slate chevron that turns pink and rotates 180 degrees when open, answers in slate at 68ch.

### Dot Field (404 only)
A canvas port of the launcher's onboarding ParallaxGrid behind the 404: 26px lattice, 1.6px dots in Slate As Shipped, squared radial falloff to 0.7 peak alpha, 14px drift toward the cursor. Pauses offscreen, still under reduced motion.

## Do's and Don'ts

### Do:
- **Do** build new surfaces from launcher parts: page/elevated/card/component steps, hairlines, the toggle, segmented control, bundle row and progress track at their launcher dimensions.
- **Do** put Night Ink (#161e36) on every pink fill and lighten to #ec8b96 on hover.
- **Do** center hero and section heads, and split a display headline into a Poppins 300 Light Lavender phrase and a Poppins 700 phrase when it has two beats.
- **Do** offer downloads as the split pink button with its OS menu, beside an outline GitHub button.
- **Do** keep ambient light on the fixed backdrop: pink radial at the top, lavender at 6% at the sides.
- **Do** use the lifted slate (#8f93a3) for secondary text and keep the shipped slate (#757883) on marks and decoration.
- **Do** keep JetBrains Mono to version strings and code.
- **Do** use icons from the launcher icon sprite at 2px stroke; draw the G mark in pink.
- **Do** show proof as interactive, labelled reconstructions of launcher UI.
- **Do** honour reduced motion: the blur-in, tilt, marquee drift, dot field and transitions all switch off.

### Don't:
- **Don't** use neon, colored glows on components or text, or a hero screenshot in a laptop or device frame.
- **Don't** fabricate screenshots, download counts, FPS numbers, user counts or testimonials.
- **Don't** name upstream projects (OneClient, OneConfig, Polyfrost or any other) anywhere on the site.
- **Don't** put white text on pink or introduce a second accent hue.
- **Don't** add authored entrance animations beyond the single first-screen blur-in.
- **Don't** separate sections with horizontal rules; spacing and centered heads do that work.
- **Don't** add tracked uppercase labels or eyebrow text above headings.
- **Don't** lift ordinary cards with shadows; shadows belong to launcher windows and popover menus.

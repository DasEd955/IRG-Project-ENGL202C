---
name: "From Project to Company"
description: "A six step Internet Resource Guide, documented like an electronic component datasheet."
colors:
  paper: "#ffffff"
  panel: "#f3f6f4"
  ink: "#14181c"
  ink-2: "#45505a"
  rule: "#c7d0cb"
  green: "#0d5c3f"
  green-deep: "#0a4a33"
  green-tint: "#e6f0eb"
  green-line: "#8fbfa9"
  silk: "#ffffff"
  silk-2: "#cfe3d9"
  pad: "#b8dccb"
  copper: "#8c4a12"
  copper-tint: "#f8ede3"
  copper-line: "#c99a6e"
  focus-on-green: "#ffd84d"
typography:
  display:
    fontFamily: "Archivo, Public Sans, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1.6rem + 2.8vw, 3.75rem)"
    fontWeight: 850
    lineHeight: 1
    letterSpacing: "-0.03em"
  part-id:
    fontFamily: "Archivo, Public Sans, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.2rem + 2.2vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Archivo, Public Sans, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.4rem + 1.4vw, 2.375rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Archivo, Public Sans, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 750
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title-sm:
    fontFamily: "Archivo, Public Sans, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "lnum"
  label:
    fontFamily: "Archivo, Public Sans, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.6
    letterSpacing: "0.06em"
rounded:
  pin: "2px"
  base: "3px"
spacing:
  space-1: "0.25rem"
  space-2: "0.5rem"
  space-3: "0.75rem"
  space-4: "1rem"
  space-5: "1.5rem"
  space-6: "2rem"
  space-7: "3rem"
  space-8: "4.5rem"
components:
  button-primary:
    backgroundColor: "{colors.silk}"
    textColor: "{colors.green-deep}"
    rounded: "{rounded.base}"
    padding: "0 1.5rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.green-tint}"
    textColor: "{colors.green-deep}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.silk}"
    rounded: "{rounded.base}"
    padding: "0 1.5rem"
    height: "3rem"
  button-quiet-hover:
    backgroundColor: "{colors.green-deep}"
    textColor: "{colors.silk}"
  band:
    backgroundColor: "{colors.green}"
    textColor: "{colors.silk}"
    padding: "0.75rem clamp(1rem, 0.5rem + 2.5vw, 2.5rem)"
  part-tile:
    backgroundColor: "{colors.green}"
    textColor: "{colors.silk}"
    rounded: "{rounded.base}"
    size: "5rem"
  pin:
    backgroundColor: "{colors.green}"
    textColor: "{colors.silk}"
    rounded: "{rounded.pin}"
    height: "1.375rem"
  spec-row-label:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    width: "9.5rem"
  callout:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "0.75rem 1rem"
  callout-deadline:
    backgroundColor: "{colors.green-tint}"
    textColor: "{colors.green}"
  callout-cost:
    backgroundColor: "{colors.copper-tint}"
    textColor: "{colors.copper}"
  callout-warning:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  step-nav-link:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "1rem"
  step-nav-link-hover:
    backgroundColor: "{colors.green}"
    textColor: "{colors.silk}"
  nav-link:
    textColor: "{colors.ink}"
    height: "2.75rem"
    padding: "0 0.75rem"
  nav-link-active:
    textColor: "{colors.green}"
---

# Design System: From Project to Company

## Overview

**Creative North Star: "The Component Datasheet"**

Every resource in the guide is documented the way an electronic part is documented: a solder mask green header band carrying the part ID, a ruled Identifying Information table in a fixed position, then the description. The reader is an engineering student who already reads datasheets fluently; the system borrows that literacy so legal and business steps feel like parts to be specified, not paperwork to be feared. Consistency is the craft: the same band, the same table, the same labels, in the same order, on every resource page.

The page is a white reading ground with near black ink. Green is structural, never decorative: header bands, section opener tiles, numbered pins, the active rail in the contents sidebar, link color, and the focus ring. Copper is a single semantic signal reserved for prices and fees. Depth comes from rules, not shadows: a heavy 3px top rule opens every table and list, hairlines separate rows, and a pin-pad strip under each green band is the one ornament the world allows.

Density is that of a reference document: a 17px body at a 58ch measure, compact uppercase Archivo labels, tabular numerals, and a sticky contents rail from 1024px. Print is a first class output: bands and tiles drop to black outlines and link addresses are written out.

**Key Characteristics:**
- White paper, near black ink, solder mask green for structure, copper only for money.
- Ruled spec tables: 3px ink top rule, 1px hairline rows, uppercase tracked Archivo row labels.
- Green header band with the part ID set large and a pin-pad strip along its lower edge.
- Flat surfaces: no drop shadows anywhere; hierarchy comes from rules, tint panels, and weight.
- Small, consistent corners (3px), tighter still on pins (2px).
- Authored 20px line icons on a 1.75 stroke; the label word always travels with the icon.

## Colors

A restrained datasheet palette: one structural green, one semantic copper, and a cool ink and hairline neutral set on white.

### Primary
- **Solder Mask Green** (`green`): header bands, the landing hero, part title tiles, numbered pins, link text, list markers, the active contents rail mark, the active primary nav underline, step navigation hover fill, and the focus ring on white.
- **Deep Solder Mask** (`green-deep`): the 6px base edge under bands and the hero, link hover, quiet button hover fill, and primary button text.
- **Green Tint** (`green-tint`): deadline callouts, text selection, the targeted glossary entry, and primary button hover.
- **Green Line** (`green-line`): deadline callout border and the dashed group outline in the roadmap block diagram.
- **Silkscreen White** (`silk`) and **Silkscreen Grey Green** (`silk-2`): text on green. `silk` for primary text and links; `silk-2` for band codes, the step counter, breadcrumb separators and current item, tile labels, and the hero subtitle.
- **Pin Pad** (`pad`): only in the repeating pin-pad strip under bands and the hero, at 0.55 opacity.

### Secondary
- **Copper** (`copper`): price and fee lines only: cost rows in the Identifying Information table, money cells in cost tables, cost figures on the roadmap diagram, and the cost callout label. Conditions that sit next to a price (for example "Issued immediately online") stay in ink.
- **Copper Tint** (`copper-tint`) and **Copper Line** (`copper-line`): background and border of the cost callout.

### Tertiary
- **Signal Yellow** (`focus-on-green`): the focus ring inside green bands and the hero, where the green ring would vanish.

### Neutral
- **Paper** (`paper`): the reading ground, warning callout fill, and step navigation cards at rest.
- **Panel** (`panel`): the default callout fill, the example block fill, the footer, and the contents toggle hover. A faintly green tinted grey.
- **Ink** (`ink`): body text, headings, and every structural rule: the 3px table top rule, the 2px h2 opener rule, the step navigation and diagram block borders, and the warning callout border.
- **Secondary Ink** (`ink-2`): spec row labels, column headers, URLs printed beside link text, captions, sub entries in the contents rail, the revision line.
- **Hairline** (`rule`): row dividers, the header bottom border, the contents rail line, callout borders, and figure frames.

### Named Rules
**The Copper Is Money Rule.** Copper marks a price, a fee, or the word Free in a cost line, and nothing else. It is never a link color, a heading color, or an accent.

**The Green Is Structure Rule.** Green marks where the reader is and what opens a section: bands, tiles, pins, the active rail, links. It is never a large decorative fill inside the reading column.

**The Word Carries It Rule.** Every color signal travels with a word and an icon (Deadline, Cost, Warning; Step 3 of 6). Color only reinforces meaning; it never carries it alone. Every text and background pair meets WCAG 2.1 AA.

## Typography

**Display Font:** Archivo (self hosted variable woff2, weights 100 to 900), falling back to Public Sans and system-ui
**Body Font:** Public Sans (self hosted variable woff2, roman and italic), falling back to system-ui
**Label Font:** Archivo, uppercase and tracked. There is no monospace face in the system.

**Character:** Archivo's grotesque width and heavy weights (750 to 850) give part IDs, tiles, and headings the stamped authority of package markings; Public Sans keeps long abstracts plain and readable. Numerals are lining throughout and tabular in tables, pins, and tiles.

### Hierarchy
- **Display** (850, `step-4` clamp 2.25 to 3.75rem, line height 1, -0.03em): the landing hero title only.
- **Part ID** (800, clamp 1.75 to 2.75rem, line height 1, 0.01em, uppercase): the resource code in the band, the largest mark on a resource page.
- **Headline** (800, `step-3` clamp 1.75 to 2.375rem, line height 1.15, -0.02em): page H1s, part title names, and landing section H2s.
- **Title** (750, 1.5rem, line height 1.2, -0.01em): content H2s, each opened by a 2px ink rule.
- **Title Small** (700, 1.25rem): H3s; abstract question headings are set in green.
- **Body** (400, 1.0625rem / 17px, line height 1.6): reading text at a 58ch measure. Lede paragraphs step to 1.125rem; the hero lede to 1.1875rem.
- **Label** (700 to 800, 0.8125rem, 0.06em to 0.08em tracking, uppercase): spec row labels, table captions, column headers (0.75rem), callout labels, the contents heading, band codes, step navigation direction words, and the revision line. Tile labels go to 0.6875rem at 0.12em.

### Named Rules
**The Stamped Label Rule.** Labels are Archivo, uppercase, 700 to 800, tracked 0.06em to 0.08em, at 0.8125rem or smaller. They name a field or a state; they never sit above a heading as a decorative tagline.

**The Tabular Figures Rule.** Any number a reader compares (step numbers, pins, prices, table values) is set with tabular numerals.

## Layout

A single centered wrap of 82rem with a fluid gutter (clamp 1rem to 2.5rem). Interior pages use a two column grid from 64rem: a 16.5rem sticky contents rail and a fluid main column, separated by a 4.5rem gap. Below 64rem the rail collapses behind a full width toggle button (with JavaScript) above the content. The document column caps at 48rem; paragraphs, list items, callout text, and definitions cap at 58ch.

The resource page order is fixed: band (breadcrumb, part ID, "Step N of 6"), H1 with step tile, Identifying Information table directly under the H1, optional figure, "Before you start" callouts, abstract, step navigation. The landing page sets a green hero with title, lede, actions, and a silkscreen cost table in a 1.35fr / 1fr split from 60rem.

Spacing follows an eight step scale from 0.25rem to 4.5rem. Prose blocks stack at 1rem; H2 openers sit 3rem below the previous block; step navigation sits 4.5rem below the content. Breakpoints in use: 30rem (stack tiles and callouts), 40rem (primary nav becomes one sideways scrolling row; spec rows stack), 48rem (glossary two column), 52rem (footer two column), 60rem (home grids, diagram), 64rem (contents rail).

## Elevation & Depth

The system is flat. No surface carries a drop shadow. Depth and grouping come from rule weight (3px ink top rules open tables, lists, the footer, and the contents heading; 2px ink rules open H2s; 1px hairlines divide rows), from tint panels (panel, green tint, copper tint), and from the green band sitting on its 6px deep green base with the pin-pad strip beneath. The only box-shadow in the code is a flat horizontal tint extension on a targeted glossary entry, which widens the highlight rather than lifting it.

### Named Rules
**The Ruled Not Raised Rule.** Hierarchy is drawn with rules and tints, never shadows. A new container gets a hairline or a heavy top rule, not elevation.

## Shapes

Corners are small and uniform: 3px on tiles, buttons, callouts, cards, the contents toggle, and the diagram blocks; 2px on pins and diagram number tiles. Borders are the main form language: 1px ink on step navigation cards and the toggle, 2px ink on diagram blocks and warning callouts, 2px dashed green line around diagram groups, 1px dashed secondary ink around unconfirmed values. Chevrons and arrowheads are drawn with CSS borders; icons are authored 20px line SVGs (1.75 stroke, round caps). The pin-pad strip is a repeating 10px pad every 24px along the band's lower edge.

## Components

### Buttons
Used only on green, in the landing hero.
- **Shape:** gently squared (3px), 3rem tall, 1.5rem side padding, 2px silkscreen border, Archivo 750.
- **Primary:** silkscreen fill with deep green text; hover fills with green tint.
- **Quiet:** transparent with silkscreen text; hover fills with deep green.
- **Focus:** 3px signal yellow outline at 2px offset, because the button sits on green.

### Identifying Information Table (signature)
The datasheet block. Same four rows (URL, Publisher, Cost, Last verified), same order, same position directly under the H1 on all six resource pages.
- **Rules:** 3px ink top, 1px ink bottom, hairline rows, no vertical rules, no fill.
- **Caption:** uppercase label with a green numbered tag ("Table 1.").
- **Row labels:** 9.5rem column of secondary ink uppercase labels.
- **Cost rows:** price and fee lines in copper, 650 weight; conditions stay in ink.
- **URL row:** link text, then the bare host in secondary ink, then the external icon and a hidden "(external site)".
- **Unconfirmed value:** a dashed outline italic "Not yet confirmed".
- **Variants:** column headed tables for steps and costs (step number in green Archivo 800); a silkscreen version in the hero with white rules and large Archivo cost figures. Below 40rem resource rows stack label over value.

### Header Band (signature)
Full width green band under the running head on interior pages: breadcrumb with drawn chevrons on the left, a location code on the right ("Front matter", "Section 1 of 2, steps 1 to 3"). On resource pages the part ID is set large with "Step N of 6" beside it. A 6px deep green base and the pin-pad strip run along the lower edge. Focus inside the band is signal yellow.

### Part Title Tile
A 5rem green square tile (4rem under 30rem) with a tiny "Step" label in silkscreen grey green and the step number at 2.5rem Archivo 800, set beside the H1 name. It has no shadow. In print it becomes a 2px black outline.

### Callouts
- **Structure:** a 7.5rem label column (icon plus uppercase word) and a text column capped at 58ch; stacks under 30rem. 3px corners, 0.75rem by 1rem padding.
- **Deadline:** green tint fill, green line border, green label.
- **Cost:** copper tint fill, copper line border, copper label.
- **Warning:** white fill with a 2px ink border and ink label. No amber.

### Example Block
A worked example on Turn It Into Experience (a sample resume entry or interview answer): panel fill, a hairline border on all four sides, 3px corners, 1rem by 1.5rem padding, matching the default callout. An uppercase green Archivo label names the example, and the line under it, which says the example is fictional, is set in secondary ink italic.

### Navigation
- **Running head:** white, hairline bottom border; a green 2.25rem chip mark beside the Archivo 800 title.
- **Primary nav:** Archivo 600 links, 2.75rem tall targets, a 3px bottom bar: hairline on hover, green on the current page with weight 750. Section links carry a numbered green pin. Below 40rem the nav becomes one sideways scrolling row that snaps to whole items, opens scrolled to the current page, and fades only the edge that has more items past it.
- **Contents rail:** heading in uppercase label style over a 3px ink rule; group links 700; sub entries in secondary ink inside a 2px hairline rail; the current entry turns green 800 with a 4px green mark on the rail.

### Step Navigation
Previous and next cards in an auto fit grid (min 14rem): 1px ink border, 3px corners, 1rem padding, uppercase direction word over an Archivo 700 title, green chevron icon. Hover fills the card green with silkscreen text over 120ms ease out.

### Roadmap Block Diagram
The landing page's functional block diagram: two dashed green line groups joined by an ink connector and arrowhead, each holding three 2px ink bordered blocks with a green number tile, Archivo 750 name, and a copper cost line, joined by 2px ink signal lines. Hover fills the block green and inverts the number tile.

### Footer
Panel fill under a 3px ink rule. Title, authorship, the independence statement, and an uppercase revision line ("Last updated" with the full date); disclaimer and reference links in the second column from 52rem.

## Do's and Don'ts

### Do:
- **Do** open every table, ruled list, and footer with a 3px ink top rule and divide rows with 1px hairlines (`rule`).
- **Do** put the Identifying Information table directly under the H1, with the same four labels in the same order, on every resource page.
- **Do** set field names in Archivo uppercase at 0.8125rem, 700, tracked 0.06em to 0.08em.
- **Do** color price and fee lines copper (`copper`) and leave conditions in ink.
- **Do** pair every colored callout with its label word and authored icon.
- **Do** use a 3px solid green focus ring at 2px offset on white, and signal yellow (`focus-on-green`) inside green bands.
- **Do** keep reading text at 17px with a 58ch measure and line height 1.6.
- **Do** keep corners at 3px (2px on pins) and transitions at 120ms ease out on color only.

### Don't:
- **Don't** add drop shadows to tiles, cards, callouts, or buttons; depth is drawn with rules.
- **Don't** use copper for links, headings, or emphasis that is not money.
- **Don't** add hues beyond green, copper, ink, and signal yellow; amber and other warning colors are not part of the palette.
- **Don't** fill large areas of the reading column with green; green is for bands, tiles, pins, and state.
- **Don't** place small uppercase taglines above headings; labels name fields and states only.
- **Don't** use Penn State logos or an official university look; a reader must not mistake this for a university page.

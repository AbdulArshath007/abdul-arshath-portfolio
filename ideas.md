# Portfolio Design Directions

## Three possible directions

### 1. Cut-Paper Voltage
**Very Brief Intro:** A black, white, and signal-red editorial system that feels sliced from printed posters, using oversized type, sharp panels, and physical paper-like movement rather than familiar game UI. It should feel urgent, authored, and built for navigating work.

**Probability:** 0.07

### 2. Transit Signal Archive
**Very Brief Intro:** A wayfinding-inspired portfolio that uses route diagrams, platform signage, and civic typography to present projects as stops on a creative career line. The emotional register is precise, infrastructural, and quietly cinematic.

**Probability:** 0.03

### 3. Monochrome Field Notes
**Very Brief Intro:** A high-contrast lab notebook that combines photocopied marks, technical annotations, and restrained color cues. It prioritizes process, evidence, and the hand-made feeling of an evolving workstation.

**Probability:** 0.09

## Chosen approach: Cut-Paper Voltage

### Design Movement

**Constructivist poster design crossed with contemporary editorial motion graphics.** The site translates the supplied reference's high-level speed, contrast, and asymmetry into a distinct portfolio language instead of replicating its proprietary interface, characters, names, or layouts.

### Core Principles

1. **Kinetic hierarchy:** Information arrives in decisive, compact transitions, with immediate feedback for every menu selection.
2. **Asymmetric storytelling:** Sections are built from overlapping diagonal planes, side rails, vertical type, and deliberately off-axis compositions rather than centered cards.
3. **Printed energy, digital precision:** Flat inks, stipple fields, and cut-paper silhouettes create tactility while animation remains crisp and responsive.
4. **Content is the spectacle:** The visual system amplifies Abdul's projects, skills, and links; it never buries them under decoration.

### Color Philosophy

The interface treats **signal red (`#EE1D2E`)** as an action color: it denotes focus, movement, and the selected path. Black establishes theatrical negative space and editorial authority, while warm white (`#F5F1E8`) supplies reading clarity and a printed-stock quality. Small charcoal and red halftone fields add depth without gradients.

### Layout Paradigm

The page behaves like a **sequenced control deck**. A fixed angled navigator occupies the left edge on larger screens, while the active content takes over a flexible stage to the right. Project cards break their own boundaries, landing at irregular angles on a magazine-like vertical track. On mobile, the side navigator compresses into a horizontal command strip.

### Signature Elements

1. **Cut-paper slices:** Solid, angular background planes with torn/notched corners.
2. **Signal stars and shards:** Small geometric markers that travel during transitions and mark selected work.
3. **Halftone fields:** Dot screens behind high-impact headings and large content blocks.

### Interaction Philosophy

Interaction should feel like choosing a track on a live control surface. Hovering a menu item previews its color field; activating it makes the target section snap into focus with a brief red wipe. Keyboard focus is overt and graphic, never subtle or hidden.

### Animation

Menu and section transitions use snappy, transform-only movement with an editorial `cubic-bezier(0.23, 1, 0.32, 1)` easing. Content enters in 40–70ms cascades from a slight offset; selected menu labels receive a short one-time kick and a red slash sweeps across the active content. Geometric particles drift on a slow independent loop. All non-essential movement is disabled for reduced-motion preferences.

### Typography System

**Bebas Neue** carries headings, navigation, and numeric labels in tight all-caps vertical rhythm. **Barlow Condensed** handles strong secondary labels and project metadata. **IBM Plex Mono** is reserved for technical details, timestamps, and links. The display type is frequently rotated or split across lines; body copy remains upright, spacious, and highly legible.

### Brand Essence

**Abdul Arshath is a builder of AI experiments and sharp digital experiences for people who want software with point of view.**

Personality: **incisive, curious, kinetic.**

### Brand Voice

Headlines are short, declarative, and slightly charged. CTAs sound like commands from an instrument panel; microcopy offers context without generic filler.

Example headline: **"Make the interface answer back."**

Example CTA: **"Open the project file"**

### Wordmark & Logo

The mark is a **split monogram**: an angular `A` cleaved by a red diagonal signal bar, forming a compact emblem that can sit beside the name or stand alone as a favicon. The wordmark uses a custom tracked display treatment with the final letter breaking the baseline.

### Signature Brand Color

**Signal Red — `#EE1D2E`**

## Style Decisions

- The desktop view retains a persistent control-deck navigator with selected route status and command language.
- Each project uses a distinct constructivist/technical image language and a deliberately irregular panel rhythm.
- Signal Red remains the interaction and movement color, while black and warm white carry most reading structure.
- A recurring route navigator and split-A monogram act as functional control-deck and brand signals throughout the experience.
- Each route is a separately labelled file state with a persistent control deck, vertical route status, and repeated split-A stamp.
- Print tactility is carried by stipple fields, notched cut-paper markers, signal shards, and irregular build-file rotation rather than smooth gradients.

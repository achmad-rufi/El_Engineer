# Design Direction: Achmad Ma'rufi Siddiq Portfolio

## Design Read
Reading this as: Electrical Engineering & Embedded Systems CV/Portfolio for engineering recruiters and technical collaborators, in a clean technical dark-slate style (inspired by engineering instrumentation and technical datasheets without cyberpunk neon or particle clutter), dial ENERGY 2 / RHYTHM 2 / MOTION 2.

## Dials
- **ENERGY: 2** (clear technical hierarchy and confident display name without glitch or neon glow)
- **RHYTHM: 2** (deliberate variation across sections: asymmetric hero, 2-column education/experience split, specification-style skills matrix, filterable project grid with detail dialog, 2-column contact block)
- **MOTION: 2** (one-time scroll reveal on sections/cards, crisp hover/dialog transitions, and a subtle low-contrast oscilloscope waveform in the hero background with an explicit pause control; respects `prefers-reduced-motion`)

## Color Palette (2 core + 1 accent)
- **Base background:** `#0B0F14`
- **Elevated surface:** `#121821` (secondary surface `#18202C`)
- **Primary text:** `#F1F5F9` (17.54:1 on `#0B0F14`, 16.27:1 on `#121821`)
- **Secondary text:** `#9CA3AF` (7.57:1 on `#0B0F14`, 7.02:1 on `#121821`)
- **Interactive border:** `#64748B` (3.74:1 on `#121821`, hairline dividers `#243041`)
- **Single deliberate accent:** `#38BDF8` (8.97:1 on `#0B0F14`, 8.32:1 on `#121821`, `#0B0F14` text on `#38BDF8` 8.97:1), reserved for primary CTA, active filter/focus state, and key external links.

## Typography
- **Sans (`IBM Plex Sans`):** crisp, technical editorial legibility across headings and body prose.
- **Mono (`IBM Plex Mono`):** compact technical metadata (GPA, dates, component stacks, project index numbers) rather than oversized all-caps headings.

## Radii & Structure
- Consistent crisp radii: `6px` for buttons, inputs, and tags; `10px` for cards and dialogs; `50%` only where an avatar frame is circular (`8px` portrait frame chosen to match datasheet framing).
- Identity motif: hairline borders, numbered technical section indices (`01` to `04`), and verified hardware schematics/photos replacing stock art.

# Nutrient Cycles — lesson plan and build notes

## Brief

A single-page, self-contained lesson site for **Cambridge IGCSE Biology 0610, section 19.3 Nutrient cycles**, built in the visual and structural idiom of `biology-JH/monohybrid_inheritance` but with its own content, palette accents and interactions. The page is static: plain HTML, CSS and ES modules with no build step. Vercel copies the files into `dist/` using the command in `vercel.json`.

## Audience and scope

- IGCSE learners preparing for Paper 4 (Extended) and Paper 2 (Core).
- Core 19.3.1 is taught first (stops 01–08), then Supplement 19.3.2–19.3.3 (stops 09–18).
- Stop 19 applies eutrophication from Supplement 20.3.4 to the nitrogen story. It is labelled **Extra · 20.3.4**, never presented as part of 19.3.
- Every stop carries a visible `Core` or `Extended` tag and its syllabus code. The coverage table at the top of the page quotes the official wording and links each requirement to the stop that teaches it.

## Page structure

1. **Hero** — title, scope chips, three promises (simulations, bilingual terms, exam checks), a direct link to the starter.
2. **Sticky navigation** — Part 1, Key terms, Part 2, Carbon lab, Nitrogen lab, Microbes, Plenary, plus a live progress bar that counts stops scrolled past.
3. **Part 1 — Core 19.3.1**
   - Starter: "A carbon atom's journey", a five-question branching story with instant feedback.
   - What / Why / How objectives.
   - Key terms: 16 English–Traditional Chinese pairs in a table, plus a shuffleable flash-card deck with a web-sourced picture on every card and a collapsible Wikimedia Commons credits panel.
   - Syllabus coverage panel: official Core/Extended wording, scope tags, stop links and progress per row.
   - Eight teaching stops: overview, photosynthesis, feeding, respiration, decomposition, fossil fuels, combustion, the whole cycle.
4. **Part 2 — Extended 19.3.2–19.3.3**
   - Second starter: "Plenty of nitrogen, none of it usable".
   - What / Why / How objectives.
   - Ten stops: nitrogen overview, fixation, nitrate absorption, amino acids and proteins, feeding and digestion, deamination, decomposition to ammonium, nitrification, denitrification, roles of microorganisms, the whole nitrogen cycle.
   - Stop 19: eutrophication as an application.
5. **Labs**
   - Carbon cycle simulator: sunlight, plants, animals and burning sliders; live CO₂ meter and line chart; day/night toggle; animated carbon particles along six pathways.
   - Leaf lab (canvas): animated leaf cross-section with stomata that open and close, CO₂ and O₂ particles, light beams, and a live uptake trace; light, CO₂ and temperature sliders expose limiting factors; day/night toggle.
   - Build the carbon cycle: six numbered gaps on a ring, six process chips, arrow-by-arrow feedback.
   - Nitrogen explorer: clickable diagram of all eight Extended processes, with soil-condition toggle (drained/aerobic vs waterlogged/anaerobic) and a live nitrate readout.
   - Microbe match: four roles plus a deliberate "lightning" trap to test 19.3.3.
   - Fertiliser runoff lab: add fertiliser, make it rain, watch the algal bloom, plant death, oxygen fall and fish stress.
6. **Video recaps** — IGBioComplete "Nutrient cycles" split into a Core clip (0:24–2:19) and an Extended clip (2:20–4:25), each with a YouTube fallback and transcript-style summary.
7. **Plenaries** — a six-question exit ticket for Core and an eight-question exit ticket for Extended, both with reveal-answer details, plus a confidence self-check and a side-by-side carbon/nitrogen comparison.
8. **Footer** — a signature badge with the 50 px giraffe GIF and “Created by Ms. Joyce Ho” at 24 px overlaps the top edge of the syllabus alignment box; the box is followed by the image credit note and a back-to-top link.

## Interaction design

- **Progress** is scroll-based, not hover-based: any stop whose top passes 72% of the viewport counts as explored. The sticky counter and every coverage row update from the same `visited` set.
- **Checks** come in two flavours: multiple-choice (instant marking with a reason) and open response (a model answer revealed after an attempt). Both live inside each stop, so formative assessment is distributed rather than saved for the end.
- **Simulators** use `requestAnimationFrame` with a visibility observer, so they pause off screen and respect `prefers-reduced-motion` (the carbon lab starts paused when reduced motion is requested).
- **Diagram** labels and nodes are keyboard-focusable buttons; Enter/Space activates the same panel as a click.
- **Mobile** turns the carbon ring into a vertical numbered list, moves the chips above the gaps, lets the nitrogen diagram pan horizontally and stacks every lab control below its scene.

## Visual system

- Palette: forest `#17342c`, leaf `#285748`, paper `#f6f2e9`, coral `#b95f4a`, gold `#d2a557`, sky `#3d7d88`, nitrogen brown `#8a5a2b`.
- Type: Fraunces (display) and DM Sans (body), loaded from Google Fonts. Root size 24px so the page reads well on a classroom projector.
- Images: 19 photographs and diagrams extracted from the department's `19.3Nutrientcycles.pptx` and compressed into `public/ppt-assets/`. The runoff scene and all diagrams are hand-built SVG so they can animate.
- Bilingual terms are marked up with `lang="zh-Hant"` and a distinct colour, so screen readers switch voice and the Chinese is never mistaken for body text.

## Technical notes

- `src/data.js` is the single source of truth for stops, terms, journeys, process definitions and microbe cards.
- `src/cards.js` renders stops and wires checks; `src/glossary.js` renders the table and flash-card deck; `src/journey.js` runs the starters.
- `src/carbon.js` owns the carbon simulator and ring builder; `src/nitrogen.js` owns the nitrogen explorer, microbe match and runoff lab; `src/particles.js` is the SVG particle engine.
- `src/app.js` bootstraps everything, tracks progress and drives the scroll-reveal.
- No frameworks, no bundler, no cookies, no analytics. The only third-party requests are Google Fonts and the two YouTube embeds (both `youtube-nocookie.com`).

# TODO and QA log

## Content and syllabus

- [x] Verify 19.3.1, 19.3.2 and 19.3.3 against the Cambridge 0610 2026–2028 syllabus (see `research-sources.md`).
- [x] Label every stop Core or Extended, with the exact syllabus code.
- [x] Quote the official syllabus wording in the coverage table and link each bullet to its stop.
- [x] Separate eutrophication (20.3.4) from 19.3 and label it as an application.
- [x] Write 19 stops, each with an explanation, an applied example, a figure and two checks.
- [x] Add 16 English–Traditional Chinese key terms, a term table and a flash-card drill.
- [x] Add two branching starters and two exit-ticket plenaries with model answers.
- [x] Add a confidence self-check and a carbon/nitrogen comparison.
- [x] Add Core and Extended video recaps with verified timestamps.

## Interactions

- [x] Carbon simulator with sunlight, plants, animals and burning controls; CO₂ meter, live chart and day/night mode.
- [x] Six-gap carbon cycle builder with clockwise arrows, chip selection and per-gap feedback.
- [x] Nitrogen explorer with eight clickable processes, soil-condition toggle and nitrate readout.
- [x] Microbe match with four roles and a lightning trap.
- [x] Fertiliser runoff lab with rain, algal bloom, plant death, oxygen fall and fish stress.
- [x] Scroll-based progress counter and coverage progress.
- [x] Keyboard support for diagram nodes and labels.

## Visual and responsive QA

- [x] Fix cycle-builder ring geometry (slots clockwise from the top, arrows between them).
- [x] Rebuild the runoff scene with sky, sun, clouds, hills, farmhouse, crops, reeds, duck and three fish.
- [x] Auto-range the CO₂ chart and seed a flat baseline so it is never blank on load.
- [x] Fix coverage-table column widths.
- [x] Fix flash-card text clipping.
- [x] Fix nitrogen label collisions and route the deamination arrow around the nitrate box.
- [x] Fix mobile horizontal overflow at 360, 390 and 820 px.
- [x] Turn the mobile builder into a numbered list with chips first.
- [x] Make the nitrogen diagram pan horizontally on mobile with a visible hint.
- [x] Verify no JavaScript errors in Chromium.

## Publishing

- [x] Upload the lesson logo and point `app.config.ts` at it.
- [x] Document the syllabus audit, video check and image sources.
- [x] Create the public GitHub repository `biology-JH/nutrient_cycles` and push `main`.
- [ ] Connect the repository to Vercel and confirm the production URL (optional next step).

## Ideas for a later revision

- Replace the remaining static slide images with original diagrams as time allows.
- Add a print-friendly worksheet generated from the exit tickets.
- Add a teacher toggle that reveals all answers at once.
- Add a third lab that lets students build the nitrogen cycle, mirroring the carbon builder.

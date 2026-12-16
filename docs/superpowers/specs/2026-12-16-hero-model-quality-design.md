# Hero 3D scene — "premium architectural model" quality pass

Date: 2026-12-16 · Status: draft for approval · Scope: `src/components/experience/**`, `src/config/experience.ts`

## Intent
After seeing a photoreal AI interior beside the current hero, the existing three.js scene reads as low-poly CGI. The owner wants the hero pushed "as far as possible" in quality while staying real-time three.js. Chosen look (owner's pick, option 2): a **premium architectural presentation model** — the kind of scale model a developer shows in a sales gallery: precise, crafted, softly lit, rich materials. Deliberately a model, not an attempt at a photograph.

## Goals
- Every stage (blueprint → design → plan → build → interior → handover) looks crafted: no hard faceted edges, no floating objects, no flat single-colour surfaces on hero objects.
- Grounded lighting: soft contact shadows and ambient occlusion where things meet; neutral, accurate colour.
- Detail where the camera lingers: façade (mullions, fins, spandrels, soffits), telecom tower lattice and antennas, solar modules and mounting, crane, interior hall.
- Keep performance: 60 fps on the `high` tier (≥1200 px, ≥6 cores), ≥45 fps `medium`, ≥30 fps on mid-range phones (`low`).

## Non-goals
- Photorealism, real-world trees/people scans, HDRI photography of real places.
- Changing the story, copy, scroll length, camera path, stage timeline or HTML overlay.
- Changing the static fallback (`ExperienceFallback`) beyond refreshing its posters at the end.

## Anti-goals (fail even if it "works")
- First paint or hero boot gets slower in a way a visitor notices (scene still boots on idle after load).
- Mixed visual styles (some objects detailed, some still primitive in the same shot).
- Phones overheat / drop below 30 fps, or the "Preparing the drawing…" wait gets longer than today by more than ~1 s.
- Any new runtime dependency or downloaded 3D asset pack.

## Constraints (found in the code)
- Geometry is all procedural (boxes/capsules/icosahedrons, `models/primitives.tsx` instancing); stage reveals are code-driven per part via `stageTimeline` — must keep working.
- Textures are canvas-generated colour maps (`models/textures.ts`), shared library in `models/materials.ts`.
- Lighting: hemi + one shadowed sun + rim + drei `Environment` of `Lightformer`s; postprocessing only Bloom/Vignette/ACES on non-`low`.
- Quality tiers in `config/experience.ts` (`qualitySettings`), `PerformanceMonitor` drops DPR on decline.
- Available without installing: drei `RoundedBox`/`ContactShadows`/`AccumulativeShadows`/`Detailed`, three `RoundedBoxGeometry`, `NeutralToneMapping`, postprocessing `N8AO`, `SMAA`, `ToneMapping`.

## Approaches considered
- **A — upgrade procedural scene in place (chosen, my call; owner handed over the how).** Keeps timeline/animation code; small download; work is code-heavy.
- B — re-model in Blender, bake lighting, ship Draco GLBs. Highest ceiling, but no Blender on this machine, all staged reveals rebuilt, several MB more download.
- C — A plus free downloaded asset models. Style mismatch and licence checks; breaks the "one crafted model" look.

## Design (A)
Work in five layers, each shippable and reviewable on its own.

1. **Render pipeline** (`ExperienceCanvas.tsx`, `ExperienceScene.tsx`)
   - Tone mapping → `NeutralToneMapping` (true material colour, less ACES orange/crush); re-tune `atmospheres[].exposure`.
   - Post: `N8AO` (AO, half-res on `medium`), `SMAA` (since composer has `multisampling=0`), keep Bloom/Vignette. `low` tier: SMAA + cheap contact shadows only, no N8AO.
   - Shadows: PCF soft (`shadows="soft"`), tighter shadow frustum that follows the camera target per stage → sharper shadows at same map size; `high` 4096, `medium` 2048, `low` 1024.
   - Static `ContactShadows` (rendered once per stage change, `frames` limited) under the building, tower and solar arrays.
   - Environment: replace the four Lightformers with a designed "gallery studio" rig (large soft key, warm fill, cool skylight, floor bounce) — still procedural, no HDRI download; per-stage env intensity.
2. **Materials** (`models/textures.ts`, `models/materials.ts`)
   - Generate **normal + roughness** maps alongside colour for concrete, stone/terrazzo, timber, corrugated sheet, paving, PV cells (canvas height-field → normal via Sobel, 1024 px on `high`, 512 otherwise, generated in an idle callback).
   - Model palette: warm-white "model board" (#ECE8E1) for massing, light concrete, brushed aluminium, smoked glass (`MeshPhysicalMaterial`, transmission off on `low`, env reflections on), walnut, brass trim, brand navy #172C48 for spandrels and accents.
   - Glass: physically based tint + Fresnel reflections; interior lit behind it reads at dusk.
3. **Geometry fidelity** (`site/*`, `models/primitives.tsx`)
   - Replace hard boxes on visible hero parts with bevelled geometry (`RoundedBoxGeometry`, 1–2 segment bevel, merged per stage).
   - Façade: real mullion/transom grid, vertical fins, slab edges, soffits, parapet, rooftop plant; spandrel panels in navy.
   - Telecom tower: tapered 4-leg lattice with K-bracing, platforms, 3 sectors × 2 antennas, RRUs, 2 dishes, cable ladder, aviation lamp; equipment cabinets + DG + fenced compound (per spec agreed 2026-12-16: 40 m GBT).
   - Solar: modules with frames and cell grid, mounting rails/legs, inverters; rooftop array on the office.
   - Crane, excavator, mixer truck: chamfered bodies, cabins with glazing, lattice members via existing `Members`.
   - Trees: stylised model trees (smooth layered canopy, `Detailed` LOD), planted on bases like model trees; people: smooth abstract scale figures (no faces), hi-vis accents only in Build.
   - Interior hall: bevelled furniture, fluted walnut wall, terrazzo, linear pendants, ceiling services in navy — echo the AI reference's palette.
   - Draw-call discipline: merge static geometry per stage; instancing for repeats; budget ≤ 400 draw calls, ≤ 1.5 M triangles on `high`, ≤ 600 k on `low` (`Detailed` swaps).
4. **Atmosphere & camera polish**
   - Per-stage light design (sun angle, colour temperature) tuned for the model look; soft ground fade into background (gradient floor disc instead of flat infinite plane).
   - Subtle depth of field only on the `high` tier interior/handover holds (optional, cut if it costs > 2 ms).
5. **Verification & posters**
   - Screenshot matrix: 6 stages × {1440×900, 375×812} before/after; fps + draw calls + triangles logged per stage via a dev-only stats overlay.
   - Regenerate `public/images/posters/stage-0..5.jpg` from the new scene for loading/fallback.

## Performance plan
- Feature flags per tier in `qualitySettings` (ao, shadowMap, textureSize, lod bias, dof).
- `PerformanceMonitor` decline steps: DPR → AO off → shadow size down.
- Texture generation and geometry merge stay in the existing staggered mount (`groups` mounted one per frame) so boot is not blocked.

## Decided by the owner
- Look: premium architectural model (option 2). Stay on three.js / R3F; no AI-generated frames.
- Content spec: office block G+6, ~400 kWp rooftop solar + 6 MWp ground plant behind (my recommendation, not yet objected to), 40 m ground-based tower, corporate interior.

## Calls made in review (mine)
- Parts that "rise" by scaling (walls, columns, tower) would stretch bevels: animate them with a clipping plane / reveal height instead of `scale.y`, or swap to the bevelled mesh only once fully risen.
- Blueprint, Design and Plan keep their drawing/wireframe/gold identity; the model-board look applies from Build onward and to the massing solids.

## Left to the builder
- Exact bevel sizes, texture generation algorithms, light values, per-stage exposure.
- Whether the 6 MWp plant fits the current camera framing or is implied at the edge.
- Order of layers after layer 1 (recommend 1 → 2 → 3 by stage: building → tower → solar → site machinery → interior → trees/people → 4 → 5).

## Open for the owner
- Hold the current hero live while this is built (work in place, uncommitted) — assumed yes.
- The AI-preview hook (`interiorStill` prop, `/hero-preview`, watermarked image) is removed before any commit.

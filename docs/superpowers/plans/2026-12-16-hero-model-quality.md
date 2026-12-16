# Hero "Premium Architectural Model" Quality Pass — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Raise the existing R3F hero scene to a premium architectural-presentation-model look without changing story, copy, camera path or timeline.

**Architecture:** Upgrade in place, in layers: (1) render pipeline and lighting, (2) generated PBR texture sets, (3) bevelled, detailed procedural geometry per object family, (4) atmosphere, (5) verification and posters. Quality features are switched per tier through `qualitySettings`.

**Tech Stack:** Next 16.4.6, React 19.3, three 0.187, @react-three/fiber 9.8, drei 10.7, @react-three/postprocessing 3.2 (includes `N8AO`, `SMAA`), GSAP.

**Spec:** `docs/superpowers/specs/2026-12-16-hero-model-quality-design.md`

## Global Constraints
- No new dependencies (runtime or dev) and no downloaded 3D/texture/HDRI assets.
- Do not change `STORY_PANELS`, `SCROLL_LENGTH_VH*`, `stageTimeline` windows, `cameraKeys*`, hero copy, `StoryTrack`/`StoryPanel`, or `ExperienceFallback` (except posters in Task 12).
- FPS targets: `high` 60, `medium` ≥45, `low` (phones) ≥30.
- Budgets on `high`: ≤400 draw calls, ≤1.5 M triangles per frame; `low`: ≤600 k triangles.
- Boot: "Preparing the drawing…" may not get >1 s longer than baseline; scene still mounts after `load` + idle.
- Blueprint/Design/Plan keep drawing/wireframe/gold identity; model-board finish from Build onward and on massing solids.
- Brand: navy `#172C48`, navy-deep `#0E1C30`, gold `#AF8958`, gold-pale `#D8C398`, model board `#ECE8E1`.
- Content spec: office G+6 (~26 m), ~400 kWp rooftop solar, 6 MWp ground plant behind, 40 m 4-leg GBT with 3×2 antennas, RRUs, 2×0.6 m dishes, cabinets, 15 kVA DG, fenced compound.
- Nothing is committed unless the owner asks; the AI preview hook (`interiorStill`, `src/app/hero-preview/`, `public/images/hero-preview/`) must be removed before any commit.

## Verification harness (used by every task)
There is no unit-test runner and no new deps are allowed, so each task is verified by:
1. `npx tsc --noEmit -p . && npx eslint src/components/experience src/config/experience.ts` → no output.
2. **Shot matrix** (Playwright MCP against `npm run dev` on :3000, page `/?stats=1`): viewports 1440×900 and 375×812; stages s = 0,1,2,3,4,5 → `scrollTo(0, s/5 * (section.offsetHeight - innerHeight))`, wait 2500 ms, screenshot to `.playwright-mcp/hero/<task-label>/<w>-s<s>.png`. Compare with `baseline/`.
3. **Stats** from `window.__heroStats` (Task 1) at each stage: `{ fps, calls, triangles, quality }` must meet the budgets above.

## Review Focus
1. Lost WebGL context or a shader compile failure after the new effects → must still fall back to the static story (`onContextLost`/`CanvasBoundary`). Test in Task 3.
2. Weak GPU triggering `PerformanceMonitor.onDecline` → must step down (DPR → AO off → shadow size) instead of stuttering. Test in Task 2.
3. Portrait (375×812) camera path: new detail and contact shadows must stay framed above the copy, and nothing may clip. Covered by the shot matrix at every task.
4. Reload mid-page (e.g. at s = 4): the warm-up pass must compile the new materials so there is no hitch on the first scroll. Test in Task 3.
5. Browsers without WebGL2 or float render targets (older Safari): N8AO must be skipped, not crash. Test in Task 3.

---

### Task 1: Dev stats overlay and baseline shots

**Files:**
- Create: `src/components/experience/dev/SceneStats.tsx`
- Modify: `src/components/experience/ExperienceScene.tsx` (render `<SceneStats />` when `?stats=1`)
- Modify: `.gitignore` (add `/.playwright-mcp/`)

**Interfaces:**
- Produces: `SceneStats(): null`, which writes `window.__heroStats: { fps: number; calls: number; triangles: number; quality: Quality; stage: number }` every 500 ms (from `gl.info.render`, with `gl.info.autoReset` handled so the counts cover the whole frame, including the composer).

- [ ] Step 1: Implement `SceneStats`. Compute fps from a rolling 60-frame `useFrame` delta, and `stage` = `Math.round(sceneProgress(ctrl) * 5)`.
- [ ] Step 2: Mount it only when `new URLSearchParams(location.search).has("stats")`. Use dynamic import or a guard, so no cost without the flag.
- [ ] Step 3: Run the verification command (1). Expected: no output.
- [ ] Step 4: Capture the shot matrix to `.playwright-mcp/hero/baseline/` and record the stats per stage in `.playwright-mcp/hero/baseline/stats.json`.
- [ ] Step 5: Checkpoint: report the baseline fps, calls and triangles to the owner.

### Task 2: Quality flags and decline ladder

**Files:**
- Modify: `src/config/experience.ts` (`qualitySettings`)
- Modify: `src/components/experience/ExperienceCanvas.tsx`

**Interfaces:**
- Produces: `qualitySettings[q]: { dpr: [number, number]; shadowMap: number; envResolution: number; ao: "off" | "half" | "full"; textureSize: 512 | 1024; contactShadows: boolean; lodBias: number; dof: boolean }`
  - `high`: `{ dpr:[1,1.75], shadowMap:4096, envResolution:256, ao:"full", textureSize:1024, contactShadows:true, lodBias:1, dof:true }`
  - `medium`: `{ dpr:[1,1.25], shadowMap:2048, envResolution:128, ao:"half", textureSize:512, contactShadows:true, lodBias:0.75, dof:false }`
  - `low`: `{ dpr:[1,1.5], shadowMap:1024, envResolution:64, ao:"off", textureSize:512, contactShadows:true, lodBias:0.5, dof:false }`
- Produces: `useSceneQuality(): { settings: QualitySettings; declineLevel: 0|1|2|3 }` (context from `ExperienceCanvas`). Each decline step applies: 1 → DPR min, 2 → `ao:"off"`, 3 → `shadowMap / 2`.

- [ ] Step 1: Extend the type and values above.
- [ ] Step 2: Replace the single `onDecline` with the 3-step ladder. Provide it through React context so effects and scene read the same values.
- [ ] Step 3: Test the ladder. In DevTools, set CPU throttling to 6× and open `/?stats=1`; `window.__heroStats` plus a `console.info("[hero] decline", level)` must show the steps 1 → 2 → 3 in order, with no exceptions.
- [ ] Step 4: Run the verification command (1).

### Task 3: Render pipeline and lighting (layer 1)

**Files:**
- Modify: `src/components/experience/ExperienceCanvas.tsx`, `src/components/experience/ExperienceScene.tsx`, `src/config/experience.ts` (`atmospheres[].exposure`)
- Create: `src/components/experience/site/StudioLights.tsx`, `src/components/experience/site/GroundShadows.tsx`

**Interfaces:**
- Consumes: `useSceneQuality()` (Task 2).
- Produces: `<StudioLights progress />`, which replaces the four `Lightformer`s. It has a soft key rect (top front), warm fill `#E9D3B0`, cool skylight `#BFD0E6`, floor bounce, and env intensity per stage read from `atmospheres`. Also produces `<GroundShadows progress />`, a drei `ContactShadows` (`frames={1}`, re-rendered by bumping a key when `activePanel` changes) under the building, tower and arrays.

- [ ] Step 1: Set the canvas to `shadows="soft"`, `gl.toneMapping = NeutralToneMapping`, and the composer `ToneMapping` mode to `NEUTRAL`.
- [ ] Step 2: Add `N8AO` (`aoRadius` 2.5, `intensity` 2.2, `halfRes` when `ao==="half"`, omitted when `"off"` or when `!gl.capabilities.isWebGL2`) and `SMAA` to the composer. On `low`, enable the composer with SMAA only (no Bloom).
- [ ] Step 3: Make the sun shadow frustum follow `scratch.target` each frame: a ±35 box, `shadow.camera.updateProjectionMatrix()` only when the target moves >0.5 units.
- [ ] Step 4: Add `StudioLights` and `GroundShadows`. Re-tune `exposure` per stage until the shot matrix shows no clipped whites on the model board and no crushed navy.
- [ ] Step 5: Test Review Focus 1. Run `gl.getContext().getExtension("WEBGL_lose_context").loseContext()` on `/`; the static story must render with no console error.
- [ ] Step 6: Test Review Focus 4. Reload at s = 4, then scroll ±0.3 stage; `__heroStats.fps` must not dip below the tier target for more than 2 consecutive samples.
- [ ] Step 7: Test Review Focus 5. Force `isWebGL2=false` (temporary flag `?nowebgl2=1` read in Task 3 code); it must render without N8AO and without errors.
- [ ] Step 8: Run the shot matrix to `layer1/` and check budgets. Checkpoint: show the owner before/after for s = 3, 4, 5.

### Task 4: Generated PBR texture sets (layer 2a)

**Files:**
- Create: `src/components/experience/models/heightmaps.ts`
- Modify: `src/components/experience/models/textures.ts`

**Interfaces:**
- Produces: `heightToNormal(height: Float32Array, size: number, strength: number): Uint8ClampedArray` (a tiling Sobel; RGBA normal in tangent space, +Y up / OpenGL convention).
- Produces: `textureSet(key: string, size: number, draw: { color(ctx, s): void; height(r: () => number, s: number): Float32Array; roughness?: (h: number) => number }): { map: Texture; normalMap: Texture; roughnessMap: Texture }` (cached by `key:size`; the normal and roughness maps are linear, not sRGB).
- Produces: set builders `concreteSet`, `terrazzoSet`, `timberSet(fluted: boolean)`, `corrugatedSet`, `pavingSet`, `pvSet`, each `(size: 512|1024) => TextureSet`.

- [ ] Step 1: Implement `heightToNormal`. Sanity check in the browser console: a flat height field gives every pixel `(128,128,255)`, and a ramp along x gives R ≠ 128 with G = 128.
- [ ] Step 2: Implement `textureSet` and the six builders, reusing the existing `rng` and drawing routines for colour.
- [ ] Step 3: Generate sets inside the existing staggered mount (first use per group), never at module load.
- [ ] Step 4: Run the verification command (1); boot time must be within the +1 s constraint (measure from `load` to `onReady`).

### Task 5: Material palette (layer 2b)

**Files:**
- Modify: `src/components/experience/models/materials.ts`

**Interfaces:**
- Consumes: the Task 4 sets at `settings.textureSize`.
- Produces: new library keys `modelBoard` (#ECE8E1, roughness 0.7), `concreteFine`, `terrazzo`, `walnut`, `walnutFluted`, `brass` (#B08D57, metalness 1, roughness 0.28), `navySpandrel` (#172C48, roughness 0.45, metalness 0.3), `glassSmoked` (`MeshPhysicalMaterial` tint #2A3440, roughness 0.04, `envMapIntensity` 1.6, opacity 0.35, `transmission` 0 on every tier). Existing keys keep their names; their maps are upgraded to the full sets.
- Changes `getMaterials()` to `getMaterials(textureSize: 512|1024)`; the first call fixes the size.

- [ ] Step 1: Implement the keys. Update the existing call sites (`grep -rn getMaterials src/components/experience`, 10 sites) to pass `settings.textureSize`.
- [ ] Step 2: Run the verification command (1) and the shot matrix to `layer2/`, then check budgets.

### Task 6: Bevel and reveal primitives (layer 3 groundwork)

**Files:**
- Modify: `src/components/experience/models/primitives.tsx`
- Create: `src/components/experience/models/reveal.ts`

**Interfaces:**
- Produces: `bevelBox(radius: number, segments?: 1 | 2): BufferGeometry` (a unit `RoundedBoxGeometry` cached by args; the radius is in unit space, and callers keep scale near uniform or use `bevelBoxSized(w,h,d,r)` for non-uniform sizes).
- Produces: `BoxInstances` gains a `bevel?: number` prop (uses `bevelBoxSized` per distinct size bucket).
- Produces: `useRevealClip(material: Material, axis?: "y"): { material: Material; set(height: number): void }`. It clones the material with a local clipping plane; the canvas sets `gl.localClippingEnabled = true`. Rising parts animate `set()` instead of `scale.y`.

- [ ] Step 1: Implement the three helpers.
- [ ] Step 2: Convert one rising part (the `columns` rise in `BuildingSite.tsx`) as the reference use. Scrub s 2.2 → 2.6 and check the shot: bevels must not stretch, and the reveal edge must be flat.
- [ ] Step 3: Run the verification command (1).

### Task 7: Office block façade (layer 3a)
**Files:** Modify `src/components/experience/site/BuildingSite.tsx`, `src/components/experience/site/building.ts`.
**Interfaces:** Consumes Tasks 5–6. Produces façade constants in `building.ts`: `MULLION_PITCH = 1.5`, `FIN_DEPTH = 0.35`, `SLAB_EDGE = 0.3`, `PARAPET_H = 1.1`.
- [ ] Step 1: Add the curtain-wall grid (mullions and transoms as `Members` over `glassSmoked`), vertical aluminium fins, navy spandrel bands at each slab, bevelled slab edges, soffits, parapet and rooftop plant. Merge static geometry per stage.
- [ ] Step 2: Convert the remaining `scale.y` rises (`masonry`, `slab`) to `useRevealClip`.
- [ ] Step 3: Run the shot matrix at s = 3, 5 for both viewports, check budgets and run the verification command (1). Checkpoint with the owner.

### Task 8: Telecom tower and compound (layer 3b)
**Files:** Modify `src/components/experience/site/VerticalTraces.tsx` (tower section); create `src/components/experience/site/TelecomTower.tsx` to hold the tower once it exceeds ~150 lines.
**Interfaces:** Consumes `Members`, `latticeSegments`, `useRevealClip`. Keeps the `stageTimeline.tower` windows (`footing`, `rise`, `fitOut`, `live`).
- [ ] Step 1: Build a 40 m tapered 4-leg lattice (base 6 m → top 1.5 m) with K-bracing, rest platforms at 20 m and 36 m, a cable ladder, 3 sectors × 2 panel antennas with RRUs behind, two 0.6 m dishes, a lightning arrester and an aviation lamp (`aviationLight`).
- [ ] Step 2: Build the compound: 2 outdoor cabinets on a plinth, a power/battery cabinet, a 15 kVA DG in an acoustic enclosure, a chain-link fence (existing `fence` material) and a gravel base.
- [ ] Step 3: Run the shot matrix at s = 3, 5, check budgets (use instancing for the lattice) and run the verification command (1).

### Task 9: Solar — rooftop 400 kWp and 6 MWp plant (layer 3c)
**Files:** Modify `src/components/experience/site/VerticalTraces.tsx` (`solarFarm`, `carport`), `src/components/experience/site/BuildingSite.tsx` (`roofSolar`).
- [ ] Step 1: Model modules with a frame, the `pvSet` cell grid and a glass clearcoat. Rooftop rows tilted 15° facing south, with walkways and an inverter skid. The ground plant as single-axis tracker rows behind the campus, as instanced rows with a `Detailed` far LOD (flat quads) beyond 120 units.
- [ ] Step 2: Keep the `solarFarm`, `carport` and `roofSolar` windows. Run the shot matrix at s = 3, 5, check budgets and run the verification command (1).

### Task 10: Construction machinery and site (layer 3d)
**Files:** Modify `src/components/experience/site/ConstructionSite.tsx`.
- [ ] Step 1: Tower crane with a lattice mast and jib via `Members`, counter-jib with ballast blocks, and a cab with glazing. Excavator and mixer truck as chamfered `bevelBox` bodies with glazed cabs and wheel arches; scaffold as `Members` with a debris net.
- [ ] Step 2: Run the shot matrix at s = 3, check budgets and run the verification command (1).

### Task 11: Interior hall (layer 3e)
**Files:** Modify `src/components/experience/site/InteriorHall.tsx`.
- [ ] Step 1: Terrazzo floor, a fluted walnut feature wall, a navy wall with brass inlays, linear pendants (`lightPanel`), exposed ceiling services in navy (cable trays and round ducts), bevelled furniture, planters, and a lit campus scale model on a plinth (a reduced-detail instance of the building, tower and arrays from Tasks 7–9).
- [ ] Step 2: Run the shot matrix at s = 4 on both viewports, check budgets and run the verification command (1). Checkpoint with the owner.

### Task 12: Trees, figures, atmosphere, posters and cleanup (layers 3f, 4, 5)
**Files:** Modify `src/components/experience/site/Landscape.tsx`, `src/components/experience/site/Worker.tsx`, `src/components/experience/ExperienceScene.tsx` (ground), `src/config/experience.ts` (`atmospheres`); replace `public/images/posters/stage-0..5.jpg`; remove the preview hook.
- [ ] Step 1: Model trees as a smooth layered canopy (2–3 merged spheres, smooth shading, matte `#5E7457`) on a trunk and base, with a `Detailed` 2-level LOD scaled by `lodBias`. Figures as smooth abstract scale figures (no faces, `modelBoard` tone, hi-vis only while s < 4).
- [ ] Step 2: Replace the 700×700 plane with a ground disc whose radial gradient fades into `atmospheres[i].background`, and tune the sun angle and colour temperature per stage.
- [ ] Step 3: DOF on `high` only, during the s = 4 and s = 5 holds (`DepthOfField` with `bokehScale` 2). Remove it if `__heroStats` shows it costs more than 2 ms per frame.
- [ ] Step 4: Run the full shot matrix to `final/`, check every budget, and confirm fps targets per tier using DevTools CPU 4× for `medium`.
- [ ] Step 5: Render the posters at 2400×1500 from the s = 0–5 holds (`gl.domElement.toBlob` via a `?poster=<s>` dev flag) and save over `public/images/posters/stage-<s>.jpg` at 82% JPEG quality.
- [ ] Step 6: Remove `interiorStill` from `CinematicExperience.tsx`, delete `src/app/hero-preview/` and `public/images/hero-preview/`, run `npm run build` (expected: success) and run the verification command (1).
- [ ] Step 7: Final checkpoint with the owner: before/after matrix and stats table. Commit only if asked.

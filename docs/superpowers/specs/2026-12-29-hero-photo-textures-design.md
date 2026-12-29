# Hero: procedural geometry + photographic textures (mix)

Date: 2026-12-29 · Status: approved in conversation · Scope: `src/components/experience/**`, `public/textures/hero/`

**Intent.** Surfaces and planting in the home hero still look simple. Improve the generated geometry and the materials together.

**Approaches.** (1) All maps generated in code: no download, organic surfaces look crafted. (2) Photos everywhere: ~0.9 MB phone / ~4.3 MB desktop for 12 surfaces. (3) **Mix, chosen by the owner:** photos where realism shows most (paving, bark, asphalt, gravel, fabric, carpet); metals, glass, paint, concrete and wood stay generated.

**Budget.** ~0.5 MB on phones (512 px), 2–2.5 MB on desktop (1024 px), all six surfaces. Frame rate no lower than before.

**Rules.**
- Generated surfaces show first; photos replace them when loaded. A failed download changes nothing.
- Photos are requested only once the visitor starts scrolling the hero.
- Static-story visitors (Data Saver, ≤2 GB RAM, ≤2 cores, reduced motion) download none of them.
- Camera, copy, stage timing and scroll length do not change.

**Revised after the first slice (owner agreed).** Side by side, the generated paving read crisper than photographic granite at the low plaza camera. Photos are now kept to bark, interior fabric and carpet; paving, asphalt, gravel, metals, façade and machinery are generated.

**Order.** Plaza paving + trees first, then measure load time and frame rate. Asphalt, gravel, fabric, carpet, metals, façade and machinery follow only after that check. Posters are re-captured at the end.

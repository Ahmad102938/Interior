import { Color, DoubleSide, MeshPhysicalMaterial, MeshStandardMaterial } from "three";
import { brand } from "@/config/theme";
import { brushed, concreteSet, corrugated, pvModules, repeatSet, spangle, speckle, stone, terrazzoSet, textureSet, timberSet, wood, wornPaint, type TextureSet } from "./textures";

/**
 * One shared PBR material library for all four environments — the main lever
 * for making them read as a single visualisation. Real-world material identity
 * first (galvanised steel stays steel); brand colour only as restrained accents.
 * Created lazily on the client, reused everywhere, disposed with the canvas.
 */
/** Spreads a texture set into material params. */
const pbr = (t: TextureSet) => ({ map: t.map, normalMap: t.normalMap, roughnessMap: t.roughnessMap });

function build(size: 512 | 1024) {
  const concreteMap = speckle("concrete", "#9c9a94", ["#6f6d68", "#b8b5ae", "#85827b"], 0.5, 512, 2);
  const groundMap = speckle("ground", "#3a3c3d", ["#2a2c2d", "#4a4b4b", "#55524b"], 0.6, 512, 1);
  groundMap.repeat.set(60, 12);
  const gravelMap = speckle("gravel", "#7b7870", ["#5b5953", "#9d998f", "#6d6a62"], 1.2, 256, 1);
  gravelMap.repeat.set(6, 6);
  const earthMap = speckle("earth", "#6d6250", ["#5a5040", "#857a63", "#4f5a3a"], 0.9, 512, 1);
  earthMap.repeat.set(10, 10);

  const concreteDetail = textureSet("concrete-speckle", concreteMap, size, { strength: 2, roughness: [0.92, 0.08] });
  const pvMap = pvModules();
  const oakSet = textureSet("oak", wood(1), size, { strength: 1.5, roughness: [0.55, 0.15] });
  const oakFloorSet = textureSet("oak-floor", wood(6), size, { strength: 1.5, roughness: [0.45, 0.15] });
  const stoneSet = textureSet("stone", stone(1), size, { strength: 1.2, roughness: [0.35, 0.12] });
  const stoneFloorSet = textureSet("stone-floor", stone(5), size, { strength: 1.2, roughness: [0.3, 0.12] });
  const roofSet = textureSet("roof-sheet", corrugated("#a3a9ae", 1), size, { strength: 5, roughness: [0.45, 0.1], blur: false });
  const wallSet = textureSet("wall-sheet", corrugated("#c4c6c4", 1), size, { strength: 5, roughness: [0.5, 0.1], blur: false });
  const paintSet = textureSet("worn-paint", wornPaint(), 512, { strength: 0.8, roughness: [0.5, 0.18] });
  const zincSet = textureSet("spangle", spangle(), 512, { strength: 0.5, roughness: [0.42, 0.14] });
  const brushedSet = textureSet("brushed", brushed(), 512, { strength: 0.6, roughness: [0.32, 0.12], blur: false });

  return {
    /* ── Painted plant ── */
    plantYellow: new MeshStandardMaterial({ ...pbr(paintSet), color: "#d79a1c", metalness: 0.1, roughness: 1 }),
    plantWhite: new MeshStandardMaterial({ ...pbr(paintSet), color: "#e4e6e6", metalness: 0.05, roughness: 0.9 }),
    plantNavy: new MeshStandardMaterial({ ...pbr(paintSet), color: "#24416a", metalness: 0.1, roughness: 1 }),
    plantDark: new MeshStandardMaterial({ ...pbr(paintSet), color: "#34373a", metalness: 0.35, roughness: 1 }),

    /* ── Model palette (premium presentation model) ── */
    modelBoard: new MeshStandardMaterial({ color: "#ece8e1", roughness: 0.7, metalness: 0, envMapIntensity: 0.9 }),
    concreteFine: new MeshStandardMaterial({ ...pbr(concreteSet(size)), color: "#e4e0d8", roughness: 1, metalness: 0 }),
    terrazzo: new MeshStandardMaterial({ ...pbr(repeatSet(terrazzoSet(size), 24, 14)), roughness: 1, metalness: 0, envMapIntensity: 1.1 }),
    walnut: new MeshStandardMaterial({ ...pbr(timberSet(size)), roughness: 1, metalness: 0 }),
    walnutFluted: new MeshStandardMaterial({ ...pbr(timberSet(size, true)), roughness: 1, metalness: 0 }),
    brass: new MeshStandardMaterial({ color: "#b08d57", metalness: 1, roughness: 0.28, envMapIntensity: 1.3 }),
    navySpandrel: new MeshStandardMaterial({ color: brand.navy, metalness: 0.3, roughness: 0.45, envMapIntensity: 1.2 }),
    glassSmoked: new MeshPhysicalMaterial({
      color: "#2a3440",
      metalness: 0,
      roughness: 0.04,
      transparent: true,
      opacity: 0.35,
      envMapIntensity: 1.6,
      side: DoubleSide,
      depthWrite: false,
    }),

    galvanised: new MeshStandardMaterial({ ...pbr(zincSet), color: "#b8bec3", metalness: 0.85, roughness: 1, envMapIntensity: 1.1 }),
    steelDark: new MeshStandardMaterial({ color: "#5d6368", metalness: 0.8, roughness: 0.5 }),
    structuralSteel: new MeshStandardMaterial({ color: "#6b7176", metalness: 0.7, roughness: 0.55 }),
    primedSteel: new MeshStandardMaterial({ color: "#8a5a45", metalness: 0.45, roughness: 0.65 }),
    aluminium: new MeshStandardMaterial({ ...pbr(brushedSet), color: "#d0d5da", metalness: 0.9, roughness: 1 }),
    antennaPanel: new MeshStandardMaterial({ color: "#dfe2e4", metalness: 0.05, roughness: 0.55 }),
    dish: new MeshStandardMaterial({ color: "#e6e8e9", metalness: 0.1, roughness: 0.4, side: DoubleSide }),
    cabinet: new MeshStandardMaterial({ color: "#c9ccce", metalness: 0.35, roughness: 0.5 }),
    concrete: new MeshStandardMaterial({ ...pbr(concreteDetail), color: "#d4d0c8", roughness: 1, metalness: 0 }),
    concreteDark: new MeshStandardMaterial({ ...pbr(concreteDetail), color: "#8d8a84", roughness: 1 }),
    ground: new MeshStandardMaterial({ map: groundMap, color: "#8a8b8c", roughness: 1, metalness: 0 }),
    gravel: new MeshStandardMaterial({ map: gravelMap, roughness: 1 }),
    earth: new MeshStandardMaterial({ map: earthMap, roughness: 1 }),
    pv: new MeshPhysicalMaterial({
      map: pvMap,
      metalness: 0.2,
      roughness: 0.18,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.3,
    }),
    roofSheet: new MeshStandardMaterial({ ...pbr(roofSet), metalness: 0.6, roughness: 1, side: DoubleSide }),
    wallSheet: new MeshStandardMaterial({ ...pbr(wallSet), metalness: 0.4, roughness: 1, side: DoubleSide }),
    rebar: new MeshStandardMaterial({ color: "#6e4a36", metalness: 0.6, roughness: 0.7 }),
    craneYellow: new MeshStandardMaterial({ color: "#d79a1c", metalness: 0.15, roughness: 0.5 }),
    glass: new MeshPhysicalMaterial({
      color: "#dfe9ec",
      metalness: 0,
      roughness: 0.05,
      transparent: true,
      opacity: 0.16,
      envMapIntensity: 1.5,
      side: DoubleSide,
      depthWrite: false,
    }),
    mullion: new MeshStandardMaterial({ color: "#2b2d30", metalness: 0.7, roughness: 0.35 }),
    oak: new MeshStandardMaterial({ ...pbr(oakSet), roughness: 1, metalness: 0 }),
    oakFloor: new MeshStandardMaterial({ ...pbr(oakFloorSet), roughness: 1, metalness: 0 }),
    stone: new MeshStandardMaterial({ ...pbr(stoneSet), roughness: 1, metalness: 0 }),
    stoneFloor: new MeshStandardMaterial({ ...pbr(stoneFloorSet), roughness: 1, metalness: 0 }),
    plaster: new MeshStandardMaterial({ color: "#efe7da", roughness: 0.9 }),
    ceiling: new MeshStandardMaterial({ color: "#e9e4dc", roughness: 0.95 }),
    upholstery: new MeshStandardMaterial({ color: "#8f8a83", roughness: 0.95 }),
    upholsteryDark: new MeshStandardMaterial({ color: "#3b3a3a", roughness: 0.9 }),
    maroonAccent: new MeshStandardMaterial({ color: brand.maroon, roughness: 0.8 }),
    maroonFabric: new MeshStandardMaterial({ color: "#6b2a37", roughness: 0.95 }),
    blackMetal: new MeshStandardMaterial({ color: "#1d1e20", metalness: 0.6, roughness: 0.4 }),
    foliage: new MeshStandardMaterial({ color: "#2f4a2f", roughness: 0.9, flatShading: true }),
    planter: new MeshStandardMaterial({ color: "#3c3b39", roughness: 0.7 }),
    lightPanel: new MeshStandardMaterial({ color: "#fff6e8", emissive: new Color("#ffe9c9"), emissiveIntensity: 2.2 }),
    goldTrim: new MeshStandardMaterial({ color: brand.gold, metalness: 0.9, roughness: 0.3 }),
    goldGuide: new MeshStandardMaterial({ color: brand.gold, emissive: new Color(brand.gold), emissiveIntensity: 0.9, roughness: 0.4 }),
    aviationLight: new MeshStandardMaterial({ color: "#7a1010", emissive: new Color("#ff2a1a"), emissiveIntensity: 3 }),
    rubber: new MeshStandardMaterial({ color: "#1c1c1c", roughness: 0.9 }),
    fence: new MeshStandardMaterial({ color: "#9aa0a4", metalness: 0.7, roughness: 0.5, transparent: true, opacity: 0.35, side: DoubleSide, depthWrite: false }),
  };
}

export type MaterialLibrary = ReturnType<typeof build>;

let library: MaterialLibrary | null = null;

/**
 * Shared library. The first call fixes the texture size — ExperienceScene
 * primes it with the tier's `textureSize` before any site group mounts.
 */
export function getMaterials(textureSize: 512 | 1024 = 512): MaterialLibrary {
  if (!library) library = build(textureSize);
  return library;
}

export function disposeMaterials() {
  if (!library) return;
  for (const m of Object.values(library)) {
    const std = m as MeshStandardMaterial;
    std.map?.dispose();
    std.normalMap?.dispose();
    std.roughnessMap?.dispose();
    m.dispose();
  }
  library = null;
}

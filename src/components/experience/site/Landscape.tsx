"use client";

/* eslint-disable react-hooks/immutability -- three.js objects are animated in useFrame */
import { useEffect, useLayoutEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MeshReflectorMaterial } from "@react-three/drei";
import {
  BufferAttribute,
  Color,
  DoubleSide,
  InstancedMesh,
  Matrix4,
  MeshStandardMaterial,
  PlaneGeometry,
  Quaternion,
  Euler,
  ShaderChunk,
  Vector3,
  type Group,
  type PointLight,
  type SpotLight,
} from "three";
import { STORY_PANELS, stageTimeline as T } from "@/config/experience";
import { sceneProgress, type ProgressController } from "@/lib/animation/scroll";
import { getMaterials } from "../models/materials";
import { usePhotos } from "../models/usePhotos";
import { leafSpray, pavingSet } from "../models/textures";
import { buildTree, grassBlade } from "../models/tree";
import { useSceneQuality } from "../quality";
import { BoxInstances, useConst, type BoxItem } from "../models/primitives";
import { benches, planters, steps, trees, uplights, type V3 } from "./building";
import { worldBox } from "./geometry";

const ramp = (s: number, [a, b]: readonly [number, number]) => {
  const t = Math.min(1, Math.max(0, (s - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

const bladeGeo = grassBlade();

/** Metres covered by one paving texture repeat (4 × 4 slabs). */
const PAVE_TILE = 4.8;
/** Lifts the dark stone so slabs and joints still read at dusk (above 1 on purpose). */
const PAVE_COLOR = new Color(2.6, 2.6, 2.7);
/**
 * Planting sits on its own layer, seen by the main camera only. The plaza
 * mirror re-renders whatever is on layer 0, and leaves and grass are the
 * costliest things to draw twice for a reflection nobody can make out.
 */
const PLANTING_LAYER = 1;

/**
 * Plaza sheet with world-scale UVs (the reflective material ignores a texture's
 * own `repeat`) and soft light/dark patches in vertex colour: worn and slightly
 * damp areas that also hide the tiling.
 */
function plazaGeometry(w: number, d: number) {
  const g = new PlaneGeometry(w, d, 60, 28);
  const { position: pos, uv } = g.attributes;
  const col = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    uv.setXY(i, x / PAVE_TILE, y / PAVE_TILE);
    const n = Math.sin(x * 0.21 + Math.sin(y * 0.17) * 2) * 0.5 + Math.sin(y * 0.33 - x * 0.12 + 1.7) * 0.3 + Math.sin(x * 0.55 + y * 0.47) * 0.2;
    col.fill(0.86 + n * 0.14, i * 3, i * 3 + 3);
  }
  g.setAttribute("color", new BufferAttribute(col, 3));
  return g;
}

/** Double-sided leaves normally flip their normals on back faces; keep the crown's soft shading instead. */
function keepNormals(m: MeshStandardMaterial) {
  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <normal_fragment_begin>",
      ShaderChunk.normal_fragment_begin.replace("normal *= faceDirection;", ""),
    );
  };
  m.customProgramCacheKey = () => "keep-normals";
  return m;
}

function Tree({ h, r, seed, density, foliage, bark }: { h: number; r: number; seed: number; density: number; foliage: MeshStandardMaterial; bark: MeshStandardMaterial }) {
  const geos = useConst(() => buildTree(h, r, rng(seed * 101 + 7), density));
  useEffect(() => () => Object.values(geos).forEach((g) => g.dispose()), [geos]);
  return (
    <group>
      <mesh geometry={geos.bark} material={bark} layers={PLANTING_LAYER} castShadow />
      <mesh geometry={geos.leaves} material={foliage} layers={PLANTING_LAYER} receiveShadow />
    </group>
  );
}

function Grass({ material }: { material: MeshStandardMaterial }) {
  const ref = useRef<InstancedMesh>(null);
  const blades = useConst(() => {
    const out: { p: V3; r: V3; h: number }[] = [];
    const rand = rng(42);
    for (const pl of planters) {
      const area = (pl.x[1] - pl.x[0]) * (pl.z[1] - pl.z[0]);
      const n = Math.floor(area * 7);
      for (let i = 0; i < n; i++) {
        out.push({
          p: [pl.x[0] + 0.3 + rand() * (pl.x[1] - pl.x[0] - 0.6), pl.h, pl.z[0] + 0.3 + rand() * (pl.z[1] - pl.z[0] - 0.6)],
          r: [(rand() - 0.5) * 0.6, rand() * Math.PI, (rand() - 0.5) * 0.6],
          h: 0.35 + rand() * 0.75,
        });
      }
    }
    return out;
  });
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const m = new Matrix4();
    const q = new Quaternion();
    const e = new Euler();
    const tint = new Color();
    blades.forEach((b, i) => {
      q.setFromEuler(e.set(...b.r));
      m.compose(new Vector3(...b.p), q, new Vector3(1, b.h, 1));
      mesh.setMatrixAt(i, m);
      // Taller blades are drier and yellower.
      mesh.setColorAt(i, tint.setHSL(0.25 - b.h * 0.07, 0.32, 0.2 + b.h * 0.12));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [blades]);
  return <instancedMesh ref={ref} args={[bladeGeo, material, blades.length]} layers={PLANTING_LAYER} receiveShadow />;
}

export function Landscape({ progress, reflections }: { progress: React.RefObject<ProgressController>; reflections: boolean }) {
  const lib = getMaterials();
  const camera = useThree((st) => st.camera);
  useEffect(() => {
    camera.layers.enable(PLANTING_LAYER);
    return () => camera.layers.disable(PLANTING_LAYER);
  }, [camera]);
  const { quality, settings } = useSceneQuality();
  const paveSet = useConst(() => pavingSet(settings.textureSize));
  const plazaGeo = useConst(() => plazaGeometry(150, 70));
  useEffect(() => () => plazaGeo.dispose(), [plazaGeo]);
  const M = useConst(() => {
    // The bark photo replaces these plain maps later; having maps from the start avoids a shader rebuild then.
    const { map, normalMap, roughnessMap } = lib.concrete;
    return {
      paving: new MeshStandardMaterial({ ...paveSet, roughness: 0.6, metalness: 0.05, envMapIntensity: 1.2, color: PAVE_COLOR, vertexColors: true }),
      planter: new MeshStandardMaterial({ map, normalMap, roughnessMap, color: "#d9d4ca", roughness: 0.95 }),
      foliage: keepNormals(new MeshStandardMaterial({ map: leafSpray(), alphaTest: 0.45, side: DoubleSide, vertexColors: true, roughness: 0.75, envMapIntensity: 0.7 })),
      grass: new MeshStandardMaterial({ color: "#ffffff", roughness: 0.9, side: DoubleSide }),
      bark: new MeshStandardMaterial({ map, normalMap, roughnessMap, color: "#5a4636", roughness: 1 }),
      uplight: new MeshStandardMaterial({ color: "#fff1d6", emissive: new Color("#ffcf8a"), emissiveIntensity: 0 }),
    };
  });
  const barkOnly = useConst(() => [M.bark]);
  const loadBark = usePhotos("bark", barkOnly, "#c9b8a6");
  useEffect(() => () => Object.values(M).forEach((m) => m.dispose()), [M]);

  const planterGeos = useConst(() =>
    planters.map((pl) => ({
      geo: worldBox(pl.x[1] - pl.x[0], pl.h, pl.z[1] - pl.z[0]),
      p: [(pl.x[0] + pl.x[1]) / 2, pl.h / 2, (pl.z[0] + pl.z[1]) / 2] as V3,
    })),
  );
  useEffect(() => () => planterGeos.forEach((g) => g.geo.dispose()), [planterGeos]);
  const soil: BoxItem[] = useConst(() => planters.map((pl) => ({ p: [(pl.x[0] + pl.x[1]) / 2, pl.h - 0.04, (pl.z[0] + pl.z[1]) / 2], s: [pl.x[1] - pl.x[0] - 0.4, 0.05, pl.z[1] - pl.z[0] - 0.4] })));
  const lights: BoxItem[] = useConst(() => uplights.map((u) => ({ p: u, s: [0.35, 0.06, 0.35] })));

  const pave = useRef<Group>(null);
  const green = useRef<Group>(null);
  const treeRefs = useRef<(Group | null)[]>([]);
  const spots = useRef<(SpotLight | null)[]>([]);
  const treeLights = useRef<(PointLight | null)[]>([]);

  useFrame(() => {
    const s = sceneProgress(progress.current) * (STORY_PANELS - 1);
    // `override` is the hidden warm-up sweep, not the visitor.
    loadBark(s, progress.current.override !== null);
    // Paving slides up from beneath the site ground (opaque — no transparency cost).
    const pv = ramp(s, T.landscape.in);
    if (pave.current) {
      pave.current.position.y = -0.6 + pv * 0.62;
      pave.current.visible = pv > 0.001;
    }
    const grow = ramp(s, T.landscape.in);
    if (green.current) {
      green.current.visible = grow > 0.001;
      green.current.scale.y = Math.max(0.001, grow);
    }
    treeRefs.current.forEach((t, i) => {
      if (!t) return;
      const k = Math.min(1, Math.max(0, grow * 1.5 - i * 0.08));
      t.scale.setScalar(Math.max(0.001, k));
      t.visible = k > 0.01;
    });
    const lit = ramp(s, T.lights.in);
    M.uplight.emissiveIntensity = lit * 4;
    spots.current.forEach((l) => l && (l.intensity = lit * 220));
    treeLights.current.forEach((l) => l && (l.intensity = lit * 40));
  });

  return (
    <group>
      {/* Plaza paving (rises into place at handover) */}
      <group ref={pave} visible={false}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 20]} receiveShadow geometry={plazaGeo} material={reflections ? undefined : M.paving}>
          {reflections && (
            <MeshReflectorMaterial
              map={paveSet.map}
              normalMap={paveSet.normalMap}
              roughnessMap={paveSet.roughnessMap}
              vertexColors
              mirror={0.3}
              blur={[160, 40]}
              resolution={384}
              mixBlur={0.6}
              mixStrength={2.6}
              mixContrast={1.15}
              roughness={0.6}
              metalness={0.25}
              depthScale={0.4}
              minDepthThreshold={0.5}
              maxDepthThreshold={1.4}
              color={PAVE_COLOR}
              envMapIntensity={1.6}
            />
          )}
        </mesh>
      </group>

      {/* Planters, soil, grass, steps, benches */}
      <group ref={green} visible={false}>
        {planterGeos.map((g, i) => (
          <mesh key={i} geometry={g.geo} position={g.p} material={M.planter} castShadow receiveShadow />
        ))}
        <BoxInstances items={soil} material={lib.earth} castShadow={false} />
        <Grass material={M.grass} />
        <BoxInstances items={steps} material={M.planter} />
        <BoxInstances items={benches} material={lib.oak} />
      </group>

      {trees.map((t, i) => (
        <group
          key={i}
          ref={(el) => {
            treeRefs.current[i] = el;
          }}
          position={[t.p[0], t.p[1], t.p[2]]}
          visible={false}
        >
          <Tree h={t.h} r={t.r} seed={t.seed} density={quality === "low" ? 4 : 8} foliage={M.foliage} bark={M.bark} />
        </group>
      ))}
      {/* Tree uplights live outside the toggled tree groups: hiding a light changes
          the scene's light count and forces every material to re-resolve its
          shader (a ~100 ms hitch). They fade by intensity instead. */}
      {trees.slice(0, 3).map((t, i) => (
        <pointLight
          key={`tl${i}`}
          ref={(el) => {
            treeLights.current[i] = el;
          }}
          position={[t.p[0], t.p[1] + t.h * 0.45, t.p[2] + 0.8]}
          intensity={0}
          distance={t.h * 1.2}
          decay={2}
          color="#ffd08a"
        />
      ))}

      {/* Ground uplights washing the concrete */}
      <BoxInstances items={lights} material={M.uplight} castShadow={false} />
      {[
        [2, 0.2, 14.4, 2, 24, 12.6],
        [-17.5, 0.2, 11.4, -17.5, 20, 9.8],
        [20.2, 0.2, 13.8, 20.2, 20, 12.2],
      ].map(([x, y, z, tx, ty, tz], i) => (
        <spotLight
          key={i}
          ref={(el) => {
            spots.current[i] = el;
            if (el) {
              el.target.position.set(tx, ty, tz);
              el.target.updateMatrixWorld();
            }
          }}
          position={[x, y, z]}
          angle={0.32}
          penumbra={1}
          distance={34}
          decay={1.6}
          intensity={0}
          color="#ffc98a"
        />
      ))}
    </group>
  );
}

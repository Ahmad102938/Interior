"use client";

/* eslint-disable react-hooks/immutability -- three.js objects are animated in useFrame */
import { useEffect, useLayoutEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  BoxGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  Euler,
  InstancedMesh,
  Matrix4,
  MeshStandardMaterial,
  PlaneGeometry,
  Quaternion,
  TorusGeometry,
  Vector3,
  type Group,
} from "three";
import { STORY_PANELS, stageTimeline as T } from "@/config/experience";
import { sceneProgress, type ProgressController } from "@/lib/animation/scroll";
import { getMaterials } from "../models/materials";
import { carpet, corrugated, deskScreen, speckle, textureSet, weave } from "../models/textures";
import { Kit } from "../models/kit";
import { usePhotos } from "../models/usePhotos";
import { SOFA_WEAVE, archingLeaf, sofa, sofaKit, taskChair, workstation } from "./furniture";
import { BoxInstances, Members, bevelBoxSized, latticeSegments, unitCylinder, useConst, type BoxItem, type Segment, type V3 } from "../models/primitives";
import { ramp } from "./stage";

/** The hall occupies level 2 of the building (floor +8.4 m). */
const Y0 = 8.4;
const YC = 12.45; // underside of the exposed soffit
const X0 = -19;
const X1 = 21;
const Z0 = -13;
const Z1 = 10.3;

/** Ring pendants (centre x, z, outer radius) — the hall's signature light. */
const RINGS: [number, number, number][] = [
  [-5, -1, 2.1],
  [3, -1, 2.1],
  [11, -1, 2.1],
  [-13, -1, 1.7],
  [-5, 6, 2.1],
  [3, 6, 2.1],
  [11, 6, 2.1],
];
const RING_Y = 11.45;

/** Where the building's six soffit lights relocate once the camera is inside. */
export const INTERIOR_LIGHTS: V3[] = [
  [-5, 10.6, -1],
  [3, 10.6, -1],
  [11, 10.6, -1],
  [3, 10.6, 6],
  [11, 10.6, 6],
  [-13, 10.6, 3],
];

/** Desk clusters (centre x, z): two rows of bench desks around a planted storage spine. */
const CLUSTERS: [number, number][] = [
  [-13, -1],
  [-5, -1],
  [3, -1],
  [11, -1],
  [-5, 6],
  [3, 6],
  [11, 6],
];
const COLUMNS: [number, number][] = [
  [-9, 2.5],
  [-1, 2.5],
  [7, 2.5],
  [15, 2.5],
  [-9, -7],
  [7, -7],
];

const ringGeo = new TorusGeometry(1, 0.045, 10, 128);
ringGeo.rotateX(Math.PI / 2);
const ductGeo = new CylinderGeometry(0.32, 0.32, 1, 20, 1, true);
ductGeo.rotateZ(Math.PI / 2);
const leafGeo = archingLeaf();
const screenGeo = new PlaneGeometry(0.59, 0.33);

function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

/** Tropical planting: arching leaves around each plant centre, one InstancedMesh per tone. */
function Plants({ centres, material, material2 }: { centres: V3[]; material: MeshStandardMaterial; material2: MeshStandardMaterial }) {
  const a = useRef<InstancedMesh>(null);
  const b = useRef<InstancedMesh>(null);
  const leaves = useConst(() => {
    const out: [Matrix4[], Matrix4[]] = [[], []];
    const rand = rng(77);
    const q = new Quaternion();
    const e = new Euler();
    for (const c of centres) {
      const n = 13 + Math.floor(rand() * 5);
      for (let i = 0; i < n; i++) {
        // Outer leaves lie lower and longer; the newest stand upright in the middle.
        const age = 1 - i / n;
        const yaw = i * 2.4 + rand() * 0.5;
        const tilt = 0.04 + age * 0.42 + rand() * 0.12;
        const len = 0.46 + age * 0.2 + rand() * 0.14;
        q.setFromEuler(e.set(tilt, 0, 0)).premultiply(new Quaternion().setFromEuler(new Euler(0, yaw, 0)));
        const m = new Matrix4().compose(new Vector3(c[0], c[1] - 0.02, c[2]), q, new Vector3(len * (0.3 + rand() * 0.1), len, len));
        out[i % 3 === 0 ? 1 : 0].push(m);
      }
    }
    return out;
  });
  useLayoutEffect(() => {
    [a.current, b.current].forEach((mesh, k) => {
      if (!mesh) return;
      leaves[k].forEach((m, i) => mesh.setMatrixAt(i, m));
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
    });
  }, [leaves]);
  return (
    <>
      <instancedMesh ref={a} args={[leafGeo, material, leaves[0].length]} />
      <instancedMesh ref={b} args={[leafGeo, material2, leaves[1].length]} />
    </>
  );
}

/**
 * INTERIOR — a finished open-plan office hall on level 2: exposed dark soffit
 * with spiral ducts and ring pendants, full-height glazing over the plaza and
 * city, oak-and-black bench desks around planted storage spines, glass meeting
 * rooms, kitchen island, lounge and an oak-slat feature wall.
 */
export function InteriorHall({ progress }: { progress: React.RefObject<ProgressController> }) {
  const lib = getMaterials();
  const M = useConst(() => {
    const duct = corrugated("#b8bec4", 1);
    duct.repeat.set(30, 1);
    const wool = textureSet("weave", weave(), 512, { strength: 1.5, roughness: [0.9, 0.08] });
    return {
      carpet: new MeshStandardMaterial({ ...textureSet("carpet", carpet(), 512, { strength: 2.5, roughness: [0.95, 0.05] }), color: "#aab4c4", roughness: 1 }),
      // Exposed services painted matte navy — engineering on show.
      soffit: new MeshStandardMaterial({ color: "#16202e", roughness: 0.9 }),
      duct: new MeshStandardMaterial({ map: duct, color: "#5b6c86", metalness: 0.55, roughness: 0.45 }),
      ring: new MeshStandardMaterial({ color: "#fff7ea", emissive: new Color("#ffe6c2"), emissiveIntensity: 0 }),
      downlight: new MeshStandardMaterial({ color: "#fff7ea", emissive: new Color("#ffe9cc"), emissiveIntensity: 0 }),
      black: new MeshStandardMaterial({ color: "#1b1c1e", roughness: 0.55, metalness: 0.2 }),
      plaster: new MeshStandardMaterial({ ...textureSet("plaster", speckle("plaster", "#f4f1ea", ["#e9e4da", "#fbf9f4", "#efe9df"], 0.6, 256, 1), 512, { strength: 0.9, roughness: [0.9, 0.08] }), color: "#efebe4", roughness: 1 }),
      glass: new MeshStandardMaterial({ color: "#a9c2d6", metalness: 0.2, roughness: 0.05, transparent: true, opacity: 0.14, depthWrite: false, side: DoubleSide, envMapIntensity: 1.6 }),
      screen: new MeshStandardMaterial({ color: "#05070a", emissive: new Color("#ffffff"), emissiveMap: deskScreen(), emissiveIntensity: 0, roughness: 0.25 }),
      chair: new MeshStandardMaterial({ color: "#232528", roughness: 0.75 }),
      chairFabric: new MeshStandardMaterial({ ...wool, color: "#4a5a72", roughness: 1 }),
      leaf: new MeshStandardMaterial({ color: "#24502b", roughness: 0.62, side: DoubleSide }),
      leaf2: new MeshStandardMaterial({ color: "#3a6a34", roughness: 0.62, side: DoubleSide }),
      soil: new MeshStandardMaterial({ color: "#2a2018", roughness: 1 }),
      sofa: new MeshStandardMaterial({ ...wool, color: "#cfc7b9", roughness: 1 }),
    };
  });
  useEffect(() => () => Object.values(M).forEach((m) => m.dispose()), [M]);

  const woollens = useConst(() => [M.chairFabric, M.sofa]);
  const loadWool = usePhotos("fabric", woollens);

  const shapes = useConst(() => {
    // Plastered wall and columns, with a recessed black skirting
    const shell = new Kit<"plaster" | "skirting">();
    const box = new BoxGeometry(1, 1, 1);
    const H = YC - Y0;
    shell.add("plaster", box, [X0 - 0.15, Y0 + H / 2, (Z0 + Z1) / 2], [0, 0, 0], [0.3, H, Z1 - Z0]);
    for (const [x, z] of COLUMNS) {
      shell.add("plaster", bevelBoxSized(0.7, H - 0.12, 0.7, 0.03), [x, Y0 + 0.12 + (H - 0.12) / 2, z]);
      shell.add("skirting", box, [x, Y0 + 0.06, z], [0, 0, 0], [0.66, 0.12, 0.66]);
    }
    // Carpet tiles under each desk cluster, bound in black
    const floor = new Kit<"carpet" | "edge">();
    for (const [x, z] of CLUSTERS) {
      floor.add("carpet", box, [x - 0.2, Y0 + 0.016, z], [0, 0, 0], [6.1, 0.012, 4.6]);
      floor.add("edge", box, [x - 0.2, Y0 + 0.013, z], [0, 0, 0], [6.16, 0.012, 4.66]);
    }
    const lounge = sofaKit();
    sofa(lounge, [-16.7, Y0, 6.5], 4.2, 3, -Math.PI / 2);
    sofa(lounge, [-14.4, Y0, 9], 3, 2, 0);
    return { shell: shell.build(2), floor: floor.build(2), lounge: lounge.build(SOFA_WEAVE), chair: taskChair(), desk: workstation() };
  });
  useEffect(
    () => () => {
      for (const set of [shapes.shell, shapes.floor, shapes.lounge, shapes.chair]) Object.values(set).forEach((g) => g.dispose());
      shapes.desk.dispose();
    },
    [shapes],
  );

  const kit = useConst(() => {
    const cx = (X0 + X1) / 2;
    const cz = (Z0 + Z1) / 2;
    const W = X1 - X0;
    const D = Z1 - Z0;
    const walls: BoxItem[] = [
      { p: [cx, (Y0 + YC) / 2, Z0 - 0.15], s: [W, YC - Y0, 0.3] },
    ];

    // Exposed services: spiral ducts, hangers, cable trays
    const ducts: BoxItem[] = [-8.5, -1.5, 5.2].map((z) => ({ p: [cx, 12.0, z], s: [W - 1, 1, 1] }));
    const hangers: Segment[] = [];
    for (const z of [-8.5, -1.5, 5.2]) for (let x = X0 + 2; x < X1; x += 4) hangers.push([[x, 12.32, z], [x, YC, z]]);
    const trays: BoxItem[] = [2.2, 9.2].map((z) => ({ p: [cx, 12.2, z], s: [W - 1, 0.06, 0.4] }));

    // Ring pendants: outer + inner concentric rings, three suspension wires each
    const rings: BoxItem[] = [];
    const wires: Segment[] = [];
    for (const [x, z, r] of RINGS) {
      rings.push({ p: [x, RING_Y, z], s: [r, 1, r] }, { p: [x, RING_Y - 0.28, z], s: [r * 0.62, 1, r * 0.62] });
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2;
        wires.push([[x + Math.cos(a) * r, RING_Y, z + Math.sin(a) * r], [x + Math.cos(a) * r * 0.4, YC, z + Math.sin(a) * r * 0.4]]);
      }
    }
    const downlights: BoxItem[] = [];
    for (let x = X0 + 2; x < X1 - 1; x += 3) for (const z of [-11, 2.6, 9.2]) downlights.push({ p: [x, YC - 0.02, z], s: [0.32, 0.03, 0.32] });

    // Curtain wall: front + right
    const glass: BoxItem[] = [
      { p: [cx, (Y0 + YC) / 2, Z1], s: [W, YC - Y0, 0.03] },
      { p: [X1, (Y0 + YC) / 2, cz], s: [0.03, YC - Y0, D] },
    ];
    const mullions: Segment[] = [];
    for (let x = X0; x <= X1 + 0.01; x += 1.6) mullions.push([[x, Y0, Z1], [x, YC, Z1]]);
    for (let z = Z0; z <= Z1 + 0.01; z += 1.6) mullions.push([[X1, Y0, z], [X1, YC, z]]);
    for (const y of [Y0 + 0.06, Y0 + 2.7, YC - 0.05]) {
      mullions.push([[X0, y, Z1], [X1, y, Z1]], [[X1, y, Z0], [X1, y, Z1]]);
    }

    // Workstations
    const tops: BoxItem[] = [];
    const legs: BoxItem[] = [];
    const spines: BoxItem[] = [];
    const fronts: BoxItem[] = [];
    const troughs: BoxItem[] = [];
    const soil: BoxItem[] = [];
    const screens: BoxItem[] = [];
    const desks: BoxItem[] = [];
    const chairs: BoxItem[] = [];
    const rand = rng(29);
    const plants: V3[] = [];
    for (const [ccx, ccz] of CLUSTERS) {
      for (const side of [-1, 1]) {
        for (const i of [-1, 0, 1]) {
          const x = ccx + i * 1.65;
          const z = ccz + side * 0.72;
          tops.push({ p: [x, Y0 + 0.74, z], s: [1.6, 0.04, 0.8] });
          const face = side > 0 ? 0 : Math.PI;
          desks.push({ p: [x, Y0 + 0.76, ccz + side * 0.45], s: [1, 1, 1], r: [0, face, 0] });
          screens.push({ p: [x, Y0 + 1.09, ccz + side * 0.4625], s: [1, 1, 1], r: [0, face, 0] });
          // Chairs left the way people leave them: pushed in, or turned a little
          chairs.push({ p: [x + (rand() - 0.5) * 0.24, Y0 + 0.02, ccz + side * (1.32 + rand() * 0.3)], s: [1, 1, 1], r: [0, face + (rand() - 0.5) * 1.1, 0] });
        }
        legs.push({ p: [ccx - 2.45, Y0 + 0.37, ccz + side * 0.72], s: [0.05, 0.74, 0.7] }, { p: [ccx + 2.45, Y0 + 0.37, ccz + side * 0.72], s: [0.05, 0.74, 0.7] });
      }
      // Planted storage spine (black carcass, oak fronts) + end cap
      spines.push({ p: [ccx, Y0 + 0.42, ccz], s: [5, 0.84, 0.46] });
      fronts.push({ p: [ccx, Y0 + 0.42, ccz - 0.235], s: [4.9, 0.74, 0.01] }, { p: [ccx, Y0 + 0.42, ccz + 0.235], s: [4.9, 0.74, 0.01] });
      troughs.push({ p: [ccx, Y0 + 0.98, ccz], s: [5, 0.28, 0.46] });
      soil.push({ p: [ccx, Y0 + 1.11, ccz], s: [4.9, 0.02, 0.38] });
      for (const dx of [-1.9, -0.65, 0.65, 1.9]) plants.push([ccx + dx, Y0 + 1.12, ccz]);
      spines.push({ p: [ccx - 2.8, Y0 + 0.55, ccz], s: [0.55, 1.1, 2.1] });
      fronts.push({ p: [ccx - 3.08, Y0 + 0.55, ccz], s: [0.01, 1, 2] });
      troughs.push({ p: [ccx - 2.8, Y0 + 1.22, ccz], s: [0.55, 0.26, 2.1] });
      for (const dz of [-0.6, 0.6]) plants.push([ccx - 2.8, Y0 + 1.35, ccz + dz]);
    }

    // Meeting rooms (glass) along the back
    const rooms: [number, number][] = [
      [-18.6, -10],
      [14, 20.8],
    ];
    const roomGlass: BoxItem[] = [];
    const roomTables: BoxItem[] = [];
    const roomChairs: BoxItem[] = [];
    for (const [a, b] of rooms) {
      roomGlass.push({ p: [(a + b) / 2, (Y0 + YC) / 2, -8.2], s: [b - a, YC - Y0, 0.03] });
      roomGlass.push({ p: [a === -18.6 ? b : a, (Y0 + YC) / 2, -10.6], s: [0.03, YC - Y0, 4.8] });
      roomTables.push({ p: [(a + b) / 2, Y0 + 0.75, -10.6], s: [3.8, 0.06, 1.4] });
      for (let k = 0; k < 4; k++) for (const sz of [-1, 1]) roomChairs.push({ p: [(a + b) / 2 - 1.35 + k * 0.9, Y0, -10.6 + sz * 1.05], s: [1, 1, 1], r: [0, sz > 0 ? 0 : Math.PI, 0] });
    }

    // Kitchen island + oak shelving on the back wall
    const island: BoxItem[] = [{ p: [2.5, Y0 + 0.48, -10.2], s: [6, 0.96, 1.2] }];
    const shelving: BoxItem[] = [];
    for (let k = 0; k < 5; k++) shelving.push({ p: [2.5, Y0 + 0.5 + k * 0.6, -12.75], s: [10, 0.04, 0.4] });
    for (const x of [-2.5, 2.5, 7.5]) shelving.push({ p: [x, Y0 + 1.6, -12.75], s: [0.04, 3.2, 0.4] });

    // Lounge (front-left, by the window)
    const coffee: BoxItem[] = [{ p: [-14.4, Y0 + 0.2, 6.2], s: [1.4, 0.4, 1.4] }];
    const rug: BoxItem[] = [{ p: [-15, Y0 + 0.012, 6.6], s: [5.2, 0.01, 5] }];

    // Feature wall: oak slats over maroon, left wall
    // Lobby piece: lit scale model of the campus (building, rooftop PV, tower, solar rows) in a glass case.
    // Off the camera path (which runs x 14–19), to the right of the hold shot at ~9 m.
    const [mx, mz] = [9.9, -4.5];
    const mb = Y0 + 0.96; // top of the model board
    const campus = {
      plinth: [{ p: [mx, Y0 + 0.45, mz], s: [2.6, 0.9, 1.8] }] as BoxItem[],
      trim: [{ p: [mx, Y0 + 0.9, mz], s: [2.64, 0.035, 1.84] }] as BoxItem[],
      board: [{ p: [mx, mb - 0.03, mz], s: [2.4, 0.06, 1.6] }] as BoxItem[],
      masses: [
        { p: [mx - 0.25, mb + 0.45, mz - 0.15], s: [1.1, 0.9, 0.7] },
        { p: [mx - 0.95, mb + 0.32, mz + 0.05], s: [0.4, 0.64, 0.8] },
      ] as BoxItem[],
      // Floor bands wrap all four faces (spandrels at 1:30)
      bands: [0, 1, 2, 3, 4, 5].map<BoxItem>((i) => ({ p: [mx - 0.25, mb + 0.12 + i * 0.13, mz - 0.15], s: [1.115, 0.028, 0.715] })),
      pv: [
        { p: [mx - 0.25, mb + 0.915, mz - 0.15], s: [0.9, 0.012, 0.5] },
        ...[0, 1, 2, 3].map<BoxItem>((i) => ({ p: [mx + 0.75, mb + 0.03, mz - 0.55 + i * 0.3], s: [0.55, 0.012, 0.16], r: [0.35, 0, 0] })),
      ] as BoxItem[],
      tower: latticeSegments({ height: 1.15, baseHalf: 0.07, topHalf: 0.02, panels: 6, origin: [mx + 0.85, mb, mz + 0.5] }),
      glass: [{ p: [mx, mb + 0.62, mz], s: [2.44, 1.24, 1.64] }] as BoxItem[],
    };

    const slats: BoxItem[] = [];
    for (let z = -6; z <= 4; z += 0.22) slats.push({ p: [X0 + 0.06, (Y0 + YC) / 2, z], s: [0.06, YC - Y0, 0.08] });

    return {
      walls, ducts, hangers, trays, rings, wires, downlights, glass, mullions, tops, legs, spines, fronts, troughs, soil, screens, desks, chairs: [...chairs, ...roomChairs], plants,
      roomGlass, roomTables, island, shelving, coffee, rug, slats, campus,
      // Navy back wall with brass inlays every 3 m
      inlays: Array.from({ length: Math.floor((X1 - X0) / 3) }, (_, i): BoxItem => ({ p: [X0 + 1.5 + i * 3, (Y0 + YC) / 2, Z0 + 0.02], s: [0.05, YC - Y0 - 0.4, 0.03] })),
    };
  });

  const root = useRef<Group>(null);
  useFrame(() => {
    const s = sceneProgress(progress.current) * (STORY_PANELS - 1);
    const vis = ramp(s, T.interior.in) * (1 - ramp(s, T.interior.out));
    if (root.current) root.current.visible = vis > 0.001;
    loadWool(s, progress.current.override !== null);
    if (vis <= 0.001) return;
    const lit = ramp(s, T.interior.lights);
    M.ring.emissiveIntensity = 0.5 + lit * 2;
    M.downlight.emissiveIntensity = 0.4 + lit * 2.2;
    M.screen.emissiveIntensity = 0.3 + lit * 0.6;
  });

  return (
    <group ref={root} visible={false}>
      {/* Floor, soffit, enclosure */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[(X0 + X1) / 2, Y0 + 0.01, (Z0 + Z1) / 2]} material={lib.terrazzo} receiveShadow>
        <planeGeometry args={[X1 - X0, Z1 - Z0]} />
      </mesh>
      <mesh position={[(X0 + X1) / 2, YC + 0.1, (Z0 + Z1) / 2]} material={M.soffit}>
        <boxGeometry args={[X1 - X0, 0.2, Z1 - Z0]} />
      </mesh>
      <mesh geometry={shapes.shell.plaster} material={M.plaster} receiveShadow />
      <mesh geometry={shapes.shell.skirting} material={M.black} />
      <mesh geometry={shapes.floor.carpet} material={M.carpet} receiveShadow />
      <mesh geometry={shapes.floor.edge} material={M.black} />
      <BoxInstances items={kit.walls} material={lib.navySpandrel} castShadow={false} />
      <BoxInstances items={kit.inlays} material={lib.brass} castShadow={false} />
      <mesh position={[X0 + 0.02, (Y0 + YC) / 2, -1]} material={lib.maroonAccent}>
        <boxGeometry args={[0.02, YC - Y0, 10.4]} />
      </mesh>
      <BoxInstances items={kit.slats} material={lib.walnut} castShadow={false} />

      {/* Exposed services */}
      <BoxInstances items={kit.ducts} material={M.duct} geometry={ductGeo} castShadow={false} receiveShadow={false} />
      <BoxInstances items={kit.trays} material={lib.galvanised} castShadow={false} />
      <Members segments={kit.hangers} thickness={0.03} material={lib.blackMetal} castShadow={false} />

      {/* Lighting */}
      <BoxInstances items={kit.rings} material={M.ring} geometry={ringGeo} castShadow={false} receiveShadow={false} />
      <Members segments={kit.wires} thickness={0.008} material={lib.blackMetal} castShadow={false} />
      <BoxInstances items={kit.downlights} material={M.downlight} geometry={unitCylinder} castShadow={false} receiveShadow={false} />

      {/* Curtain wall */}
      <BoxInstances items={kit.glass} material={M.glass} castShadow={false} receiveShadow={false} />
      <Members segments={kit.mullions} thickness={0.08} material={lib.blackMetal} castShadow={false} />

      {/* Workstations & planting */}
      <BoxInstances items={kit.tops} material={lib.oak} castShadow={false} />
      <BoxInstances items={kit.legs} material={M.black} castShadow={false} />
      <BoxInstances items={kit.spines} material={M.black} castShadow={false} />
      <BoxInstances items={kit.fronts} material={lib.oak} castShadow={false} />
      <BoxInstances items={kit.troughs} material={M.black} castShadow={false} />
      <BoxInstances items={kit.soil} material={M.soil} castShadow={false} />
      <BoxInstances items={kit.screens} material={M.screen} geometry={screenGeo} castShadow={false} receiveShadow={false} />
      <BoxInstances items={kit.desks} material={M.black} geometry={shapes.desk} castShadow={false} />
      <BoxInstances items={kit.chairs} material={M.chairFabric} geometry={shapes.chair.fabric} castShadow={false} />
      <BoxInstances items={kit.chairs} material={M.chair} geometry={shapes.chair.frame} castShadow={false} />
      <Plants centres={kit.plants} material={M.leaf} material2={M.leaf2} />

      {/* Meeting rooms, kitchen, lounge */}
      <BoxInstances items={kit.roomGlass} material={M.glass} castShadow={false} receiveShadow={false} />
      <BoxInstances items={kit.roomTables} material={lib.oak} castShadow={false} />
      <BoxInstances items={kit.island} material={lib.stone} castShadow={false} />
      <BoxInstances items={kit.shelving} material={lib.oak} castShadow={false} />
      <BoxInstances items={kit.rug} material={lib.maroonFabric} castShadow={false} />
      <mesh geometry={shapes.lounge.fabric} material={M.sofa} />
      <mesh geometry={shapes.lounge.frame} material={M.black} />
      <BoxInstances items={kit.coffee} material={lib.stone} castShadow={false} />

      {/* Campus scale model */}
      <BoxInstances items={kit.campus.plinth} material={lib.stone} bevel={0.04} castShadow={false} />
      <BoxInstances items={kit.campus.trim} material={lib.brass} castShadow={false} />
      <BoxInstances items={kit.campus.board} material={lib.modelBoard} castShadow={false} />
      <BoxInstances items={kit.campus.masses} material={lib.modelBoard} bevel={0.015} castShadow={false} />
      <BoxInstances items={kit.campus.bands} material={lib.navySpandrel} castShadow={false} />
      <BoxInstances items={kit.campus.pv} material={lib.pv} castShadow={false} />
      <Members segments={[...kit.campus.tower.legs, ...kit.campus.tower.horizontals, ...kit.campus.tower.diagonals]} thickness={0.008} material={lib.galvanised} castShadow={false} />
      <BoxInstances items={kit.campus.glass} material={M.glass} castShadow={false} receiveShadow={false} />
    </group>
  );
}

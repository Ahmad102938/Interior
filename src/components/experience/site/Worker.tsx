"use client";

import { CapsuleGeometry, CylinderGeometry, SphereGeometry, type BufferGeometry, type Material } from "three";
import { Kit } from "../models/kit";

const limb = (r: number, len: number) => new CapsuleGeometry(r, len, 4, 8);

/** Legs, torso and arms shared by the crew and the office figures. */
function figure() {
  const kit = new Kit<"trousers" | "top" | "skin" | "helmet">();
  for (const side of [-1, 1]) {
    kit.add("trousers", limb(0.078, 0.62), [side * 0.09, 0.42, 0]);
    kit.add("trousers", limb(0.055, 0.1), [side * 0.095, 0.055, 0.05], [Math.PI / 2, 0, 0]);
    kit.add("top", limb(0.058, 0.46), [side * 0.25, 1.1, 0.03], [0.14, 0, side * 0.12]);
    kit.add("skin", new SphereGeometry(0.05, 8, 6), [side * 0.285, 0.81, 0.08]);
  }
  kit.add("top", limb(0.17, 0.36), [0, 1.12, 0], [0, 0, 0], [1.12, 1, 0.78]);
  kit.add("skin", new CylinderGeometry(0.05, 0.06, 0.12, 10), [0, 1.44, 0]);
  kit.add("skin", new SphereGeometry(0.12, 16, 12), [0, 1.57, 0], [0, 0, 0], [0.92, 1.1, 1]);
  return kit;
}

const crew = figure()
  .add("helmet", new SphereGeometry(0.155, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), [0, 1.6, 0])
  .add("helmet", new CylinderGeometry(0.19, 0.19, 0.02, 20), [0, 1.6, 0.02])
  .build();
const office = figure().build();

export type WorkerMaterials = { vest: Material; trousers: Material; skin: Material; helmet: Material };

/** Stylised, faceless site worker — scale and life, not a character. */
export function Worker({ M }: { M: WorkerMaterials }) {
  return (
    <group>
      <mesh geometry={crew.trousers} material={M.trousers} castShadow />
      <mesh geometry={crew.top} material={M.vest} castShadow />
      <mesh geometry={crew.skin} material={M.skin} />
      <mesh geometry={crew.helmet} material={M.helmet} castShadow />
    </group>
  );
}

/** Dark interior silhouette (people seen through glazing). */
export function Silhouette({ material }: { material: Material }) {
  return (Object.values(office) as BufferGeometry[]).map((g, i) => <mesh key={i} geometry={g} material={material} />);
}

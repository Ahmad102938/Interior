import { BoxGeometry, CatmullRomCurve3, CylinderGeometry, LatheGeometry, TubeGeometry, Vector2, Vector3 } from "three";
import { Kit, profile } from "../models/kit";
import { bevelBoxSized, type V3 } from "../models/primitives";

/**
 * Site plant, modelled in code. Each machine points along +x with its wheels or
 * tracks on y = 0, and keeps the footprint its crew clearances were set around
 * (see `walkers` in ConstructionSite).
 */
export type MachineMaterial = "paint" | "white" | "dark" | "steel" | "glass" | "rubber" | "lamp" | "stripe" | "navy" | "sheet";
type MachineKit = Kit<MachineMaterial>;

const box = (w: number, h: number, d: number, r = 0.03) => bevelBoxSized(w, h, d, r, 1);
const rod = (r: number, len: number, sides = 12) => new CylinderGeometry(r, r, len, sides);
const TILE = 2;

/** Rod between two points in the machine's side plane (z fixed). */
function strut(kit: MachineKit, name: MachineMaterial, a: [number, number], b: [number, number], z: number, r: number) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  kit.add(name, rod(r, Math.hypot(dx, dy)), [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z], [0, 0, Math.atan2(dy, dx) - Math.PI / 2]);
}

/* ---------- Trucks ---------- */

const tyre = new LatheGeometry(
  [[0.3, -0.17], [0.47, -0.19], [0.53, -0.15], [0.55, -0.08], [0.55, 0.08], [0.53, 0.15], [0.47, 0.19], [0.3, 0.17]].map(([x, y]) => new Vector2(x, y)),
  28,
);
const rim = new LatheGeometry([[0, 0.05], [0.12, 0.09], [0.14, 0.03], [0.26, 0.03], [0.31, 0.15]].map(([x, y]) => new Vector2(x, y)), 20);

function wheels(kit: MachineKit, xs: number[], doubled: number[]) {
  for (const x of xs)
    for (const side of [-1, 1]) {
      const r: V3 = [(side * Math.PI) / 2, 0, 0];
      kit.add("rubber", tyre, [x, 0.55, side * 0.98], r).add("steel", rim, [x, 0.55, side * 0.98], r);
      if (doubled.includes(x)) kit.add("rubber", tyre, [x, 0.55, side * 0.58], r);
    }
}

/** Chassis, cab and running gear shared by the mixer and the tipper. */
function truck(kit: MachineKit, length: number, cabX: number, rear: number[]) {
  const x0 = -length / 2;
  for (const z of [-0.42, 0.42]) kit.add("dark", box(length - 0.3, 0.26, 0.1), [0, 0.98, z]);
  for (let x = x0 + 0.5; x < length / 2 - 0.5; x += 1.1) kit.add("dark", box(0.1, 0.18, 0.84), [x, 0.98, 0]);
  wheels(kit, [...rear, cabX], rear);
  for (const x of rear) for (const z of [-0.8, 0.8]) kit.add("dark", new CylinderGeometry(0.66, 0.66, 0.62, 18, 1, true, -1.1, 2.2), [x, 0.55, z], [Math.PI / 2, 0, Math.PI]);
  // Fuel tank, toolbox and side guards between the axles
  kit.add("steel", rod(0.27, 0.95, 18), [cabX - 1.55, 0.75, 0.82], [0, 0, Math.PI / 2]);
  kit.add("dark", box(0.9, 0.45, 0.4), [cabX - 1.55, 0.75, -0.82]);
  kit.add("dark", box(0.08, 0.2, 2.2), [x0 + 0.15, 0.75, 0]);
  for (const z of [-0.9, 0.9]) kit.add("lamp", box(0.05, 0.1, 0.26, 0.01), [x0 + 0.1, 0.92, z]);

  // Cab: raked windscreen, recessed grille, mirrors, steps
  const c = (x: number, y: number, z: number): V3 => [cabX + x, 1.05 + y, z];
  kit.add("white", profile([[-0.95, 0], [0.95, 0], [0.95, 1.02], [0.74, 1.98], [0.6, 2.1], [-0.85, 2.1], [-0.95, 2]], 2.3, 0.07), c(0, 0, 0));
  kit.add("glass", box(0.04, 0.9, 1.94, 0.01), c(0.86, 1.5, 0), [0, 0, 0.215]);
  for (const z of [-1.155, 1.155]) {
    kit.add("glass", profile([[-0.42, 1.12], [0.72, 1.12], [0.56, 1.86], [-0.42, 1.86]], 0.03, 0.008), c(0, 0, z));
    kit.add("dark", box(0.03, 1.72, 0.02, 0.004), c(-0.5, 1.02, z));
    kit.add("steel", box(0.16, 0.035, 0.05, 0.01), c(-0.32, 0.92, z * 1.01));
    kit.add("dark", box(0.1, 0.5, 0.24, 0.03), c(0.96, 1.5, z * 1.15));
    kit.add("dark", box(0.05, 0.05, 0.2, 0.01), c(0.88, 1.76, z * 1.05));
    kit.add("dark", box(0.55, 0.07, 0.24, 0.02), c(-0.62, -0.42, z * 0.98));
    kit.add("lamp", box(0.05, 0.18, 0.36, 0.02), c(0.99, 0.06, z * 0.74));
  }
  kit.add("dark", box(0.05, 0.62, 1.5, 0.02), c(0.95, 0.56, 0));
  for (let i = 0; i < 4; i++) kit.add("steel", box(0.03, 0.035, 1.42, 0.008), c(0.985, 0.34 + i * 0.15, 0));
  kit.add("dark", box(0.26, 0.38, 2.3, 0.06), c(0.92, -0.2, 0));
  kit.add("dark", box(0.42, 0.05, 1.9, 0.02), c(0.78, 2.06, 0), [0, 0, -0.18]); // sun visor
  kit.add("stripe", box(0.12, 0.12, 0.9, 0.05), c(-0.2, 2.16, 0)); // beacon bar
}

const DRUM: [number, number][] = [[0, -2.25], [0.55, -2.22], [0.86, -2], [1.22, -0.8], [1.25, -0.4], [1.25, 0.2], [1.1, 0.8], [0.66, 2], [0.62, 2.25], [0.52, 2.25], [0.5, 1.7]];
const drumRadius = (y: number) => {
  for (let i = 1; i < 9; i++) {
    const [r0, y0] = DRUM[i - 1];
    const [r1, y1] = DRUM[i];
    if (y <= y1 && y1 > y0) return r0 + ((r1 - r0) * (y - y0)) / (y1 - y0);
  }
  return DRUM[8][0];
};

export function mixerTruck() {
  const kit: MachineKit = new Kit();
  truck(kit, 8, 3.15, [-2.8, -1.6]);
  // Drum cradle, charging hopper, discharge chute, water tank
  kit.add("dark", profile([[-0.25, 0], [0.25, 0], [0.12, 1.15], [-0.12, 1.15]], 1.5), [1.55, 1.1, 0]);
  for (const z of [-0.75, 0.75]) kit.add("dark", profile([[-0.35, 0], [0.3, 0], [0.12, 1.5], [-0.12, 1.5]], 0.14), [-2.45, 1.1, z]);
  kit.add("white", new CylinderGeometry(0.62, 0.3, 0.7, 20, 1, true), [-3.2, 3.75, 0]);
  kit.add("white", profile([[0, 0], [-1.25, -0.85], [-1.3, -0.72], [-0.05, 0.16]], 0.5, 0.02), [-3.1, 2.35, 0]);
  kit.add("steel", rod(0.24, 1.5, 16), [1.95, 2.75, 0], [Math.PI / 2, 0, 0]);
  for (const z of [-0.2, 0.2]) kit.add("steel", box(0.05, 2.7, 0.05, 0.01), [-3.75, 2.2, z + 0.75]);
  for (let i = 0; i < 7; i++) kit.add("steel", box(0.04, 0.04, 0.42, 0.01), [-3.75, 1.05 + i * 0.36, 0.75]);

  // Drum: turned profile with two spiral mixing fins; spins about its own axis
  const drum: MachineKit = new Kit();
  const lay: V3 = [0, 0, Math.PI / 2];
  drum.add("paint", new LatheGeometry(DRUM.map(([x, y]) => new Vector2(x, y)), 36), [0, 0, 0], lay);
  for (const start of [0, Math.PI]) {
    const pts: Vector3[] = [];
    for (let i = 0; i <= 48; i++) {
      const y = -1.9 + (i / 48) * 3.8;
      const a = start + (i / 48) * Math.PI * 3;
      const r = drumRadius(y) + 0.01;
      pts.push(new Vector3(Math.cos(a) * r, y, Math.sin(a) * r));
    }
    drum.add("white", new TubeGeometry(new CatmullRomCurve3(pts), 90, 0.055, 5), [0, 0, 0], lay);
  }
  drum.add("steel", new CylinderGeometry(1.285, 1.285, 0.14, 36, 1, true), [0.1, 0, 0], lay);
  return { body: kit.build(TILE), drum: drum.build(TILE) };
}

export function tipperTruck() {
  const kit: MachineKit = new Kit();
  truck(kit, 7, 2.6, [-2.4, -1.2]);
  // Body: raked tailgate, headboard with cab protector, pressed side ribs, heaped load
  const tilt = 0.06;
  const at = (x: number, y: number, z: number): V3 => [-0.95 + x * Math.cos(tilt) - y * Math.sin(tilt), 1.25 + y * Math.cos(tilt) + x * Math.sin(tilt), z];
  const r: V3 = [0, 0, tilt];
  kit.add("paint", box(4.5, 0.14, 2.3), at(0, 0.07, 0), r);
  for (const z of [-1.12, 1.12]) {
    kit.add("paint", profile([[-2.25, 0], [2.2, 0], [2.2, 1.35], [-2.05, 1.35]], 0.08, 0.02), at(0, 0, z), r);
    kit.add("paint", box(4.4, 0.13, 0.16), at(0.05, 1.36, z), r);
    for (let x = -1.8; x <= 1.9; x += 0.72) kit.add("paint", box(0.12, 1.25, 0.08), at(x, 0.68, z * 1.05), r);
  }
  kit.add("paint", box(0.1, 1.5, 2.25), at(2.2, 0.75, 0), r);
  kit.add("paint", box(0.95, 0.07, 2.1), at(2.62, 1.55, 0), r);
  kit.add("paint", box(0.09, 1.3, 2.2), at(-2.2, 0.68, 0), [0, 0, tilt - 0.14]);
  kit.add("steel", rod(0.11, 1.3), [1.35, 1.75, 0]);
  return kit.build(TILE);
}

/* ---------- Excavator ---------- */

export function excavator() {
  // Undercarriage: track loops with grouser plates, sprockets and rollers
  const base: MachineKit = new Kit();
  const half = 1.72;
  const r = 0.44;
  const loop: [number, number][] = [];
  for (let i = 0; i <= 10; i++) loop.push([half + Math.sin((i / 10) * Math.PI) * r, 0.46 - Math.cos((i / 10) * Math.PI) * r]);
  for (let i = 0; i <= 10; i++) loop.push([-half - Math.sin((i / 10) * Math.PI) * r, 0.46 + Math.cos((i / 10) * Math.PI) * r]);
  for (const z of [-1, 1]) {
    base.add("rubber", profile(loop, 0.62, 0.02), [0, 0, z]);
    for (const y of [0.02, 0.9]) for (let x = -half; x <= half + 0.01; x += 0.215) base.add("dark", new BoxGeometry(0.06, 0.06, 0.66), [x, y, z]);
    for (const side of [-1, 1])
      for (let k = 1; k < 6; k++) {
        const a = (k / 6) * Math.PI;
        base.add("dark", new BoxGeometry(0.06, 0.06, 0.66), [side * (half + Math.sin(a) * r), 0.46 - Math.cos(a) * r, z], [0, 0, side * a]);
      }
    const out = z * 1.32;
    base.add("paint", box(3, 0.3, 0.1), [0, 0.46, out]);
    for (const x of [-half, half]) base.add("steel", rod(0.27, 0.08, 18), [x, 0.46, out], [Math.PI / 2, 0, 0]);
    for (let x = -1.1; x <= 1.2; x += 0.55) base.add("dark", rod(0.11, 0.1, 12), [x, 0.2, out], [Math.PI / 2, 0, 0]);
  }
  base.add("dark", box(2, 0.35, 1.5), [0, 0.62, 0]).add("steel", rod(0.72, 0.24, 24), [0, 0.98, 0]);

  // Upper structure (pivots at y = 1.1): deck, engine cover, counterweight, cab
  const body: MachineKit = new Kit();
  body.add("dark", box(3.5, 0.16, 2.4), [-0.35, 0.1, 0]);
  body.add("paint", profile([[-1.75, 0], [0.35, 0], [0.35, 0.92], [0.1, 1.06], [-1.6, 1.06], [-1.75, 0.95]], 1.5, 0.08), [0, 0.18, -0.42]);
  body.add("paint", profile([[-1.75, 0], [0.1, 0], [0.1, 0.78], [-1.75, 0.78]], 0.85, 0.06), [0, 0.18, 0.75]);
  const cw = new CylinderGeometry(1.2, 1.2, 1.02, 26, 1, false, Math.PI, Math.PI);
  body.add("dark", cw, [-1.55, 0.7, 0], [0, 0, 0], [0.62, 1, 1]);
  for (let i = 0; i < 5; i++) body.add("dark", box(0.5, 0.035, 0.03, 0.005), [-1.05, 0.5 + i * 0.1, -1.18]);
  body.add("steel", rod(0.07, 0.5), [-0.9, 1.45, -0.75]);
  // Cab: posts and roof in paint, glazing set just inside them
  const cab: V3 = [0.68, 0.18, 0.72];
  const inCab = (x: number, y: number, z: number): V3 => [cab[0] + x, cab[1] + y, cab[2] + z];
  body.add("glass", profile([[-0.52, 0.42], [0.58, 0.42], [0.5, 1.5], [-0.52, 1.5]], 0.86, 0.03), cab);
  body.add("paint", profile([[-0.56, 0], [0.62, 0], [0.62, 0.46], [-0.56, 0.46]], 0.94, 0.04), cab);
  body.add("dark", box(1.2, 0.1, 0.98, 0.04), inCab(-0.02, 1.54, 0));
  for (const z of [-0.44, 0.44]) for (const x of [-0.52, 0.05]) body.add("dark", box(0.07, 1.1, 0.06, 0.015), inCab(x, 1, z));
  for (const z of [-0.44, 0.44]) body.add("dark", box(0.07, 1.12, 0.06, 0.015), inCab(0.55, 1, z), [0, 0, 0.07]);
  body.add("lamp", box(0.1, 0.1, 0.16, 0.02), inCab(0.55, 1.62, 0.3)).add("lamp", box(0.1, 0.1, 0.16, 0.02), inCab(0.55, 1.62, -0.3));
  for (const z of [-1.15, -0.05]) body.add("steel", rod(0.02, 0.9, 6), [-0.7, 1.4, z]);

  // Arm (pivots at the boom foot): gooseneck boom, stick, hydraulics, toothed bucket
  const arm: MachineKit = new Kit();
  arm.add("paint", profile([[-0.12, -0.18], [0.3, -0.22], [2.1, 0.95], [2.7, 1.12], [4.75, 1.02], [4.8, 1.32], [2.6, 1.72], [1.8, 1.5], [-0.15, 0.2]], 0.42, 0.04));
  arm.add("paint", profile([[4.2, 1.72], [4.62, 1.62], [5, 1.1], [5.72, -0.6], [5.5, -0.72], [4.62, 0.86]], 0.3, 0.03));
  for (const [x, y] of [[0, 0], [4.72, 1.18], [5.6, -0.6]]) arm.add("steel", rod(0.11, 0.56, 14), [x, y, 0], [Math.PI / 2, 0, 0]);
  for (const z of [-0.3, 0.3]) {
    strut(arm, "dark", [0.35, -0.35], [1.25, 0.35], z, 0.085);
    strut(arm, "steel", [1.2, 0.32], [2.05, 0.98], z, 0.045);
  }
  strut(arm, "dark", [2.5, 1.82], [3.6, 1.86], 0, 0.085);
  strut(arm, "steel", [3.55, 1.86], [4.3, 1.68], 0, 0.045);
  strut(arm, "dark", [4.85, 1.3], [5.35, 0.35], 0.08, 0.065);
  strut(arm, "steel", [5.33, 0.4], [5.82, -0.45], 0.08, 0.035);
  const shell: [number, number][] = [[0.28, 0.12], [0.34, -0.3], [0.1, -0.72], [-0.3, -0.86], [-0.62, -0.7], [-0.58, -0.62], [-0.28, -0.74], [0.04, -0.62], [0.22, -0.28], [0.16, 0.1]];
  arm.add("dark", profile(shell, 1, 0.01), [5.55, -0.62, 0]);
  for (const z of [-0.49, 0.49]) arm.add("dark", profile([[0.28, 0.12], [0.34, -0.3], [0.1, -0.72], [-0.3, -0.86], [-0.62, -0.7], [-0.3, 0.02]], 0.04, 0.008), [5.55, -0.62, z]);
  for (const z of [-0.4, -0.2, 0, 0.2, 0.4]) arm.add("steel", profile([[0, 0.05], [0, -0.05], [-0.24, 0.05]], 0.1, 0.008), [4.95, -1.3, z]);
  return { base: base.build(TILE), body: body.build(TILE), arm: arm.build(TILE) };
}

/* ---------- Site cabins ---------- */

/** Stackable steel cabins: ribbed walls in a navy frame, windows, door and steps. */
export function siteCabins(at: V3[]) {
  const kit: MachineKit = new Kit();
  const [w, h, d] = [6, 2.6, 2.5];
  for (const [x, y, z] of at) {
    const o = (dx: number, dy: number, dz: number): V3 => [x + dx, y + dy, z + dz];
    kit.add("sheet", new BoxGeometry(w - 0.12, h - 0.2, d - 0.12), o(0, 0, 0));
    for (const dx of [-1, 1]) for (const dz of [-1, 1]) kit.add("navy", box(0.16, h - 0.02, 0.16), o((dx * (w - 0.16)) / 2, 0, (dz * (d - 0.16)) / 2));
    for (const dy of [-1, 1]) {
      for (const dz of [-1, 1]) kit.add("navy", box(w - 0.3, 0.16, 0.12), o(0, (dy * (h - 0.18)) / 2, (dz * (d - 0.13)) / 2));
      for (const dx of [-1, 1]) kit.add("navy", box(0.12, 0.16, d - 0.3), o((dx * (w - 0.13)) / 2, (dy * (h - 0.18)) / 2, 0));
    }
    const front = d / 2;
    for (const dx of [-1.75, 0.25]) {
      kit.add("white", box(1.36, 1.06, 0.08, 0.02), o(dx, 0.22, front - 0.03));
      kit.add("glass", box(1.2, 0.9, 0.04, 0.01), o(dx, 0.22, front + 0.015));
      kit.add("white", box(0.05, 0.9, 0.05, 0.01), o(dx, 0.22, front + 0.02));
    }
    kit.add("white", box(0.96, 2.06, 0.07, 0.02), o(2, -0.17, front - 0.02));
    kit.add("steel", box(0.05, 0.16, 0.08, 0.01), o(1.66, -0.15, front + 0.03));
    if (y < 2) for (const k of [0, 1]) kit.add("steel", box(1.1, 0.06, 0.32, 0.01), o(2, -h / 2 + 0.12 + k * 0.12, front + 0.5 - k * 0.3));
  }
  // 2.4 m per repeat = 15 cm between sheet ribs.
  return kit.build(2.4);
}

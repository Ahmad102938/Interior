import { BoxGeometry, BufferGeometry, CylinderGeometry, Float32BufferAttribute, SphereGeometry } from "three";
import { Kit } from "../models/kit";
import { bevelBoxSized, type V3 } from "../models/primitives";

/** Office furniture modelled in code; every piece stands on y = 0 and faces −z. */
const box = (w: number, h: number, d: number, r = 0.01) => bevelBoxSized(w, h, d, r, 1);
/** Metres per repeat of the wool weave. */
const WEAVE = 0.6;

/** Padded panel curved around the sitter (`bend` metres of wrap at its edges). */
function curvedPad(w: number, h: number, d: number, bend: number, lumbar: number) {
  const g = new BoxGeometry(w, h, d, 8, 6, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = (p.getX(i) / w) * 2;
    const v = (p.getY(i) / h) * 2;
    // Rounded outline, wrapped sides, lumbar support
    p.setX(i, p.getX(i) * (1 - 0.12 * v * v * v * v));
    p.setY(i, p.getY(i) * (1 - 0.1 * u * u * u * u));
    p.setZ(i, p.getZ(i) * (1 - 0.35 * Math.max(u * u, v * v) ** 3) - bend * u * u - lumbar * Math.cos((v + 0.45) * 1.6));
  }
  g.computeVertexNormals();
  return g;
}

/** Task chair: curved back on a spine, padded seat, armrests, gas lift, five-star base on castors. */
export function taskChair() {
  const kit = new Kit<"fabric" | "frame">();
  kit.add("fabric", bevelBoxSized(0.5, 0.085, 0.48, 0.04, 2), [0, 0.48, 0]);
  kit.add("fabric", curvedPad(0.47, 0.58, 0.045, 0.07, 0.025), [0, 0.88, 0.27], [0.12, 0, 0]);
  kit.add("frame", box(0.07, 0.5, 0.025), [0, 0.7, 0.3], [0.12, 0, 0]);
  kit.add("frame", box(0.07, 0.03, 0.22), [0, 0.43, 0.2]);
  kit.add("frame", box(0.24, 0.04, 0.24), [0, 0.42, 0]);
  for (const x of [-0.29, 0.29]) {
    kit.add("frame", box(0.03, 0.24, 0.05), [x, 0.55, 0.05]);
    kit.add("frame", box(0.07, 0.03, 0.26, 0.012), [x, 0.68, 0]);
    kit.add("frame", box(0.1, 0.025, 0.05), [x * 0.85, 0.435, 0.05]);
  }
  kit.add("frame", new CylinderGeometry(0.024, 0.024, 0.22, 10), [0, 0.31, 0]);
  kit.add("frame", new CylinderGeometry(0.04, 0.045, 0.14, 12), [0, 0.17, 0]);
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2 + 0.3;
    kit.add("frame", box(0.3, 0.03, 0.045), [Math.cos(a) * 0.15, 0.1, -Math.sin(a) * 0.15], [0, a, 0]);
    kit.add("frame", new SphereGeometry(0.035, 6, 4), [Math.cos(a) * 0.29, 0.036, -Math.sin(a) * 0.29]);
  }
  return kit.build(WEAVE) as { fabric: BufferGeometry; frame: BufferGeometry };
}

/** Monitor on a stand with keyboard and mouse, placed on a desk top. The lit panel is separate. */
export function workstation() {
  const kit = new Kit<"frame">();
  kit.add("frame", box(0.62, 0.36, 0.022), [0, 0.33, 0]);
  kit.add("frame", box(0.05, 0.26, 0.02), [0, 0.15, -0.025]);
  kit.add("frame", box(0.22, 0.012, 0.16, 0.004), [0, 0.007, -0.01]);
  kit.add("frame", box(0.4, 0.014, 0.12, 0.004), [0, 0.008, 0.34]);
  kit.add("frame", box(0.055, 0.022, 0.09, 0.01), [0.29, 0.012, 0.34]);
  return kit.build().frame!;
}

/** Sofa from base, loose seat and back cushions. `cushions` along x; back towards +z. */
export function sofa(kit: Kit<"fabric" | "frame">, at: V3, length: number, cushions: number, turn: number, back = true) {
  const c = Math.cos(turn);
  const s = Math.sin(turn);
  const o = (x: number, y: number, z: number): V3 => [at[0] + x * c + z * s, at[1] + y, at[2] - x * s + z * c];
  const r: V3 = [0, turn, 0];
  kit.add("frame", box(length - 0.1, 0.06, 0.86), o(0, 0.09, 0), r);
  kit.add("fabric", bevelBoxSized(length, 0.2, 0.95, 0.04, 2), o(0, 0.22, 0), r);
  const w = length / cushions;
  for (let i = 0; i < cushions; i++) {
    const x = -length / 2 + w * (i + 0.5);
    kit.add("fabric", bevelBoxSized(w - 0.02, 0.17, back ? 0.74 : 0.9, 0.06, 2), o(x, 0.4, back ? -0.1 : 0), r);
    if (back) kit.add("fabric", bevelBoxSized(w - 0.03, 0.46, 0.2, 0.08, 2), o(x, 0.66, 0.33), [0.16, turn, 0]);
  }
}
export const sofaKit = () => new Kit<"fabric" | "frame">();
export const SOFA_WEAVE = WEAVE;

/**
 * Broad arching leaf, 1 m long from its base at the origin: a stalk, a blade
 * folded along the midrib, and a tip that bends over under its own weight (+z).
 */
export function archingLeaf(): BufferGeometry {
  const rows = 7;
  const pos: number[] = [];
  const idx: number[] = [];
  let y = 0;
  let z = 0;
  for (let i = 0; i <= rows; i++) {
    const t = i / rows;
    const lean = t * t * 1.5;
    if (i) {
      y += Math.cos(lean) / rows;
      z += Math.sin(lean) / rows;
    }
    const blade = Math.max(0, (t - 0.18) / 0.82);
    const w = 0.012 + 0.5 * Math.sin(Math.PI * Math.pow(blade, 0.75)) * (blade > 0 ? 1 : 0);
    const fold = w * 0.28;
    pos.push(-w, y + fold * Math.sin(lean), z + fold * -Math.cos(lean), 0, y, z, w, y + fold * Math.sin(lean), z + fold * -Math.cos(lean));
    if (i) {
      const a = (i - 1) * 3;
      const b = i * 3;
      idx.push(a, a + 1, b + 1, a, b + 1, b, a + 1, a + 2, b + 2, a + 1, b + 2, b + 1);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

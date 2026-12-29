import { BufferGeometry, Color, Float32BufferAttribute, Quaternion, Vector3 } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/**
 * Procedural broadleaf tree: a trunk that forks into three generations of
 * curved, tapering branches, with sprays of leaves around the outer twigs.
 * Everything merges into two geometries (bark, leaves): two draw calls a tree.
 */
export type TreeGeometry = { bark: BufferGeometry; leaves: BufferGeometry };
type Rand = () => number;

const UP = new Vector3(0, 1, 0);
/** Metres of trunk covered by one bark texture repeat. */
const BARK_TILE = 1.4;

/** Tapered tube through `points`, with bark UVs that wrap a whole number of times. */
function limb(points: Vector3[], r0: number, r1: number, sides: number): BufferGeometry {
  const pos: number[] = [];
  const nrm: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const q = new Quaternion();
  const dir = new Vector3();
  const n = new Vector3();
  const wraps = Math.max(1, Math.round((2 * Math.PI * r0) / BARK_TILE));
  let along = 0;
  points.forEach((p, i) => {
    dir.subVectors(points[Math.min(i + 1, points.length - 1)], points[Math.max(i - 1, 0)]).normalize();
    q.setFromUnitVectors(UP, dir);
    if (i) along += p.distanceTo(points[i - 1]);
    const r = r0 + (r1 - r0) * (i / (points.length - 1));
    for (let k = 0; k <= sides; k++) {
      const a = (k / sides) * Math.PI * 2;
      n.set(Math.cos(a), 0, Math.sin(a)).applyQuaternion(q);
      pos.push(p.x + n.x * r, p.y + n.y * r, p.z + n.z * r);
      nrm.push(n.x, n.y, n.z);
      uv.push((k / sides) * wraps, along / BARK_TILE);
    }
    if (i === 0) return;
    const row = sides + 1;
    for (let k = 0; k < sides; k++) {
      const a = (i - 1) * row + k;
      const b = i * row + k;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  });
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new Float32BufferAttribute(nrm, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

/** Path that starts along `dir` and bends gently towards the light. */
function grow(from: Vector3, dir: Vector3, length: number, steps: number, lift: number, wobble: number, rand: Rand): Vector3[] {
  const pts = [from.clone()];
  const d = dir.clone().normalize();
  for (let i = 0; i < steps; i++) {
    d.x += (rand() - 0.5) * wobble;
    d.z += (rand() - 0.5) * wobble;
    d.y += lift / steps;
    d.normalize();
    pts.push(pts[i].clone().addScaledVector(d, length / steps));
  }
  return pts;
}

/** Direction tilted `tilt` radians off `axis`, at angle `spin` around it. */
function splay(axis: Vector3, tilt: number, spin: number): Vector3 {
  const v = new Vector3(Math.sin(tilt) * Math.cos(spin), Math.cos(tilt), Math.sin(tilt) * Math.sin(spin));
  return v.applyQuaternion(new Quaternion().setFromUnitVectors(UP, axis.clone().normalize()));
}

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

/**
 * @param h overall height · @param r canopy radius (metres)
 * @param density leaf sprays per twig (lower on phones)
 */
export function buildTree(h: number, r: number, rand: Rand, density: number): TreeGeometry {
  const bark: BufferGeometry[] = [];
  const tips: Vector3[] = [];
  const trunkH = h * 0.42;
  const r0 = 0.05 + h * 0.018;

  const trunk = grow(new Vector3(0, -0.15, 0), new Vector3((rand() - 0.5) * 0.08, 1, (rand() - 0.5) * 0.08), trunkH + 0.15, 5, 0.1, 0.06, rand);
  // Slight root flare where the trunk meets the soil.
  bark.push(limb([trunk[0], trunk[0].clone().lerp(trunk[1], 0.25)], r0 * 1.5, r0, 10));
  bark.push(limb(trunk, r0, r0 * 0.68, 10));

  const top = trunk[trunk.length - 1];
  const canopyH = h - trunkH;
  const mains = 8;
  for (let i = 0; i < mains; i++) {
    // The first main carries the crown up; the rest spiral out around the trunk.
    const leader = i === 0;
    const start = leader ? top : trunk[trunk.length - 2].clone().lerp(top, 0.25 + 0.75 * (i / mains));
    const spin = i * GOLDEN + rand() * 0.5;
    const d1 = splay(UP, leader ? 0.12 : 1.15 - 0.75 * (i / mains) + rand() * 0.15, spin);
    const l1 = leader ? canopyH * 0.45 : (r + (canopyH * 0.6 - r) * (i / mains)) * (0.62 + rand() * 0.14);
    const main = grow(start, d1, l1, 4, 0.35, 0.22, rand);
    bark.push(limb(main, r0 * 0.5, r0 * 0.2, 7));

    for (let j = 0; j < 4; j++) {
      const at = main[Math.min(4, 1 + j)];
      const axis = at.clone().sub(main[Math.min(3, j)]);
      const d2 = splay(axis, j === 3 ? 0.15 : 0.75 + rand() * 0.3, j * GOLDEN + rand());
      const l2 = Math.min(r, canopyH) * (0.3 + rand() * 0.14);
      const branch = grow(at, d2, l2, 3, 0.25, 0.3, rand);
      bark.push(limb(branch, r0 * 0.2, r0 * 0.08, 5));
      tips.push(branch[2], branch[3]);

      for (let k = 0; k < 2; k++) {
        const twigAxis = branch[2].clone().sub(branch[1]);
        const twig = grow(branch[1 + k], splay(twigAxis, 0.8, k * Math.PI + rand()), l2 * 0.55, 2, 0.1, 0.3, rand);
        bark.push(limb(twig, r0 * 0.08, r0 * 0.03, 3));
        tips.push(twig[2]);
      }
    }
  }

  const merged = mergeGeometries(bark)!;
  bark.forEach((g) => g.dispose());
  return { bark: merged, leaves: foliage(tips, r, rand, density) };
}

/**
 * Leaf sprays: small double-triangle cards folded along the middle. Normals
 * point away from the crown's centre instead of along each card, so the canopy
 * shades as one soft volume; vertex colours darken its inside.
 */
function foliage(tips: Vector3[], r: number, rand: Rand, density: number): BufferGeometry {
  const centre = tips.reduce((c, t) => c.add(t), new Vector3()).divideScalar(tips.length);
  const reach = Math.max(...tips.map((t) => t.distanceTo(centre)));
  const pos: number[] = [];
  const nrm: number[] = [];
  const uv: number[] = [];
  const col: number[] = [];
  const idx: number[] = [];
  const q = new Quaternion();
  const e = new Vector3();
  const p = new Vector3();
  const v = new Vector3();
  const n = new Vector3();
  const c = new Color();
  // [x, y, fold] per vertex: two quads hinged on the spray's stem.
  const card = [
    [-0.5, 0, 0.12], [0, 0, 0], [0.5, 0, 0.12],
    [-0.5, 1, 0.12], [0, 1, 0], [0.5, 1, 0.12],
  ];
  for (const tip of tips) {
    for (let i = 0; i < density; i++) {
      const size = (0.26 + 0.085 * r) * (0.8 + rand() * 0.5);
      e.set(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(size * 2);
      p.copy(tip).add(e);
      // Sprays hang outwards from the crown, in every orientation around that.
      v.subVectors(p, centre).normalize();
      v.x += (rand() - 0.5) * 1.6;
      v.y += (rand() - 0.5) * 1.6;
      v.z += (rand() - 0.5) * 1.6;
      q.setFromUnitVectors(UP, v.normalize());
      q.multiply(new Quaternion().setFromAxisAngle(UP, rand() * Math.PI * 2));

      const depth = Math.min(1, p.distanceTo(centre) / reach);
      const light = 0.45 + 0.55 * depth;
      c.setHSL(0.25 + (rand() - 0.5) * 0.045, 0.3 + rand() * 0.12, (0.34 + rand() * 0.14) * light);

      const base = pos.length / 3;
      for (const [x, y, fold] of card) {
        v.set(x * size, (y - 0.15) * size, fold * size).applyQuaternion(q).add(p);
        n.subVectors(v, centre).normalize();
        pos.push(v.x, v.y, v.z);
        nrm.push(n.x, n.y, n.z);
        uv.push(x + 0.5, y);
        col.push(c.r, c.g, c.b);
      }
      idx.push(base, base + 1, base + 4, base, base + 4, base + 3, base + 1, base + 2, base + 5, base + 1, base + 5, base + 4);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new Float32BufferAttribute(nrm, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setAttribute("color", new Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  return g;
}

/** One curved grass blade, 1 m tall, tapering to a point and bending forward. */
export function grassBlade(): BufferGeometry {
  const rows = [
    [0.022, 0, 0],
    [0.018, 0.4, 0.05],
    [0.011, 0.75, 0.17],
  ];
  const pos: number[] = [];
  const nrm: number[] = [];
  for (const [w, y, z] of rows) pos.push(-w, y, z, w, y, z);
  pos.push(0, 1, 0.34);
  // Lit like the ground it grows from, so a bed reads as one soft surface.
  for (let i = 0; i < 7; i++) nrm.push(0, 0.9, 0.43);
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new Float32BufferAttribute(nrm, 3));
  g.setIndex([0, 1, 3, 0, 3, 2, 2, 3, 5, 2, 5, 4, 4, 5, 6]);
  return g;
}

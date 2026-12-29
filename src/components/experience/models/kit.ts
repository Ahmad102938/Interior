import { BufferAttribute, BufferGeometry, Euler, ExtrudeGeometry, Matrix4, Quaternion, Shape, Vector3 } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { V3 } from "./primitives";

/**
 * Collects shaped parts by material name and merges each material into one
 * geometry: a detailed object costs one draw call per material, however many
 * parts it has. UVs are box-projected in metres (`tile` per repeat), so grain,
 * weave and wear keep a true scale on every part.
 */
export class Kit<Name extends string> {
  private parts = new Map<Name, BufferGeometry[]>();

  add(name: Name, geometry: BufferGeometry, p: V3 = [0, 0, 0], r: V3 = [0, 0, 0], s: V3 = [1, 1, 1]) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    for (const key of Object.keys(g.attributes)) if (key !== "position" && key !== "normal") g.deleteAttribute(key);
    if (!g.attributes.normal) g.computeVertexNormals();
    g.applyMatrix4(new Matrix4().compose(new Vector3(...p), new Quaternion().setFromEuler(new Euler(...r)), new Vector3(...s)));
    const list = this.parts.get(name);
    if (list) list.push(g);
    else this.parts.set(name, [g]);
    return this;
  }

  build(tile = 1): Partial<Record<Name, BufferGeometry>> {
    const out: Partial<Record<Name, BufferGeometry>> = {};
    for (const [name, parts] of this.parts) {
      const g = mergeGeometries(parts)!;
      parts.forEach((p) => p.dispose());
      out[name] = boxProject(g, tile);
    }
    return out;
  }
}

/** Box-projected UVs from position and dominant normal axis. */
export function boxProject(g: BufferGeometry, tile: number) {
  const { position: pos, normal: nrm } = g.attributes;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const ax = Math.abs(nrm.getX(i));
    const ay = Math.abs(nrm.getY(i));
    const az = Math.abs(nrm.getZ(i));
    const [u, v] = ax >= ay && ax >= az ? [pos.getZ(i), pos.getY(i)] : ay >= az ? [pos.getX(i), pos.getZ(i)] : [pos.getX(i), pos.getY(i)];
    uv[i * 2] = u / tile;
    uv[i * 2 + 1] = v / tile;
  }
  g.setAttribute("uv", new BufferAttribute(uv, 2));
  return g;
}

/** Side profile (x, y) extruded across z, centred, with a small bevel. */
export function profile(points: [number, number][], depth: number, bevel = 0.04) {
  const shape = new Shape();
  points.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
  shape.closePath();
  const g = new ExtrudeGeometry(shape, { depth: depth - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments: 8 });
  g.translate(0, 0, -(depth - bevel * 2) / 2);
  return g;
}

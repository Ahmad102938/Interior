/**
 * Pure helpers turning a procedural colour image into PBR detail maps.
 * Height comes from luminance (dark joints, grain and tie holes read as
 * recesses); normals are a tiling Sobel of that height; roughness varies
 * around a base value with it. No three.js here — plain typed arrays.
 */

/** Rec. 709 luminance of RGBA pixels, 0..1. */
export function lumaHeight(rgba: Uint8ClampedArray, size: number): Float32Array {
  const h = new Float32Array(size * size);
  for (let i = 0; i < h.length; i++) {
    const o = i * 4;
    h[i] = (0.2126 * rgba[o] + 0.7152 * rgba[o + 1] + 0.0722 * rgba[o + 2]) / 255;
  }
  return h;
}

/** 3×3 box blur, wrapping at the edges (keeps the maps tileable). */
export function blurHeight(src: Float32Array, size: number): Float32Array {
  const out = new Float32Array(src.length);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let sum = 0;
      for (let dy = -1; dy <= 1; dy++) {
        const row = ((y + dy + size) % size) * size;
        for (let dx = -1; dx <= 1; dx++) sum += src[row + ((x + dx + size) % size)];
      }
      out[y * size + x] = sum / 9;
    }
  }
  return out;
}

/**
 * Tangent-space normal map (OpenGL convention, +Y up) from a height field via
 * a wrapping Sobel filter. A flat field gives (128, 128, 255) everywhere.
 */
export function heightToNormal(height: Float32Array, size: number, strength: number): Uint8ClampedArray {
  const out = new Uint8ClampedArray(size * size * 4);
  const at = (x: number, y: number) => height[((y + size) % size) * size + ((x + size) % size)];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx =
        at(x + 1, y - 1) + 2 * at(x + 1, y) + at(x + 1, y + 1) - (at(x - 1, y - 1) + 2 * at(x - 1, y) + at(x - 1, y + 1));
      // Canvas y runs down, texture v runs up: flip so raised edges light from above.
      const dy =
        at(x - 1, y - 1) + 2 * at(x, y - 1) + at(x + 1, y - 1) - (at(x - 1, y + 1) + 2 * at(x, y + 1) + at(x + 1, y + 1));
      let nx = -dx * strength;
      let ny = -dy * strength;
      let nz = 1;
      const len = Math.hypot(nx, ny, nz);
      nx /= len;
      ny /= len;
      nz /= len;
      const o = (y * size + x) * 4;
      out[o] = Math.round((nx * 0.5 + 0.5) * 255);
      out[o + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      out[o + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      out[o + 3] = 255;
    }
  }
  return out;
}

/**
 * Roughness map (three.js reads the G channel): recesses rougher, raised
 * surfaces smoother, `base ± variance`.
 */
export function heightToRoughness(height: Float32Array, size: number, base: number, variance: number): Uint8ClampedArray {
  let mean = 0;
  for (let i = 0; i < height.length; i++) mean += height[i];
  mean /= height.length;
  const out = new Uint8ClampedArray(size * size * 4);
  for (let i = 0; i < height.length; i++) {
    const r = Math.min(1, Math.max(0.02, base - (height[i] - mean) * variance * 4));
    const v = Math.round(r * 255);
    const o = i * 4;
    out[o] = out[o + 1] = out[o + 2] = v;
    out[o + 3] = 255;
  }
  return out;
}

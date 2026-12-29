import { ImageBitmapLoader, NoColorSpace, RepeatWrapping, SRGBColorSpace, Texture, type WebGLRenderer } from "three";

/**
 * Photographic PBR sets in public/textures/hero (see CREDITS.md there). They
 * replace a generated set once downloaded; until then, or if a download fails,
 * the generated surface simply stays.
 */
const PHOTO_SIZES = {
  bark: [512], // trunks are never close to the camera
  fabric: [512], // fine weave at 0.6 m per repeat
} as const satisfies Record<string, readonly (512 | 1024)[]>;

export type PhotoName = keyof typeof PHOTO_SIZES;
export type PhotoSet = { map: Texture; normalMap: Texture; roughnessMap: Texture };

const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/**
 * Downloads one set, decodes it off the main thread and uploads one map per
 * frame, so swapping it in mid-scroll never lands as a single long frame.
 */
export async function loadPhotoSet(name: PhotoName, size: 512 | 1024, gl: WebGLRenderer, signal: AbortSignal): Promise<PhotoSet> {
  const sizes: readonly number[] = PHOTO_SIZES[name];
  const px = sizes.includes(size) ? size : sizes[0];
  const loader = new ImageBitmapLoader();
  // Bitmaps ignore Texture.flipY, so they are flipped while decoding.
  loader.setOptions({ imageOrientation: "flipY", premultiplyAlpha: "none", colorSpaceConversion: "none" });
  const bitmaps = await Promise.all(["color", "normal", "roughness"].map((k) => loader.loadAsync(`/textures/hero/${name}-${k}-${px}.webp`)));

  const textures: Texture[] = [];
  for (const [i, bitmap] of bitmaps.entries()) {
    await nextFrame();
    if (signal.aborted) {
      textures.forEach((t) => t.dispose());
      bitmaps.forEach((b) => b.close());
      throw new DOMException("Hero unmounted", "AbortError");
    }
    const t = new Texture(bitmap);
    t.wrapS = t.wrapT = RepeatWrapping;
    t.flipY = false;
    t.anisotropy = 8;
    t.colorSpace = i === 0 ? SRGBColorSpace : NoColorSpace;
    t.needsUpdate = true;
    gl.initTexture(t);
    textures.push(t);
  }
  return { map: textures[0], normalMap: textures[1], roughnessMap: textures[2] };
}

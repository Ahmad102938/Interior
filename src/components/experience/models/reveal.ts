import { useEffect, useMemo } from "react";
import { Plane, Vector3, type Material } from "three";

/**
 * The cut sits a little above the requested height, so a fully risen part's
 * top face never lies exactly on the clip plane (which flickers as the camera moves).
 */
const CLIP_EPS = 0.03;

/**
 * Reveals geometry upward by clipping instead of scaling, so bevels and
 * textures never stretch while a part "rises". Returns a private clone of the
 * material (local clipping needs renderer.localClippingEnabled — set in
 * ExperienceCanvas) and a setter for the world-space height of the cut.
 */
export function useRevealClip(material: Material) {
  const clip = useMemo(() => {
    const plane = new Plane(new Vector3(0, -1, 0), 0);
    const m = material.clone();
    m.clippingPlanes = [plane];
    m.clipShadows = true;
    return {
      material: m,
      set(height: number) {
        plane.constant = height + CLIP_EPS;
      },
    };
  }, [material]);
  useEffect(() => () => clip.material.dispose(), [clip]);
  return clip;
}

/** Non-hook variant for lists of parts: call `dispose()` on unmount. */
export function makeRevealClip(material: Material) {
  const plane = new Plane(new Vector3(0, -1, 0), 0);
  const m = material.clone();
  m.clippingPlanes = [plane];
  m.clipShadows = true;
  return {
    material: m,
    set(height: number) {
      plane.constant = height + CLIP_EPS;
    },
    dispose: () => m.dispose(),
  };
}

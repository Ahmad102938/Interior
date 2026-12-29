"use client";

import { useCallback, useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import type { MeshStandardMaterial, Texture } from "three";
import { useSceneQuality } from "../quality";
import { loadPhotoSet, type PhotoName } from "./photo";

/** Photo textures are requested once the visitor starts moving through the story. */
const PHOTOS_FROM = 0.15;

/**
 * Returns a per-frame check: call it with the story position (and whether the
 * hidden warm-up is driving it). The first time a real visitor has moved, the
 * photo set is downloaded and swapped into `materials`; on failure they keep
 * their generated surface.
 */
export function usePhotos(name: PhotoName, materials: MeshStandardMaterial[], tint?: string) {
  const gl = useThree((s) => s.gl);
  const { settings } = useSceneQuality();
  const request = useRef<AbortController | null>(null);
  const maps = useRef<Texture[]>([]);
  useEffect(
    () => () => {
      request.current?.abort();
      request.current = null;
      maps.current.forEach((t) => t.dispose());
      maps.current = [];
    },
    [],
  );
  return useCallback(
    (s: number, warming: boolean) => {
      if (request.current || warming || s <= PHOTOS_FROM) return;
      const ctl = (request.current = new AbortController());
      loadPhotoSet(name, settings.textureSize, gl, ctl.signal).then(
        (set) => {
          maps.current = Object.values(set);
          for (const m of materials) {
            Object.assign(m, set);
            if (tint) m.color.set(tint);
          }
        },
        () => {}, // offline, blocked or unmounted: the generated surface stays
      );
    },
    [name, materials, tint, settings.textureSize, gl],
  );
}

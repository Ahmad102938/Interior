"use client";

/* Mutates renderer state (gl.info) outside React render — see BuildingSite.tsx. */
/* eslint-disable react-hooks/immutability */
import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type { Quality } from "@/config/experience";
import { sceneProgress, type ProgressController } from "@/lib/animation/scroll";

export type HeroStats = { fps: number; calls: number; triangles: number; quality: Quality; stage: number; decline: number };

declare global {
  interface Window {
    __heroStats?: HeroStats;
    __heroReadyAt?: number;
  }
}

/**
 * Dev-only readout (mounted with ?stats): fps, draw calls and triangles for the
 * whole frame (all composer passes), written to window.__heroStats every 500 ms.
 */
export default function SceneStats({
  progress,
  quality,
  decline = 0,
}: {
  progress: React.RefObject<ProgressController>;
  quality: Quality;
  decline?: number;
}) {
  const gl = useThree((s) => s.gl);
  const acc = useRef({ frames: 0, time: 0, calls: 0, triangles: 0 });

  useEffect(() => {
    gl.info.autoReset = false;
    return () => {
      gl.info.autoReset = true;
    };
  }, [gl]);

  useFrame((_, dt) => {
    const a = acc.current;
    // gl.info holds everything rendered since the last reset — i.e. the previous frame.
    a.calls = gl.info.render.calls;
    a.triangles = gl.info.render.triangles;
    gl.info.reset();
    a.frames += 1;
    a.time += dt;
    if (a.time >= 0.5) {
      window.__heroStats = {
        fps: Math.round(a.frames / a.time),
        calls: a.calls,
        triangles: a.triangles,
        quality,
        stage: Math.round(sceneProgress(progress.current) * 50) / 10,
        decline,
      };
      a.frames = 0;
      a.time = 0;
    }
  });
  return null;
}

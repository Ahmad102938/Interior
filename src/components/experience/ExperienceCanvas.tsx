"use client";

import { memo, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { NeutralToneMapping, SRGBColorSpace } from "three";
import { degradeSettings, qualitySettings, type Layout, type Quality } from "@/config/experience";
import type { ProgressController } from "@/lib/animation/scroll";
import { ExperienceScene } from "./ExperienceScene";
import { Effects } from "./Effects";
import { SceneQualityContext, type SceneQuality } from "./quality";

type Props = {
  progress: React.RefObject<ProgressController>;
  quality: Quality;
  layout: Layout;
  /** Whether the hero is on screen — rendering is suspended when it is not. */
  active: boolean;
  onReady: () => void;
  /** GPU reset / context loss → caller falls back to the static story. */
  onContextLost: () => void;
};

/**
 * Memoised: chapter changes re-render the HTML story, never the R3F tree
 * (reconciling the whole scene in one frame caused a visible hitch).
 */
export default memo(function ExperienceCanvas({ progress, quality, layout, active, onReady, onContextLost }: Props) {
  // Dev: ?decline=0..3 starts at a forced step-down level (headless browsers rarely decline on their own).
  const [declineLevel, setDeclineLevel] = useState<SceneQuality["declineLevel"]>(() => {
    const forced = Number(new URLSearchParams(window.location.search).get("decline"));
    return (Number.isInteger(forced) ? Math.min(3, Math.max(0, forced)) : 0) as SceneQuality["declineLevel"];
  });
  const base = qualitySettings[quality];
  const sceneQuality = useMemo<SceneQuality>(
    () => ({ quality, settings: degradeSettings(base, declineLevel), declineLevel }),
    [quality, base, declineLevel],
  );
  const dpr = declineLevel >= 1 ? base.dpr[0] : base.dpr[1];

  return (
    <Canvas
      shadows="soft"
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 38, near: 0.5, far: 1200, position: [-24, 105, 14] }}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
      onCreated={({ gl }) => {
        gl.toneMapping = NeutralToneMapping;
        gl.localClippingEnabled = true;
        gl.outputColorSpace = SRGBColorSpace;
        gl.domElement.addEventListener(
          "webglcontextlost",
          (e) => {
            e.preventDefault();
            onContextLost();
          },
          { once: true },
        );
      }}
      aria-hidden
    >
      {/* Step down one level per sustained decline: DPR → AO and depth of field off → smaller shadows. */}
      <PerformanceMonitor
        onDecline={() =>
          setDeclineLevel((l) => {
            const next = Math.min(3, l + 1) as SceneQuality["declineLevel"];
            if (next !== l) console.info("[hero] decline", next);
            return next;
          })
        }
      />
      <SceneQualityContext.Provider value={sceneQuality}>
      <ExperienceScene progress={progress} quality={quality} layout={layout} onReady={onReady} />
      <Effects progress={progress} />
      </SceneQualityContext.Provider>
    </Canvas>
  );
});

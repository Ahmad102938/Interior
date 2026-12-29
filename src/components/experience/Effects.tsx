"use client";

import { useCallback, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Bloom, DepthOfField, EffectComposer, N8AO, SMAA, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode, type DepthOfFieldEffect } from "postprocessing";
import { STORY_PANELS, focusKeys } from "@/config/experience";
import { sceneProgress, type ProgressController } from "@/lib/animation/scroll";
import { useSceneQuality } from "./quality";

/** Dev: ?nowebgl2 simulates a context without WebGL2 (N8AO needs it). */
const params = () => new URLSearchParams(window.location.search);
const forceNoWebGL2 = () => params().has("nowebgl2");
/** Dev: ?ao=full|half forces ambient occlusion on (off by default — see qualitySettings). */
const forcedAO = () => {
  const v = params().get("ao");
  return v === "full" || v === "half" ? v : null;
};

/** Dev: ?dof=off compares without depth of field. */
const dofOff = () => params().get("dof") === "off";

/** Lens settings at story position s, eased between the focus keys. */
function focusAt(s: number) {
  let i = 0;
  while (i < focusKeys.length - 2 && s > focusKeys[i + 1].s) i++;
  const [a, b] = [focusKeys[i], focusKeys[i + 1]];
  const f = Math.min(1, Math.max(0, (s - a.s) / (b.s - a.s)));
  const t = f * f * (3 - 2 * f);
  const mix = (x: number, y: number) => x + (y - x) * t;
  return { distance: mix(a.distance, b.distance), range: mix(a.range, b.range), blur: mix(a.blur, b.blur) };
}

/**
 * Scroll-driven focus pull. The effect stays mounted (removing it would rebuild
 * the whole effect shader mid-scroll) but skips its seven blur passes whenever
 * the lens is at zero, so the drawing and Build stages pay almost nothing.
 */
function useFocusPull(progress: React.RefObject<ProgressController>, enabled: boolean) {
  const effect = useRef<DepthOfFieldEffect | null>(null);
  const active = useRef(false);
  const attach = useCallback((fx: DepthOfFieldEffect | null) => {
    effect.current = fx;
    if (!fx) return;
    const update = fx.update.bind(fx);
    fx.update = (...args) => {
      if (active.current) update(...args);
    };
  }, []);
  useFrame(() => {
    const fx = effect.current;
    if (!fx) return;
    const { distance, range, blur } = focusAt(sceneProgress(progress.current) * (STORY_PANELS - 1));
    active.current = enabled && blur > 0.02;
    fx.blendMode.opacity.value = active.current ? Math.min(1, blur) : 0;
    if (!active.current) return;
    fx.cocMaterial.focusDistance = distance;
    fx.cocMaterial.focusRange = range;
    fx.bokehScale = blur;
  });
  return attach;
}

/**
 * Post stack, in order: ambient occlusion (grounds every joint and contact),
 * depth of field (large screens, Interior and Handover),
 * bloom (interior and soffit glow), vignette, neutral tone mapping (true
 * material colour), then SMAA on the final LDR image (composer runs without MSAA).
 * Phones get SMAA + tone mapping only.
 */
export function Effects({ progress }: { progress: React.RefObject<ProgressController> }) {
  const { quality, settings } = useSceneQuality();
  const webgl2 = useThree((s) => s.gl.capabilities.isWebGL2) && !forceNoWebGL2();
  const aoMode = forcedAO() ?? settings.ao;
  const ao = webgl2 && aoMode !== "off";
  const rich = quality !== "low";
  const focus = useFocusPull(progress, settings.dof);

  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      {ao ? (
        <N8AO
          aoRadius={2.5}
          distanceFalloff={1}
          intensity={2.2}
          quality={aoMode === "full" ? "medium" : "low"}
          halfRes={aoMode === "half"}
          depthAwareUpsampling
        />
      ) : (
        <></>
      )}
      {quality === "high" && !dofOff() ? <DepthOfField ref={focus} bokehScale={0} resolutionScale={0.5} /> : <></>}
      {rich ? <Bloom mipmapBlur luminanceThreshold={0.85} luminanceSmoothing={0.25} intensity={0.75} radius={0.72} /> : <></>}
      {rich ? <Vignette offset={0.32} darkness={0.45} /> : <></>}
      <ToneMapping mode={ToneMappingMode.NEUTRAL} />
      <SMAA />
    </EffectComposer>
  );
}

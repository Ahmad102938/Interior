"use client";

import { useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, N8AO, SMAA, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { useSceneQuality } from "./quality";

/** Dev: ?nowebgl2 simulates a context without WebGL2 (N8AO needs it). */
const params = () => new URLSearchParams(window.location.search);
const forceNoWebGL2 = () => params().has("nowebgl2");
/** Dev: ?ao=full|half forces ambient occlusion on (off by default — see qualitySettings). */
const forcedAO = () => {
  const v = params().get("ao");
  return v === "full" || v === "half" ? v : null;
};

/**
 * Post stack, in order: ambient occlusion (grounds every joint and contact),
 * bloom (interior and soffit glow), vignette, neutral tone mapping (true
 * material colour), then SMAA on the final LDR image (composer runs without MSAA).
 * Phones get SMAA + tone mapping only.
 */
export function Effects() {
  const { quality, settings } = useSceneQuality();
  const webgl2 = useThree((s) => s.gl.capabilities.isWebGL2) && !forceNoWebGL2();
  const aoMode = forcedAO() ?? settings.ao;
  const ao = webgl2 && aoMode !== "off";
  const rich = quality !== "low";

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
      {rich ? <Bloom mipmapBlur luminanceThreshold={0.85} luminanceSmoothing={0.25} intensity={0.75} radius={0.72} /> : <></>}
      {rich ? <Vignette offset={0.32} darkness={0.45} /> : <></>}
      <ToneMapping mode={ToneMappingMode.NEUTRAL} />
      <SMAA />
    </EffectComposer>
  );
}

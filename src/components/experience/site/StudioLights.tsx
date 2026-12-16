"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { useSceneQuality } from "../quality";

/**
 * "Gallery studio" environment — the light a presentation model is shot in.
 * A broad soft key overhead-front, a warm fill, a cool skylight dome and a
 * floor bounce, rendered once into the environment map. Its strength per stage
 * comes from `atmospheres[].envIntensity` (scene.environmentIntensity).
 */
export function StudioLights() {
  const { settings } = useSceneQuality();
  return (
    <Environment resolution={settings.envResolution} frames={1}>
      {/* Soft key: large overhead panel, slightly in front of the model */}
      <Lightformer form="rect" intensity={3} color="#f4f1ea" position={[0, 24, 14]} rotation-x={-Math.PI / 2.4} scale={[46, 18, 1]} />
      {/* Warm fill from the low left */}
      <Lightformer form="rect" intensity={1.4} color="#e9d3b0" position={[-26, 6, 8]} rotation-y={Math.PI / 2.6} scale={[26, 6, 1]} />
      {/* Cool skylight band behind */}
      <Lightformer form="rect" intensity={1.1} color="#bfd0e6" position={[10, 10, -28]} rotation-y={Math.PI} scale={[60, 10, 1]} />
      {/* Narrow rim strip — crisp highlights along mullions and fins */}
      <Lightformer form="rect" intensity={2.2} color="#ffffff" position={[28, 8, 4]} rotation-y={-Math.PI / 2} scale={[2, 18, 1]} />
      {/* Floor bounce: warm, dim, from below */}
      <Lightformer form="rect" intensity={0.5} color="#d9c8ac" position={[0, -6, 0]} rotation-x={Math.PI / 2} scale={[60, 60, 1]} />
    </Environment>
  );
}

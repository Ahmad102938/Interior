"use client";

import { useState } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { STORY_PANELS } from "@/config/experience";
import { sceneProgress, type ProgressController } from "@/lib/animation/scroll";
import { useSceneQuality } from "../quality";

/** From Build onward (the drawing stages have nothing standing on the ground). */
const FIRST_STAGE = 3;

/**
 * Soft contact shadows where the building, tower and arrays meet the ground.
 * Rendered once (`frames={1}`): drei re-renders the shadow whenever the
 * component re-renders, so a stage change refreshes it without remounting
 * (remounting rebuilt render targets and shaders — a hitch on every stage).
 * Mounted from the start so warm-up compiles it; invisible before Build.
 */
export function GroundShadows({ progress }: { progress: React.RefObject<ProgressController> }) {
  const { settings } = useSceneQuality();
  const [stage, setStage] = useState(-1);

  useFrame(() => {
    const s = Math.round(sceneProgress(progress.current) * (STORY_PANELS - 1));
    if (s !== stage) setStage(s);
  });

  if (!settings.contactShadows) return null;
  const on = stage >= FIRST_STAGE;
  return (
    <ContactShadows
      frames={1}
      userData={{ stage }}
      position={[-4, 0.02, 4]}
      scale={150}
      resolution={settings.textureSize}
      far={16}
      blur={2.4}
      opacity={on ? 0.55 : 0}
      color="#1b2230"
    />
  );
}

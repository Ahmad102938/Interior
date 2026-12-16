"use client";

import { createContext, useContext } from "react";
import { qualitySettings, type Quality, type QualitySettings } from "@/config/experience";

export type SceneQuality = { quality: Quality; settings: QualitySettings; declineLevel: 0 | 1 | 2 | 3 };

export const SceneQualityContext = createContext<SceneQuality>({ quality: "medium", settings: qualitySettings.medium, declineLevel: 0 });

/** Effective quality for the scene: tier settings after any performance step-down. */
export const useSceneQuality = () => useContext(SceneQualityContext);

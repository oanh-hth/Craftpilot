/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "./types.ts";
import w1 from "./lessons/w1-layout-lagoon.ts";
import w2 from "./lessons/w2-engine-room.ts";
import w3 from "./lessons/w3-component-city.ts";
import w10 from "./lessons/w10-design-atelier.ts";
import w4 from "./lessons/w4-motion-studio.ts";
import w9 from "./lessons/w9-spring-lab.ts";
import w5 from "./lessons/w5-pixel-forest.ts";
import w11 from "./lessons/w11-3d-and-sound-studio.ts";
import w16 from "./lessons/w16-discovery-dunes.ts";
import w26 from "./lessons/w26-heuristic-highlands.ts";
import w27 from "./lessons/w27-microcopy-meadow.ts";
import w28 from "./lessons/w28-interaction-inlet.ts";
import w29 from "./lessons/w29-metrics-mesa.ts";
import w30 from "./lessons/w30-trust-tides.ts";
import w17 from "./lessons/w17-wireframe-woods.ts";
import w18 from "./lessons/w18-visual-valley.ts";
import w19 from "./lessons/w19-handoff-harbor.ts";
import w20 from "./lessons/w20-system-studio.ts";
import w21 from "./lessons/w21-rendering-ridge.ts";
import w22 from "./lessons/w22-state-station.ts";
import w23 from "./lessons/w23-structure-summit.ts";
import w24 from "./lessons/w24-quality-quarry.ts";
import w6 from "./lessons/w6-model-mountain.ts";
import w12 from "./lessons/w12-schema-springs.ts";
import w25 from "./lessons/w25-co-pilot-cove.ts";
import w7 from "./lessons/w7-agent-archipelago.ts";
import w13 from "./lessons/w13-retrieval-reef.ts";
import w14 from "./lessons/w14-multimodal-bay.ts";
import w15 from "./lessons/w15-guardrail-fortress.ts";
import w8 from "./lessons/w8-portfolio-peak.ts";

export type * from "./types.ts";
export { WORLDS } from "./worlds.ts";
export { PATHS } from "./paths.ts";
export { PROJECTS, APPLY_TASKS } from "./projects.ts";
export { LEVELS } from "./levels.ts";

/** Every lesson and capstone, world by world in map order. */
export const STOPS: Stop[] = [
  ...w1,
  ...w2,
  ...w3,
  ...w10,
  ...w4,
  ...w9,
  ...w5,
  ...w11,
  ...w16,
  ...w26,
  ...w27,
  ...w28,
  ...w29,
  ...w30,
  ...w17,
  ...w18,
  ...w19,
  ...w20,
  ...w21,
  ...w22,
  ...w23,
  ...w24,
  ...w6,
  ...w12,
  ...w25,
  ...w7,
  ...w13,
  ...w14,
  ...w15,
  ...w8,
];

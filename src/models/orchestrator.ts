import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The orchestrator of the hyper pod properties. */
export const Orchestrator = {
  Eks: "EKS",
  Slurm: "SLURM",
} as const;
export type Orchestrator = (typeof Orchestrator)[keyof typeof Orchestrator] | (string & {});

export const orchestratorSchema: EnumSchema<Orchestrator> = s.enumOf<Orchestrator>(Orchestrator);

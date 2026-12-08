import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CompatibleComputeEnvironment = {
  Spark: "SPARK",
  Athena: "ATHENA",
  Python: "PYTHON",
} as const;
export type CompatibleComputeEnvironment =
  | (typeof CompatibleComputeEnvironment)[keyof typeof CompatibleComputeEnvironment]
  | (string & {});

export const compatibleComputeEnvironmentSchema: EnumSchema<CompatibleComputeEnvironment> =
  s.enumOf<CompatibleComputeEnvironment>(CompatibleComputeEnvironment);

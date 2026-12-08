import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ValidateForComputeEnvironment = {
  Spark: "SPARK",
  Athena: "ATHENA",
  Python: "PYTHON",
} as const;
export type ValidateForComputeEnvironment =
  | (typeof ValidateForComputeEnvironment)[keyof typeof ValidateForComputeEnvironment]
  | (string & {});

export const validateForComputeEnvironmentSchema: EnumSchema<ValidateForComputeEnvironment> =
  s.enumOf<ValidateForComputeEnvironment>(ValidateForComputeEnvironment);

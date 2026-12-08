import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComputeConfig = {
  /** The instance type for the notebook run compute. */
  instanceType?: string;
  /** The environment version for the notebook run compute. */
  environmentVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computeConfigSchema: Schema<ComputeConfig> = s.object<ComputeConfig>(
  {
    instanceType: s.optional(s.string()),
    environmentVersion: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

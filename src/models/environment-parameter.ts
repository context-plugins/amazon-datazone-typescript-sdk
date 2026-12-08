import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnvironmentParameter = {
  /** The name of an environment profile parameter. */
  name?: string;
  /** The value of an environment profile parameter. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentParameterSchema: Schema<EnvironmentParameter> = s.object<EnvironmentParameter>(
  {
    name: s.optional(s.string()),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

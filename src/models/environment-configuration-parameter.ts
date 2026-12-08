import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnvironmentConfigurationParameter = {
  /** The name of the environment configuration parameter. */
  name?: string;
  /** The value of the environment configuration parameter. */
  value?: string;
  /** Specifies whether the environment parameter is editable. */
  isEditable?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentConfigurationParameterSchema: Schema<EnvironmentConfigurationParameter> =
  s.object<EnvironmentConfigurationParameter>(
    {
      name: s.optional(s.string()),
      value: s.optional(s.string()),
      isEditable: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );

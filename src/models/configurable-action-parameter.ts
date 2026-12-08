import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConfigurableActionParameter = {
  /** The key of the configurable action parameter. */
  key?: string;
  /** The value of the configurable action parameter. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurableActionParameterSchema: Schema<ConfigurableActionParameter> =
  s.object<ConfigurableActionParameter>(
    {
      key: s.optional(s.string()),
      value: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

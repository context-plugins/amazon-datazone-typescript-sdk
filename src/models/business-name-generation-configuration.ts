import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BusinessNameGenerationConfiguration = {
  /** Specifies whether the business name generation is enabled. */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const businessNameGenerationConfigurationSchema: Schema<BusinessNameGenerationConfiguration> =
  s.object<BusinessNameGenerationConfiguration>(
    {
      enabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );

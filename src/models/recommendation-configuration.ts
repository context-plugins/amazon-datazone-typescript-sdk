import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecommendationConfiguration = {
  /**
   * Specifies whether automatic business name generation is to be enabled or not as part of the
   * recommendation configuration.
   */
  enableBusinessNameGeneration?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationConfigurationSchema: Schema<RecommendationConfiguration> =
  s.object<RecommendationConfiguration>(
    {
      enableBusinessNameGeneration: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  businessNameGenerationConfigurationSchema,
  type BusinessNameGenerationConfiguration,
} from "./business-name-generation-configuration.js";

export type PredictionConfiguration = {
  businessNameGeneration?: BusinessNameGenerationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const predictionConfigurationSchema: Schema<PredictionConfiguration> =
  s.object<PredictionConfiguration>(
    {
      businessNameGeneration: s.optional(s.lazy(() => businessNameGenerationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );

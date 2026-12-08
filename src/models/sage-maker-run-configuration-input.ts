import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SageMakerRunConfigurationInput = {
  /** The tracking assets of the Amazon SageMaker run. */
  trackingAssets: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sageMakerRunConfigurationInputSchema: Schema<SageMakerRunConfigurationInput> =
  s.object<SageMakerRunConfigurationInput>(
    {
      trackingAssets: s.record(s.string(), s.unknown()),
    },
    { additionalProperties: s.json() },
  );

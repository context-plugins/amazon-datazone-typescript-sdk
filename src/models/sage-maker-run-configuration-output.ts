import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SageMakerRunConfigurationOutput = {
  /** The Amazon SageMaker account ID. */
  accountId?: string;
  /** The Amazon SageMaker Region. */
  region?: string;
  /** The tracking assets of the Amazon SageMaker. */
  trackingAssets: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sageMakerRunConfigurationOutputSchema: Schema<SageMakerRunConfigurationOutput> =
  s.object<SageMakerRunConfigurationOutput>(
    {
      accountId: s.optional(s.string()),
      region: s.optional(s.string()),
      trackingAssets: s.record(s.string(), s.unknown()),
    },
    { additionalProperties: s.json() },
  );

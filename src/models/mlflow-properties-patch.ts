import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MlflowPropertiesPatch = {
  /** The tracking server ARN as part of the MLflow properties of a connection. */
  trackingServerArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mlflowPropertiesPatchSchema: Schema<MlflowPropertiesPatch> = s.object<MlflowPropertiesPatch>(
  {
    trackingServerArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

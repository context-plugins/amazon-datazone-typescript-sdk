import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnvironmentError = {
  /** The error code for the failure reason for the environment deployment. */
  code?: string;
  /** The error message for the failure reason for the environment deployment. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentErrorSchema: Schema<EnvironmentError> = s.object<EnvironmentError>(
  {
    code: s.optional(s.string()),
    message: s.string(),
  },
  { additionalProperties: s.json() },
);

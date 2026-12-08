import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobRunError = {
  /** The job run error message. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobRunErrorSchema: Schema<JobRunError> = s.object<JobRunError>(
  {
    message: s.string(),
  },
  { additionalProperties: s.json() },
);

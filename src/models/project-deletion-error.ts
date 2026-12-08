import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProjectDeletionError = {
  /** The code of the project deletion error. */
  code?: string;
  /** The message of the project deletion error. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectDeletionErrorSchema: Schema<ProjectDeletionError> = s.object<ProjectDeletionError>(
  {
    code: s.optional(s.string()),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

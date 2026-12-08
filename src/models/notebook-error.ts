import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NotebookError = {
  /** The error message. The maximum length is 256 characters. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notebookErrorSchema: Schema<NotebookError> = s.object<NotebookError>(
  {
    message: s.string(),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NotebookRunError = {
  /** The error message. The maximum length is 1024 characters. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notebookRunErrorSchema: Schema<NotebookRunError> = s.object<NotebookRunError>(
  {
    message: s.string(),
  },
  { additionalProperties: s.json() },
);

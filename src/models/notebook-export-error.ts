import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NotebookExportError = {
  /** The error message. The maximum length is 256 characters. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notebookExportErrorSchema: Schema<NotebookExportError> = s.object<NotebookExportError>(
  {
    message: s.string(),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FormOutput = {
  /** The name of the metadata form. */
  formName: string;
  /** The name of the metadata form type. */
  typeName?: string;
  /** The revision of the metadata form type. */
  typeRevision?: string;
  /** The content of the metadata form. */
  content?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const formOutputSchema: Schema<FormOutput> = s.object<FormOutput>(
  {
    formName: s.string(),
    typeName: s.optional(s.string()),
    typeRevision: s.optional(s.string()),
    content: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

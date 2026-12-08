import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FormInput = {
  /** The name of the metadata form. */
  formName: string;
  /** The ID of the metadata form type. */
  typeIdentifier?: string;
  /** The revision of the metadata form type. */
  typeRevision?: string;
  /** The content of the metadata form. */
  content?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const formInputSchema: Schema<FormInput> = s.object<FormInput>(
  {
    formName: s.string(),
    typeIdentifier: s.optional(s.string()),
    typeRevision: s.optional(s.string()),
    content: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

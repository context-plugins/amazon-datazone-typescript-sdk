import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FormEntryInput = {
  /** The type ID of the form entry. */
  typeIdentifier: string;
  /** The type revision of the form entry. */
  typeRevision: string;
  /** Specifies whether a form entry is required. */
  required?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const formEntryInputSchema: Schema<FormEntryInput> = s.object<FormEntryInput>(
  {
    typeIdentifier: s.string(),
    typeRevision: s.string(),
    required: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FormEntryOutput = {
  /** The name of the type of the form entry. */
  typeName: string;
  /** The type revision of the form entry. */
  typeRevision: string;
  /** Specifies whether a form entry is required. */
  required?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const formEntryOutputSchema: Schema<FormEntryOutput> = s.object<FormEntryOutput>(
  {
    typeName: s.string(),
    typeRevision: s.string(),
    required: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);

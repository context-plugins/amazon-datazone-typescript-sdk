import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetailedGlossaryTerm = {
  /** The name of a glossary term attached to the inventory asset. */
  name?: string;
  /** The shoft description of a glossary term attached to the inventory asset. */
  shortDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detailedGlossaryTermSchema: Schema<DetailedGlossaryTerm> = s.object<DetailedGlossaryTerm>(
  {
    name: s.optional(s.string()),
    shortDescription: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TermRelations = {
  /** The isA property of the term relations. */
  isA?: string[];
  /** The classifies of the term relations. */
  classifies?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const termRelationsSchema: Schema<TermRelations> = s.object<TermRelations>(
  {
    isA: s.optional(s.array(s.string())),
    classifies: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);

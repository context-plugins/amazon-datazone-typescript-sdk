import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityPatternSchema, type EntityPattern } from "./entity-pattern.js";
import { relationPatternSchema, type RelationPattern } from "./relation-pattern.js";

/** Exactly one member is set. */
export type MatchClause = {
  relationPattern?: RelationPattern;
  entityPattern?: EntityPattern;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchClauseSchema: Schema<MatchClause> = s.object<MatchClause>(
  {
    relationPattern: s.optional(s.lazy(() => relationPatternSchema)),
    entityPattern: s.optional(s.lazy(() => entityPatternSchema)),
  },
  { additionalProperties: s.json() },
);

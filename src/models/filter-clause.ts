import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

/** Exactly one member is set. */
export type FilterClause = {
  filter?: Filter;
  /** The 'and' search filter clause in Amazon DataZone. */
  and?: FilterClause[];
  /** The 'or' search filter clause in Amazon DataZone. */
  or?: FilterClause[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterClauseSchema: Schema<FilterClause> = s.object<FilterClause>(
  {
    filter: s.optional(s.lazy(() => filterSchema)),
    and: s.optional(s.array(s.lazy(() => filterClauseSchema))),
    or: s.optional(s.array(s.lazy(() => filterClauseSchema))),
  },
  { additionalProperties: s.json() },
);

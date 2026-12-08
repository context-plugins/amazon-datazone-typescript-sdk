import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { additionalAttributesSchema, type AdditionalAttributes } from "./additional-attributes.js";
import { matchClauseSchema, type MatchClause } from "./match-clause.js";

export type V2DomainsGraphQueryRequest = {
  /** List of query match clauses. */
  match: MatchClause[];
  additionalAttributes?: AdditionalAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsGraphQueryRequestSchema: Schema<V2DomainsGraphQueryRequest> =
  s.object<V2DomainsGraphQueryRequest>(
    {
      match: s.array(s.lazy(() => matchClauseSchema)),
      additionalAttributes: s.optional(s.lazy(() => additionalAttributesSchema)),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterClauseSchema, type FilterClause } from "./filter-clause.js";

export type EntityPattern = {
  /** The type of entity to be matched during the graph query. @default "LINEAGE_NODE" */
  entityType?: "LINEAGE_NODE";
  /** The identifier of the root entity to start traversal from during the graph query. */
  identifier: string;
  /** Exactly one member is set. */
  filters?: FilterClause;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entityPatternSchema: Schema<EntityPattern> = s.object<EntityPattern>(
  {
    entityType: s.defaulted(s.literal("LINEAGE_NODE"), "LINEAGE_NODE"),
    identifier: s.string(),
    filters: s.optional(s.lazy(() => filterClauseSchema)),
  },
  { additionalProperties: s.json() },
);

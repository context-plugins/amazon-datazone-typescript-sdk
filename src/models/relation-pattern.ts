import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relationDirectionSchema, type RelationDirection } from "./relation-direction.js";

export type RelationPattern = {
  /** The type of relation to query. @default "LINEAGE" */
  relationType?: "LINEAGE";
  /** The direction to query. */
  relationDirection: RelationDirection;
  /** The number of hops to query. */
  maxPathLength?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationPatternSchema: Schema<RelationPattern> = s.object<RelationPattern>(
  {
    relationType: s.defaulted(s.literal("LINEAGE"), "LINEAGE"),
    relationDirection: relationDirectionSchema,
    maxPathLength: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);

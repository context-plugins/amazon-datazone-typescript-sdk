import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The direction to query. */
export const RelationDirection = {
  In: "IN",
  Out: "OUT",
} as const;
export type RelationDirection = (typeof RelationDirection)[keyof typeof RelationDirection] | (string & {});

export const relationDirectionSchema: EnumSchema<RelationDirection> =
  s.enumOf<RelationDirection>(RelationDirection);

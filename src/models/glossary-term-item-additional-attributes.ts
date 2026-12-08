import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchRationaleItemSchema, type MatchRationaleItem } from "./match-rationale-item.js";

export type GlossaryTermItemAdditionalAttributes = {
  /** List of rationales indicating why this item was matched by search. */
  matchRationale?: MatchRationaleItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const glossaryTermItemAdditionalAttributesSchema: Schema<GlossaryTermItemAdditionalAttributes> =
  s.object<GlossaryTermItemAdditionalAttributes>(
    {
      matchRationale: s.optional(s.array(s.lazy(() => matchRationaleItemSchema))),
    },
    { additionalProperties: s.json() },
  );

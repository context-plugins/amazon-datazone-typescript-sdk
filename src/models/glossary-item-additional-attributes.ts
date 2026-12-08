import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchRationaleItemSchema, type MatchRationaleItem } from "./match-rationale-item.js";

export type GlossaryItemAdditionalAttributes = {
  /** List of rationales indicating why this item was matched by search. */
  matchRationale?: MatchRationaleItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const glossaryItemAdditionalAttributesSchema: Schema<GlossaryItemAdditionalAttributes> =
  s.object<GlossaryItemAdditionalAttributes>(
    {
      matchRationale: s.optional(s.array(s.lazy(() => matchRationaleItemSchema))),
    },
    { additionalProperties: s.json() },
  );

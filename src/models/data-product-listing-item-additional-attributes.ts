import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchRationaleItemSchema, type MatchRationaleItem } from "./match-rationale-item.js";

export type DataProductListingItemAdditionalAttributes = {
  /** The metadata forms of the asset of the data product. */
  forms?: string;
  /** List of rationales indicating why this item was matched by search. */
  matchRationale?: MatchRationaleItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataProductListingItemAdditionalAttributesSchema: Schema<DataProductListingItemAdditionalAttributes> =
  s.object<DataProductListingItemAdditionalAttributes>(
    {
      forms: s.optional(s.string()),
      matchRationale: s.optional(s.array(s.lazy(() => matchRationaleItemSchema))),
    },
    { additionalProperties: s.json() },
  );

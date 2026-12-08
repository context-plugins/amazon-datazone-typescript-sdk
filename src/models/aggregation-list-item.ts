import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AggregationListItem = {
  /** An attribute on which to compute aggregations. */
  attribute: string;
  /**
   * The display value of the aggregation list item. Supported values include value and
   * glossaryTerm.name.
   */
  displayValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregationListItemSchema: Schema<AggregationListItem> = s.object<AggregationListItem>(
  {
    attribute: s.string(),
    displayValue: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

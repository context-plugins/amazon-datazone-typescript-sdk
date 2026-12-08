import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AggregationOutputItem = {
  /** The attribute value of the aggregation output item. */
  value?: string;
  /** The count of the aggregation output item. */
  count?: number;
  /**
   * The display value of the aggregation. If the attribute being aggregated corresponds to the id
   * of a public resource, the service automatically resolves the id to the provided display value.
   */
  displayValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregationOutputItemSchema: Schema<AggregationOutputItem> = s.object<AggregationOutputItem>(
  {
    value: s.optional(s.string()),
    count: s.optional(s.int()),
    displayValue: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

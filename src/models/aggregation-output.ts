import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregationOutputItemSchema, type AggregationOutputItem } from "./aggregation-output-item.js";

export type AggregationOutput = {
  /** The attribute for this aggregation. */
  attribute?: string;
  /** The display value of the aggregation output item. */
  displayValue?: string;
  /** A list of aggregation output items. */
  items?: AggregationOutputItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregationOutputSchema: Schema<AggregationOutput> = s.object<AggregationOutput>(
  {
    attribute: s.optional(s.string()),
    displayValue: s.optional(s.string()),
    items: s.optional(s.array(s.lazy(() => aggregationOutputItemSchema))),
  },
  { additionalProperties: s.json() },
);

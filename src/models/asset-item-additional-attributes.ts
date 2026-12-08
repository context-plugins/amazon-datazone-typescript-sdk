import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formOutputSchema, type FormOutput } from "./form-output.js";
import { matchRationaleItemSchema, type MatchRationaleItem } from "./match-rationale-item.js";
import {
  timeSeriesDataPointSummaryFormOutputSchema,
  type TimeSeriesDataPointSummaryFormOutput,
} from "./time-series-data-point-summary-form-output.js";

export type AssetItemAdditionalAttributes = {
  /** The forms included in the additional attributes of an inventory asset. */
  formsOutput?: FormOutput[];
  /** The read-only forms included in the additional attributes of an inventory asset. */
  readOnlyFormsOutput?: FormOutput[];
  /** The latest time series data points forms included in the additional attributes of an asset. */
  latestTimeSeriesDataPointFormsOutput?: TimeSeriesDataPointSummaryFormOutput[];
  /** List of rationales indicating why this item was matched by search. */
  matchRationale?: MatchRationaleItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetItemAdditionalAttributesSchema: Schema<AssetItemAdditionalAttributes> =
  s.object<AssetItemAdditionalAttributes>(
    {
      formsOutput: s.optional(s.array(s.lazy(() => formOutputSchema))),
      readOnlyFormsOutput: s.optional(s.array(s.lazy(() => formOutputSchema))),
      latestTimeSeriesDataPointFormsOutput: s.optional(
        s.array(s.lazy(() => timeSeriesDataPointSummaryFormOutputSchema)),
      ),
      matchRationale: s.optional(s.array(s.lazy(() => matchRationaleItemSchema))),
    },
    { additionalProperties: s.json() },
  );

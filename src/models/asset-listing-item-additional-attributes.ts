import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchRationaleItemSchema, type MatchRationaleItem } from "./match-rationale-item.js";
import {
  timeSeriesDataPointSummaryFormOutputSchema,
  type TimeSeriesDataPointSummaryFormOutput,
} from "./time-series-data-point-summary-form-output.js";

export type AssetListingItemAdditionalAttributes = {
  /** The metadata forms that form additional attributes of the metadata asset. */
  forms?: string;
  /** List of rationales indicating why this item was matched by search. */
  matchRationale?: MatchRationaleItem[];
  /** The latest time series data points forms included in the additional attributes of an asset. */
  latestTimeSeriesDataPointForms?: TimeSeriesDataPointSummaryFormOutput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetListingItemAdditionalAttributesSchema: Schema<AssetListingItemAdditionalAttributes> =
  s.object<AssetListingItemAdditionalAttributes>(
    {
      forms: s.optional(s.string()),
      matchRationale: s.optional(s.array(s.lazy(() => matchRationaleItemSchema))),
      latestTimeSeriesDataPointForms: s.optional(
        s.array(s.lazy(() => timeSeriesDataPointSummaryFormOutputSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );

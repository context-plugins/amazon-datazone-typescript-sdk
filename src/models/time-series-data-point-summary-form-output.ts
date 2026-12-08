import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimeSeriesDataPointSummaryFormOutput = {
  /** The name of the time series data points summary form. */
  formName: string;
  /** The type ID of the time series data points summary form. */
  typeIdentifier: string;
  /** The type revision of the time series data points summary form. */
  typeRevision?: string;
  /** The timestamp of the time series data points summary form. */
  timestamp: string;
  /** The content of the summary of the time series data points form. */
  contentSummary?: string;
  /** The ID of the time series data points summary form. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeSeriesDataPointSummaryFormOutputSchema: Schema<TimeSeriesDataPointSummaryFormOutput> =
  s.object<TimeSeriesDataPointSummaryFormOutput>(
    {
      formName: s.string(),
      typeIdentifier: s.string(),
      typeRevision: s.optional(s.string()),
      timestamp: s.string(),
      contentSummary: s.optional(s.string()),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimeSeriesDataPointFormOutput = {
  /** The name of the time series data points form. */
  formName: string;
  /** The ID of the type of the time series data points form. */
  typeIdentifier: string;
  /** The revision type of the time series data points form. */
  typeRevision?: string;
  /** The timestamp of the time series data points form. */
  timestamp: string;
  /** The content of the time series data points form. */
  content?: string;
  /** The ID of the time series data points form. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeSeriesDataPointFormOutputSchema: Schema<TimeSeriesDataPointFormOutput> =
  s.object<TimeSeriesDataPointFormOutput>(
    {
      formName: s.string(),
      typeIdentifier: s.string(),
      typeRevision: s.optional(s.string()),
      timestamp: s.string(),
      content: s.optional(s.string()),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  timeSeriesDataPointSummaryFormOutputSchema,
  type TimeSeriesDataPointSummaryFormOutput,
} from "./time-series-data-point-summary-form-output.js";

export type ListTimeSeriesDataPointsOutput = {
  /** The results of the ListTimeSeriesDataPoints action. */
  items?: TimeSeriesDataPointSummaryFormOutput[];
  /**
   * When the number of data points is greater than the default value for the MaxResults parameter,
   * or if you explicitly specify a value for MaxResults that is less than the number of data
   * points, the response includes a pagination token named NextToken. You can specify this
   * NextToken value in a subsequent call to ListTimeSeriesDataPoints to list the next set of data
   * points.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTimeSeriesDataPointsOutputSchema: Schema<ListTimeSeriesDataPointsOutput> =
  s.object<ListTimeSeriesDataPointsOutput>(
    {
      items: s.optional(s.array(s.lazy(() => timeSeriesDataPointSummaryFormOutputSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

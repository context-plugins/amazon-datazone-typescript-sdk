import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  entityTypePostTimeSeriesDataPointsOutputSchema,
  type EntityTypePostTimeSeriesDataPointsOutput,
} from "./entity-type-post-time-series-data-points-output.js";
import {
  timeSeriesDataPointFormOutputSchema,
  type TimeSeriesDataPointFormOutput,
} from "./time-series-data-point-form-output.js";

export type PostTimeSeriesDataPointsOutput = {
  /** The ID of the Amazon DataZone domain in which you want to post time series data points. */
  domainId?: string;
  /** The ID of the asset for which you want to post time series data points. */
  entityId?: string;
  /** The type of the asset for which you want to post data points. */
  entityType?: EntityTypePostTimeSeriesDataPointsOutput;
  /** The forms that contain the data points that you have posted. */
  forms?: TimeSeriesDataPointFormOutput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postTimeSeriesDataPointsOutputSchema: Schema<PostTimeSeriesDataPointsOutput> =
  s.object<PostTimeSeriesDataPointsOutput>(
    {
      domainId: s.optional(s.string()),
      entityId: s.optional(s.string()),
      entityType: s.optional(s.lazy(() => entityTypePostTimeSeriesDataPointsOutputSchema)),
      forms: s.optional(s.array(s.lazy(() => timeSeriesDataPointFormOutputSchema))),
    },
    { additionalProperties: s.json() },
  );

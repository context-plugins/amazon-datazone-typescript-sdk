import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  entityTypeAmazonDataZoneTimeSeriesDataPointsApiSchema,
  type EntityTypeAmazonDataZoneTimeSeriesDataPointsApi,
} from "./entity-type-amazon-data-zone-time-series-data-points-api.js";
import {
  timeSeriesDataPointFormOutputSchema,
  type TimeSeriesDataPointFormOutput,
} from "./time-series-data-point-form-output.js";

export type GetTimeSeriesDataPointOutput = {
  /** The ID of the Amazon DataZone domain that houses the asset data point that you want to get. */
  domainId?: string;
  /** The ID of the asset for which you want to get the data point. */
  entityId?: string;
  /** The type of the asset for which you want to get the data point. */
  entityType?: EntityTypeAmazonDataZoneTimeSeriesDataPointsApi;
  /** The name of the time series form that houses the data point that you want to get. */
  formName?: string;
  form?: TimeSeriesDataPointFormOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTimeSeriesDataPointOutputSchema: Schema<GetTimeSeriesDataPointOutput> =
  s.object<GetTimeSeriesDataPointOutput>(
    {
      domainId: s.optional(s.string()),
      entityId: s.optional(s.string()),
      entityType: s.optional(s.lazy(() => entityTypeAmazonDataZoneTimeSeriesDataPointsApiSchema)),
      formName: s.optional(s.string()),
      form: s.optional(s.lazy(() => timeSeriesDataPointFormOutputSchema)),
    },
    { additionalProperties: s.json() },
  );

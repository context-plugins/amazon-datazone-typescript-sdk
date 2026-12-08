import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  timeSeriesDataPointFormInputSchema,
  type TimeSeriesDataPointFormInput,
} from "./time-series-data-point-form-input.js";

export type V2DomainsEntitiesEntityIdentifierTimeSeriesDataPointsRequest = {
  /** The forms that contain the data points that you want to post. */
  forms: TimeSeriesDataPointFormInput[];
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsEntitiesEntityIdentifierTimeSeriesDataPointsRequestSchema: Schema<V2DomainsEntitiesEntityIdentifierTimeSeriesDataPointsRequest> =
  s.object<V2DomainsEntitiesEntityIdentifierTimeSeriesDataPointsRequest>(
    {
      forms: s.array(s.lazy(() => timeSeriesDataPointFormInputSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  timezoneAmazonDataZoneDataSourcesApiSchema,
  type TimezoneAmazonDataZoneDataSourcesApi,
} from "./timezone-amazon-data-zone-data-sources-api.js";

export type ScheduleConfiguration = {
  /** The timezone of the data source run. */
  timezone?: TimezoneAmazonDataZoneDataSourcesApi;
  /** The schedule of the data source runs. */
  schedule?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleConfigurationSchema: Schema<ScheduleConfiguration> = s.object<ScheduleConfiguration>(
  {
    timezone: s.optional(s.lazy(() => timezoneAmazonDataZoneDataSourcesApiSchema)),
    schedule: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

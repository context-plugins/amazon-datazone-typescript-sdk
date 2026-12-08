import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the asset for which you want to get the data point. */
export const EntityTypeAmazonDataZoneTimeSeriesDataPointsApi = {
  Asset: "ASSET",
  Listing: "LISTING",
} as const;
export type EntityTypeAmazonDataZoneTimeSeriesDataPointsApi =
  | (typeof EntityTypeAmazonDataZoneTimeSeriesDataPointsApi)[keyof typeof EntityTypeAmazonDataZoneTimeSeriesDataPointsApi]
  | (string & {});

export const entityTypeAmazonDataZoneTimeSeriesDataPointsApiSchema: EnumSchema<EntityTypeAmazonDataZoneTimeSeriesDataPointsApi> =
  s.enumOf<EntityTypeAmazonDataZoneTimeSeriesDataPointsApi>(EntityTypeAmazonDataZoneTimeSeriesDataPointsApi);

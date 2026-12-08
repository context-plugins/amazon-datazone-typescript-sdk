import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the asset for which you want to post data points. */
export const EntityTypePostTimeSeriesDataPointsOutput = {
  Asset: "ASSET",
  Listing: "LISTING",
} as const;
export type EntityTypePostTimeSeriesDataPointsOutput =
  | (typeof EntityTypePostTimeSeriesDataPointsOutput)[keyof typeof EntityTypePostTimeSeriesDataPointsOutput]
  | (string & {});

export const entityTypePostTimeSeriesDataPointsOutputSchema: EnumSchema<EntityTypePostTimeSeriesDataPointsOutput> =
  s.enumOf<EntityTypePostTimeSeriesDataPointsOutput>(EntityTypePostTimeSeriesDataPointsOutput);

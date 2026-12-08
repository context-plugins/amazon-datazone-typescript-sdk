import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The run mode of a job run. */
export const RunModeAmazonDataZoneRunsApi = {
  Scheduled: "SCHEDULED",
  OnDemand: "ON_DEMAND",
} as const;
export type RunModeAmazonDataZoneRunsApi =
  | (typeof RunModeAmazonDataZoneRunsApi)[keyof typeof RunModeAmazonDataZoneRunsApi]
  | (string & {});

export const runModeAmazonDataZoneRunsApiSchema: EnumSchema<RunModeAmazonDataZoneRunsApi> =
  s.enumOf<RunModeAmazonDataZoneRunsApi>(RunModeAmazonDataZoneRunsApi);

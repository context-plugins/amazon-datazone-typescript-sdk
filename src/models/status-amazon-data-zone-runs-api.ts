import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the data source run. */
export const StatusAmazonDataZoneRunsApi = {
  Requested: "REQUESTED",
  Running: "RUNNING",
  Failed: "FAILED",
  PartiallySucceeded: "PARTIALLY_SUCCEEDED",
  Success: "SUCCESS",
} as const;
export type StatusAmazonDataZoneRunsApi =
  | (typeof StatusAmazonDataZoneRunsApi)[keyof typeof StatusAmazonDataZoneRunsApi]
  | (string & {});

export const statusAmazonDataZoneRunsApiSchema: EnumSchema<StatusAmazonDataZoneRunsApi> =
  s.enumOf<StatusAmazonDataZoneRunsApi>(StatusAmazonDataZoneRunsApi);

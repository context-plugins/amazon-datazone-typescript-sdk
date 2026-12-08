import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the metadata generation run. */
export const StatusAmazonDataZoneMetadataGenerationRunsApi = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Canceled: "CANCELED",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  PartiallySucceeded: "PARTIALLY_SUCCEEDED",
} as const;
export type StatusAmazonDataZoneMetadataGenerationRunsApi =
  | (typeof StatusAmazonDataZoneMetadataGenerationRunsApi)[keyof typeof StatusAmazonDataZoneMetadataGenerationRunsApi]
  | (string & {});

export const statusAmazonDataZoneMetadataGenerationRunsApiSchema: EnumSchema<StatusAmazonDataZoneMetadataGenerationRunsApi> =
  s.enumOf<StatusAmazonDataZoneMetadataGenerationRunsApi>(StatusAmazonDataZoneMetadataGenerationRunsApi);

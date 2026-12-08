import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the data source. */
export const StatusAmazonDataZoneDataSourcesApi = {
  Creating: "CREATING",
  FailedCreation: "FAILED_CREATION",
  Ready: "READY",
  Updating: "UPDATING",
  FailedUpdate: "FAILED_UPDATE",
  Running: "RUNNING",
  Deleting: "DELETING",
  FailedDeletion: "FAILED_DELETION",
} as const;
export type StatusAmazonDataZoneDataSourcesApi =
  | (typeof StatusAmazonDataZoneDataSourcesApi)[keyof typeof StatusAmazonDataZoneDataSourcesApi]
  | (string & {});

export const statusAmazonDataZoneDataSourcesApiSchema: EnumSchema<StatusAmazonDataZoneDataSourcesApi> =
  s.enumOf<StatusAmazonDataZoneDataSourcesApi>(StatusAmazonDataZoneDataSourcesApi);

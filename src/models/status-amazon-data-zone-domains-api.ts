import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the Amazon DataZone domain. */
export const StatusAmazonDataZoneDomainsApi = {
  Creating: "CREATING",
  Available: "AVAILABLE",
  CreationFailed: "CREATION_FAILED",
  Deleting: "DELETING",
  Deleted: "DELETED",
  DeletionFailed: "DELETION_FAILED",
} as const;
export type StatusAmazonDataZoneDomainsApi =
  | (typeof StatusAmazonDataZoneDomainsApi)[keyof typeof StatusAmazonDataZoneDomainsApi]
  | (string & {});

export const statusAmazonDataZoneDomainsApiSchema: EnumSchema<StatusAmazonDataZoneDomainsApi> =
  s.enumOf<StatusAmazonDataZoneDomainsApi>(StatusAmazonDataZoneDomainsApi);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of this Amazon DataZone environment. */
export const StatusAmazonDataZoneEnvironmentsApi = {
  Active: "ACTIVE",
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
  ValidationFailed: "VALIDATION_FAILED",
  Suspended: "SUSPENDED",
  Disabled: "DISABLED",
  Expired: "EXPIRED",
  Deleted: "DELETED",
  Inaccessible: "INACCESSIBLE",
} as const;
export type StatusAmazonDataZoneEnvironmentsApi =
  | (typeof StatusAmazonDataZoneEnvironmentsApi)[keyof typeof StatusAmazonDataZoneEnvironmentsApi]
  | (string & {});

export const statusAmazonDataZoneEnvironmentsApiSchema: EnumSchema<StatusAmazonDataZoneEnvironmentsApi> =
  s.enumOf<StatusAmazonDataZoneEnvironmentsApi>(StatusAmazonDataZoneEnvironmentsApi);

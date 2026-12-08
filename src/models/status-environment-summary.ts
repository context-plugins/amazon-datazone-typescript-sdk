import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the environment. */
export const StatusEnvironmentSummary = {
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
export type StatusEnvironmentSummary =
  | (typeof StatusEnvironmentSummary)[keyof typeof StatusEnvironmentSummary]
  | (string & {});

export const statusEnvironmentSummarySchema: EnumSchema<StatusEnvironmentSummary> =
  s.enumOf<StatusEnvironmentSummary>(StatusEnvironmentSummary);

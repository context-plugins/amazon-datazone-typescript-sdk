import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListEnvironments = {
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
export type StatusListEnvironments =
  | (typeof StatusListEnvironments)[keyof typeof StatusListEnvironments]
  | (string & {});

export const statusListEnvironmentsSchema: EnumSchema<StatusListEnvironments> =
  s.enumOf<StatusListEnvironments>(StatusListEnvironments);

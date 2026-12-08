import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status to be updated as part of the UpdateEnvironment action. */
export const StatusUpdateEnvironmentOutput = {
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
export type StatusUpdateEnvironmentOutput =
  | (typeof StatusUpdateEnvironmentOutput)[keyof typeof StatusUpdateEnvironmentOutput]
  | (string & {});

export const statusUpdateEnvironmentOutputSchema: EnumSchema<StatusUpdateEnvironmentOutput> =
  s.enumOf<StatusUpdateEnvironmentOutput>(StatusUpdateEnvironmentOutput);

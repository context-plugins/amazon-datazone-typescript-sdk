import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the VPC connection. */
export const StatusVpcPropertiesOutput = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
  Ready: "READY",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Deleted: "DELETED",
} as const;
export type StatusVpcPropertiesOutput =
  | (typeof StatusVpcPropertiesOutput)[keyof typeof StatusVpcPropertiesOutput]
  | (string & {});

export const statusVpcPropertiesOutputSchema: EnumSchema<StatusVpcPropertiesOutput> =
  s.enumOf<StatusVpcPropertiesOutput>(StatusVpcPropertiesOutput);

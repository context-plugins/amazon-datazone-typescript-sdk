import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status in the Amazon Redshift properties. */
export const StatusRedshiftPropertiesOutput = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
  Ready: "READY",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Deleted: "DELETED",
} as const;
export type StatusRedshiftPropertiesOutput =
  | (typeof StatusRedshiftPropertiesOutput)[keyof typeof StatusRedshiftPropertiesOutput]
  | (string & {});

export const statusRedshiftPropertiesOutputSchema: EnumSchema<StatusRedshiftPropertiesOutput> =
  s.enumOf<StatusRedshiftPropertiesOutput>(StatusRedshiftPropertiesOutput);

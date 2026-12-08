import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the Amazon S3 connection. */
export const StatusS3PropertiesOutput = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
  Ready: "READY",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Deleted: "DELETED",
} as const;
export type StatusS3PropertiesOutput =
  | (typeof StatusS3PropertiesOutput)[keyof typeof StatusS3PropertiesOutput]
  | (string & {});

export const statusS3PropertiesOutputSchema: EnumSchema<StatusS3PropertiesOutput> =
  s.enumOf<StatusS3PropertiesOutput>(StatusS3PropertiesOutput);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the Snowflake connection. */
export const StatusSnowflakePropertiesOutput = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
  Ready: "READY",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Deleted: "DELETED",
} as const;
export type StatusSnowflakePropertiesOutput =
  | (typeof StatusSnowflakePropertiesOutput)[keyof typeof StatusSnowflakePropertiesOutput]
  | (string & {});

export const statusSnowflakePropertiesOutputSchema: EnumSchema<StatusSnowflakePropertiesOutput> =
  s.enumOf<StatusSnowflakePropertiesOutput>(StatusSnowflakePropertiesOutput);

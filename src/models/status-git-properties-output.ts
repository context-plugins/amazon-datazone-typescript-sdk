import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the Git connection. */
export const StatusGitPropertiesOutput = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
  Ready: "READY",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Deleted: "DELETED",
} as const;
export type StatusGitPropertiesOutput =
  | (typeof StatusGitPropertiesOutput)[keyof typeof StatusGitPropertiesOutput]
  | (string & {});

export const statusGitPropertiesOutputSchema: EnumSchema<StatusGitPropertiesOutput> =
  s.enumOf<StatusGitPropertiesOutput>(StatusGitPropertiesOutput);

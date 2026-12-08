import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the Amazon Web Services Glue connection. */
export const StatusGlueConnection = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
  Ready: "READY",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Deleted: "DELETED",
} as const;
export type StatusGlueConnection =
  | (typeof StatusGlueConnection)[keyof typeof StatusGlueConnection]
  | (string & {});

export const statusGlueConnectionSchema: EnumSchema<StatusGlueConnection> =
  s.enumOf<StatusGlueConnection>(StatusGlueConnection);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status to be updated as part of the UpdateDataSource action. */
export const StatusUpdateDataSourceOutput = {
  Creating: "CREATING",
  FailedCreation: "FAILED_CREATION",
  Ready: "READY",
  Updating: "UPDATING",
  FailedUpdate: "FAILED_UPDATE",
  Running: "RUNNING",
  Deleting: "DELETING",
  FailedDeletion: "FAILED_DELETION",
} as const;
export type StatusUpdateDataSourceOutput =
  | (typeof StatusUpdateDataSourceOutput)[keyof typeof StatusUpdateDataSourceOutput]
  | (string & {});

export const statusUpdateDataSourceOutputSchema: EnumSchema<StatusUpdateDataSourceOutput> =
  s.enumOf<StatusUpdateDataSourceOutput>(StatusUpdateDataSourceOutput);

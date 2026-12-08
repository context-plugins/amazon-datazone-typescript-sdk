import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of this data source. */
export const StatusDeleteDataSourceOutput = {
  Creating: "CREATING",
  FailedCreation: "FAILED_CREATION",
  Ready: "READY",
  Updating: "UPDATING",
  FailedUpdate: "FAILED_UPDATE",
  Running: "RUNNING",
  Deleting: "DELETING",
  FailedDeletion: "FAILED_DELETION",
} as const;
export type StatusDeleteDataSourceOutput =
  | (typeof StatusDeleteDataSourceOutput)[keyof typeof StatusDeleteDataSourceOutput]
  | (string & {});

export const statusDeleteDataSourceOutputSchema: EnumSchema<StatusDeleteDataSourceOutput> =
  s.enumOf<StatusDeleteDataSourceOutput>(StatusDeleteDataSourceOutput);

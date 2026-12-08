import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The last run status of the data source. */
export const LastRunStatusUpdateDataSourceOutput = {
  Requested: "REQUESTED",
  Running: "RUNNING",
  Failed: "FAILED",
  PartiallySucceeded: "PARTIALLY_SUCCEEDED",
  Success: "SUCCESS",
} as const;
export type LastRunStatusUpdateDataSourceOutput =
  | (typeof LastRunStatusUpdateDataSourceOutput)[keyof typeof LastRunStatusUpdateDataSourceOutput]
  | (string & {});

export const lastRunStatusUpdateDataSourceOutputSchema: EnumSchema<LastRunStatusUpdateDataSourceOutput> =
  s.enumOf<LastRunStatusUpdateDataSourceOutput>(LastRunStatusUpdateDataSourceOutput);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the last run of the data source. */
export const LastRunStatusGetDataSourceOutput = {
  Requested: "REQUESTED",
  Running: "RUNNING",
  Failed: "FAILED",
  PartiallySucceeded: "PARTIALLY_SUCCEEDED",
  Success: "SUCCESS",
} as const;
export type LastRunStatusGetDataSourceOutput =
  | (typeof LastRunStatusGetDataSourceOutput)[keyof typeof LastRunStatusGetDataSourceOutput]
  | (string & {});

export const lastRunStatusGetDataSourceOutputSchema: EnumSchema<LastRunStatusGetDataSourceOutput> =
  s.enumOf<LastRunStatusGetDataSourceOutput>(LastRunStatusGetDataSourceOutput);

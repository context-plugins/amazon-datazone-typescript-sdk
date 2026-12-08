import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the last run of this data source. */
export const LastRunStatus = {
  Requested: "REQUESTED",
  Running: "RUNNING",
  Failed: "FAILED",
  PartiallySucceeded: "PARTIALLY_SUCCEEDED",
  Success: "SUCCESS",
} as const;
export type LastRunStatus = (typeof LastRunStatus)[keyof typeof LastRunStatus] | (string & {});

export const lastRunStatusSchema: EnumSchema<LastRunStatus> = s.enumOf<LastRunStatus>(LastRunStatus);

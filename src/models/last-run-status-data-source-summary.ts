import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the last data source run. */
export const LastRunStatusDataSourceSummary = {
  Requested: "REQUESTED",
  Running: "RUNNING",
  Failed: "FAILED",
  PartiallySucceeded: "PARTIALLY_SUCCEEDED",
  Success: "SUCCESS",
} as const;
export type LastRunStatusDataSourceSummary =
  | (typeof LastRunStatusDataSourceSummary)[keyof typeof LastRunStatusDataSourceSummary]
  | (string & {});

export const lastRunStatusDataSourceSummarySchema: EnumSchema<LastRunStatusDataSourceSummary> =
  s.enumOf<LastRunStatusDataSourceSummary>(LastRunStatusDataSourceSummary);

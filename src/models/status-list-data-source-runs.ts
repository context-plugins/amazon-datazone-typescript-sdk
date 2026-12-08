import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListDataSourceRuns = {
  Requested: "REQUESTED",
  Running: "RUNNING",
  Failed: "FAILED",
  PartiallySucceeded: "PARTIALLY_SUCCEEDED",
  Success: "SUCCESS",
} as const;
export type StatusListDataSourceRuns =
  | (typeof StatusListDataSourceRuns)[keyof typeof StatusListDataSourceRuns]
  | (string & {});

export const statusListDataSourceRunsSchema: EnumSchema<StatusListDataSourceRuns> =
  s.enumOf<StatusListDataSourceRuns>(StatusListDataSourceRuns);

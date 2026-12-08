import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListJobRuns = {
  Scheduled: "SCHEDULED",
  InProgress: "IN_PROGRESS",
  Success: "SUCCESS",
  PartiallySucceeded: "PARTIALLY_SUCCEEDED",
  Failed: "FAILED",
  Aborted: "ABORTED",
  TimedOut: "TIMED_OUT",
  Canceled: "CANCELED",
} as const;
export type StatusListJobRuns = (typeof StatusListJobRuns)[keyof typeof StatusListJobRuns] | (string & {});

export const statusListJobRunsSchema: EnumSchema<StatusListJobRuns> =
  s.enumOf<StatusListJobRuns>(StatusListJobRuns);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of a job run. */
export const StatusJobRunSummary = {
  Scheduled: "SCHEDULED",
  InProgress: "IN_PROGRESS",
  Success: "SUCCESS",
  PartiallySucceeded: "PARTIALLY_SUCCEEDED",
  Failed: "FAILED",
  Aborted: "ABORTED",
  TimedOut: "TIMED_OUT",
  Canceled: "CANCELED",
} as const;
export type StatusJobRunSummary =
  | (typeof StatusJobRunSummary)[keyof typeof StatusJobRunSummary]
  | (string & {});

export const statusJobRunSummarySchema: EnumSchema<StatusJobRunSummary> =
  s.enumOf<StatusJobRunSummary>(StatusJobRunSummary);

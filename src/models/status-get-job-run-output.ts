import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the job run. */
export const StatusGetJobRunOutput = {
  Scheduled: "SCHEDULED",
  InProgress: "IN_PROGRESS",
  Success: "SUCCESS",
  PartiallySucceeded: "PARTIALLY_SUCCEEDED",
  Failed: "FAILED",
  Aborted: "ABORTED",
  TimedOut: "TIMED_OUT",
  Canceled: "CANCELED",
} as const;
export type StatusGetJobRunOutput =
  | (typeof StatusGetJobRunOutput)[keyof typeof StatusGetJobRunOutput]
  | (string & {});

export const statusGetJobRunOutputSchema: EnumSchema<StatusGetJobRunOutput> =
  s.enumOf<StatusGetJobRunOutput>(StatusGetJobRunOutput);

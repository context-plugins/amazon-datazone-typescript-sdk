import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ProcessingStatusListLineageEvents = {
  Requested: "REQUESTED",
  Processing: "PROCESSING",
  Success: "SUCCESS",
  Failed: "FAILED",
} as const;
export type ProcessingStatusListLineageEvents =
  | (typeof ProcessingStatusListLineageEvents)[keyof typeof ProcessingStatusListLineageEvents]
  | (string & {});

export const processingStatusListLineageEventsSchema: EnumSchema<ProcessingStatusListLineageEvents> =
  s.enumOf<ProcessingStatusListLineageEvents>(ProcessingStatusListLineageEvents);

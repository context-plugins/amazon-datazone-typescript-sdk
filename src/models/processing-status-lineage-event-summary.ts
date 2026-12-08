import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The processing status of the data lineage event. */
export const ProcessingStatusLineageEventSummary = {
  Requested: "REQUESTED",
  Processing: "PROCESSING",
  Success: "SUCCESS",
  Failed: "FAILED",
} as const;
export type ProcessingStatusLineageEventSummary =
  | (typeof ProcessingStatusLineageEventSummary)[keyof typeof ProcessingStatusLineageEventSummary]
  | (string & {});

export const processingStatusLineageEventSummarySchema: EnumSchema<ProcessingStatusLineageEventSummary> =
  s.enumOf<ProcessingStatusLineageEventSummary>(ProcessingStatusLineageEventSummary);

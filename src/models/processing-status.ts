import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The progressing status of the lineage event. */
export const ProcessingStatus = {
  Requested: "REQUESTED",
  Processing: "PROCESSING",
  Success: "SUCCESS",
  Failed: "FAILED",
} as const;
export type ProcessingStatus = (typeof ProcessingStatus)[keyof typeof ProcessingStatus] | (string & {});

export const processingStatusSchema: EnumSchema<ProcessingStatus> =
  s.enumOf<ProcessingStatus>(ProcessingStatus);

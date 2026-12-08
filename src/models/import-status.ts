import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The import status that's part of the run lineage summary of a data source. */
export const ImportStatus = {
  InProgress: "IN_PROGRESS",
  Success: "SUCCESS",
  Failed: "FAILED",
  PartiallySucceeded: "PARTIALLY_SUCCEEDED",
} as const;
export type ImportStatus = (typeof ImportStatus)[keyof typeof ImportStatus] | (string & {});

export const importStatusSchema: EnumSchema<ImportStatus> = s.enumOf<ImportStatus>(ImportStatus);

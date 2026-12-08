import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of a group profile. */
export const StatusGroupProfileSummary = {
  Assigned: "ASSIGNED",
  NotAssigned: "NOT_ASSIGNED",
} as const;
export type StatusGroupProfileSummary =
  | (typeof StatusGroupProfileSummary)[keyof typeof StatusGroupProfileSummary]
  | (string & {});

export const statusGroupProfileSummarySchema: EnumSchema<StatusGroupProfileSummary> =
  s.enumOf<StatusGroupProfileSummary>(StatusGroupProfileSummary);

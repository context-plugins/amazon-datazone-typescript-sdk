import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the user profile. */
export const StatusUserProfileSummary = {
  Assigned: "ASSIGNED",
  NotAssigned: "NOT_ASSIGNED",
  Activated: "ACTIVATED",
  Deactivated: "DEACTIVATED",
} as const;
export type StatusUserProfileSummary =
  | (typeof StatusUserProfileSummary)[keyof typeof StatusUserProfileSummary]
  | (string & {});

export const statusUserProfileSummarySchema: EnumSchema<StatusUserProfileSummary> =
  s.enumOf<StatusUserProfileSummary>(StatusUserProfileSummary);

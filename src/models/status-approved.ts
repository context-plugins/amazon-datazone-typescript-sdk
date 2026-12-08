import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the subscription. */
export const StatusApproved = {
  Approved: "APPROVED",
  Revoked: "REVOKED",
  Cancelled: "CANCELLED",
} as const;
export type StatusApproved = (typeof StatusApproved)[keyof typeof StatusApproved] | (string & {});

export const statusApprovedSchema: EnumSchema<StatusApproved> = s.enumOf<StatusApproved>(StatusApproved);

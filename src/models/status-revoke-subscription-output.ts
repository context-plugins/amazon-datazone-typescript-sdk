import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the revoked subscription. */
export const StatusRevokeSubscriptionOutput = {
  Approved: "APPROVED",
  Revoked: "REVOKED",
  Cancelled: "CANCELLED",
} as const;
export type StatusRevokeSubscriptionOutput =
  | (typeof StatusRevokeSubscriptionOutput)[keyof typeof StatusRevokeSubscriptionOutput]
  | (string & {});

export const statusRevokeSubscriptionOutputSchema: EnumSchema<StatusRevokeSubscriptionOutput> =
  s.enumOf<StatusRevokeSubscriptionOutput>(StatusRevokeSubscriptionOutput);

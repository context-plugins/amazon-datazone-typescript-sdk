import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the subscription request. */
export const StatusRejectSubscriptionRequestOutput = {
  Pending: "PENDING",
  Accepted: "ACCEPTED",
  Rejected: "REJECTED",
} as const;
export type StatusRejectSubscriptionRequestOutput =
  | (typeof StatusRejectSubscriptionRequestOutput)[keyof typeof StatusRejectSubscriptionRequestOutput]
  | (string & {});

export const statusRejectSubscriptionRequestOutputSchema: EnumSchema<StatusRejectSubscriptionRequestOutput> =
  s.enumOf<StatusRejectSubscriptionRequestOutput>(StatusRejectSubscriptionRequestOutput);

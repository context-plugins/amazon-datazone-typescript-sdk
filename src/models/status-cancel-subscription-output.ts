import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the request to cancel the subscription. */
export const StatusCancelSubscriptionOutput = {
  Approved: "APPROVED",
  Revoked: "REVOKED",
  Cancelled: "CANCELLED",
} as const;
export type StatusCancelSubscriptionOutput =
  | (typeof StatusCancelSubscriptionOutput)[keyof typeof StatusCancelSubscriptionOutput]
  | (string & {});

export const statusCancelSubscriptionOutputSchema: EnumSchema<StatusCancelSubscriptionOutput> =
  s.enumOf<StatusCancelSubscriptionOutput>(StatusCancelSubscriptionOutput);

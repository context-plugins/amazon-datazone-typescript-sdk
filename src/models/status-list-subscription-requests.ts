import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListSubscriptionRequests = {
  Pending: "PENDING",
  Accepted: "ACCEPTED",
  Rejected: "REJECTED",
} as const;
export type StatusListSubscriptionRequests =
  | (typeof StatusListSubscriptionRequests)[keyof typeof StatusListSubscriptionRequests]
  | (string & {});

export const statusListSubscriptionRequestsSchema: EnumSchema<StatusListSubscriptionRequests> =
  s.enumOf<StatusListSubscriptionRequests>(StatusListSubscriptionRequests);

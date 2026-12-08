import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListSubscriptions = {
  Approved: "APPROVED",
  Revoked: "REVOKED",
  Cancelled: "CANCELLED",
} as const;
export type StatusListSubscriptions =
  | (typeof StatusListSubscriptions)[keyof typeof StatusListSubscriptions]
  | (string & {});

export const statusListSubscriptionsSchema: EnumSchema<StatusListSubscriptions> =
  s.enumOf<StatusListSubscriptions>(StatusListSubscriptions);

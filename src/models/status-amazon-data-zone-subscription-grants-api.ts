import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the subscription grant. */
export const StatusAmazonDataZoneSubscriptionGrantsApi = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  GrantFailed: "GRANT_FAILED",
  RevokeFailed: "REVOKE_FAILED",
  GrantAndRevokeFailed: "GRANT_AND_REVOKE_FAILED",
  Completed: "COMPLETED",
  Inaccessible: "INACCESSIBLE",
} as const;
export type StatusAmazonDataZoneSubscriptionGrantsApi =
  | (typeof StatusAmazonDataZoneSubscriptionGrantsApi)[keyof typeof StatusAmazonDataZoneSubscriptionGrantsApi]
  | (string & {});

export const statusAmazonDataZoneSubscriptionGrantsApiSchema: EnumSchema<StatusAmazonDataZoneSubscriptionGrantsApi> =
  s.enumOf<StatusAmazonDataZoneSubscriptionGrantsApi>(StatusAmazonDataZoneSubscriptionGrantsApi);

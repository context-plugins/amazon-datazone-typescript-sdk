import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the subscription grant that is deleted. */
export const StatusDeleteSubscriptionGrantOutput = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  GrantFailed: "GRANT_FAILED",
  RevokeFailed: "REVOKE_FAILED",
  GrantAndRevokeFailed: "GRANT_AND_REVOKE_FAILED",
  Completed: "COMPLETED",
  Inaccessible: "INACCESSIBLE",
} as const;
export type StatusDeleteSubscriptionGrantOutput =
  | (typeof StatusDeleteSubscriptionGrantOutput)[keyof typeof StatusDeleteSubscriptionGrantOutput]
  | (string & {});

export const statusDeleteSubscriptionGrantOutputSchema: EnumSchema<StatusDeleteSubscriptionGrantOutput> =
  s.enumOf<StatusDeleteSubscriptionGrantOutput>(StatusDeleteSubscriptionGrantOutput);

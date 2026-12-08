import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status to be updated as part of the UpdateSubscriptionGrantStatus action. */
export const StatusUpdateSubscriptionGrantStatusOutput = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  GrantFailed: "GRANT_FAILED",
  RevokeFailed: "REVOKE_FAILED",
  GrantAndRevokeFailed: "GRANT_AND_REVOKE_FAILED",
  Completed: "COMPLETED",
  Inaccessible: "INACCESSIBLE",
} as const;
export type StatusUpdateSubscriptionGrantStatusOutput =
  | (typeof StatusUpdateSubscriptionGrantStatusOutput)[keyof typeof StatusUpdateSubscriptionGrantStatusOutput]
  | (string & {});

export const statusUpdateSubscriptionGrantStatusOutputSchema: EnumSchema<StatusUpdateSubscriptionGrantStatusOutput> =
  s.enumOf<StatusUpdateSubscriptionGrantStatusOutput>(StatusUpdateSubscriptionGrantStatusOutput);

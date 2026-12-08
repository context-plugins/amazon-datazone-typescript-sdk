import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status to be updated as part of the UpdateSubscriptionGrantStatus action. */
export const StatusV2DomainsSubscriptionGrantsStatusAssetIdentifierRequest = {
  GrantPending: "GRANT_PENDING",
  RevokePending: "REVOKE_PENDING",
  GrantInProgress: "GRANT_IN_PROGRESS",
  RevokeInProgress: "REVOKE_IN_PROGRESS",
  Granted: "GRANTED",
  Revoked: "REVOKED",
  GrantFailed: "GRANT_FAILED",
  RevokeFailed: "REVOKE_FAILED",
} as const;
export type StatusV2DomainsSubscriptionGrantsStatusAssetIdentifierRequest =
  | (typeof StatusV2DomainsSubscriptionGrantsStatusAssetIdentifierRequest)[keyof typeof StatusV2DomainsSubscriptionGrantsStatusAssetIdentifierRequest]
  | (string & {});

export const statusV2DomainsSubscriptionGrantsStatusAssetIdentifierRequestSchema: EnumSchema<StatusV2DomainsSubscriptionGrantsStatusAssetIdentifierRequest> =
  s.enumOf<StatusV2DomainsSubscriptionGrantsStatusAssetIdentifierRequest>(
    StatusV2DomainsSubscriptionGrantsStatusAssetIdentifierRequest,
  );

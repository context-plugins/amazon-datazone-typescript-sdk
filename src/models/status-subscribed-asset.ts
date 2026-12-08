import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the asset for which the subscription grant is created. */
export const StatusSubscribedAsset = {
  GrantPending: "GRANT_PENDING",
  RevokePending: "REVOKE_PENDING",
  GrantInProgress: "GRANT_IN_PROGRESS",
  RevokeInProgress: "REVOKE_IN_PROGRESS",
  Granted: "GRANTED",
  Revoked: "REVOKED",
  GrantFailed: "GRANT_FAILED",
  RevokeFailed: "REVOKE_FAILED",
} as const;
export type StatusSubscribedAsset =
  | (typeof StatusSubscribedAsset)[keyof typeof StatusSubscribedAsset]
  | (string & {});

export const statusSubscribedAssetSchema: EnumSchema<StatusSubscribedAsset> =
  s.enumOf<StatusSubscribedAsset>(StatusSubscribedAsset);

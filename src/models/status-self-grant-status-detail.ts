import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The self granting status of the data source. */
export const StatusSelfGrantStatusDetail = {
  GrantPending: "GRANT_PENDING",
  RevokePending: "REVOKE_PENDING",
  GrantInProgress: "GRANT_IN_PROGRESS",
  RevokeInProgress: "REVOKE_IN_PROGRESS",
  Granted: "GRANTED",
  GrantFailed: "GRANT_FAILED",
  RevokeFailed: "REVOKE_FAILED",
} as const;
export type StatusSelfGrantStatusDetail =
  | (typeof StatusSelfGrantStatusDetail)[keyof typeof StatusSelfGrantStatusDetail]
  | (string & {});

export const statusSelfGrantStatusDetailSchema: EnumSchema<StatusSelfGrantStatusDetail> =
  s.enumOf<StatusSelfGrantStatusDetail>(StatusSelfGrantStatusDetail);

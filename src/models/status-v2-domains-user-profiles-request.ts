import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the user profile that are to be updated. */
export const StatusV2DomainsUserProfilesRequest = {
  Assigned: "ASSIGNED",
  NotAssigned: "NOT_ASSIGNED",
  Activated: "ACTIVATED",
  Deactivated: "DEACTIVATED",
} as const;
export type StatusV2DomainsUserProfilesRequest =
  | (typeof StatusV2DomainsUserProfilesRequest)[keyof typeof StatusV2DomainsUserProfilesRequest]
  | (string & {});

export const statusV2DomainsUserProfilesRequestSchema: EnumSchema<StatusV2DomainsUserProfilesRequest> =
  s.enumOf<StatusV2DomainsUserProfilesRequest>(StatusV2DomainsUserProfilesRequest);

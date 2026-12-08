import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the user profile that are to be updated. */
export const TypeV2DomainsUserProfilesRequest = {
  Iam: "IAM",
  Sso: "SSO",
} as const;
export type TypeV2DomainsUserProfilesRequest =
  | (typeof TypeV2DomainsUserProfilesRequest)[keyof typeof TypeV2DomainsUserProfilesRequest]
  | (string & {});

export const typeV2DomainsUserProfilesRequestSchema: EnumSchema<TypeV2DomainsUserProfilesRequest> =
  s.enumOf<TypeV2DomainsUserProfilesRequest>(TypeV2DomainsUserProfilesRequest);

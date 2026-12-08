import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The user type of the user for which the user profile is created. */
export const UserTypeAmazonDataZoneUserProfilesApi = {
  IamUser: "IAM_USER",
  IamRole: "IAM_ROLE",
  SsoUser: "SSO_USER",
  IamRoleSession: "IAM_ROLE_SESSION",
} as const;
export type UserTypeAmazonDataZoneUserProfilesApi =
  | (typeof UserTypeAmazonDataZoneUserProfilesApi)[keyof typeof UserTypeAmazonDataZoneUserProfilesApi]
  | (string & {});

export const userTypeAmazonDataZoneUserProfilesApiSchema: EnumSchema<UserTypeAmazonDataZoneUserProfilesApi> =
  s.enumOf<UserTypeAmazonDataZoneUserProfilesApi>(UserTypeAmazonDataZoneUserProfilesApi);

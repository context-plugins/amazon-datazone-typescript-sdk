import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the user type for the SearchUserProfiles action. */
export const UserType = {
  SsoUser: "SSO_USER",
  DatazoneUser: "DATAZONE_USER",
  DatazoneSsoUser: "DATAZONE_SSO_USER",
  DatazoneIamUser: "DATAZONE_IAM_USER",
} as const;
export type UserType = (typeof UserType)[keyof typeof UserType] | (string & {});

export const userTypeSchema: EnumSchema<UserType> = s.enumOf<UserType>(UserType);

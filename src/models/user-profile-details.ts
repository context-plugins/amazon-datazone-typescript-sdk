import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { iamUserProfileDetailsSchema, type IamUserProfileDetails } from "./iam-user-profile-details.js";
import { ssoUserProfileDetailsSchema, type SsoUserProfileDetails } from "./sso-user-profile-details.js";

/** Exactly one member is set. */
export type UserProfileDetails = {
  iam?: IamUserProfileDetails;
  sso?: SsoUserProfileDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userProfileDetailsSchema: Schema<UserProfileDetails> = s.object<UserProfileDetails>(
  {
    iam: s.optional(s.lazy(() => iamUserProfileDetailsSchema)),
    sso: s.optional(s.lazy(() => ssoUserProfileDetailsSchema)),
  },
  { additionalProperties: s.json() },
);

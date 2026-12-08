import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SsoUserProfileDetails = {
  /** The username as part of the SSO user profile detail. */
  username?: string;
  /** The first name as part of the SSO user profile detail. */
  firstName?: string;
  /** The last name as part of the SSO user profile detail. */
  lastName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ssoUserProfileDetailsSchema: Schema<SsoUserProfileDetails> = s.object<SsoUserProfileDetails>(
  {
    username: s.optional(s.string()),
    firstName: s.optional(s.string()),
    lastName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

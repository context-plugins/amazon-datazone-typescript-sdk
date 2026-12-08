import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamUserProfileDetails = {
  /** The ARN of the IAM user. */
  arn?: string;
  /** The principal ID as part of the IAM user profile details. */
  principalId?: string;
  /** The session name for IAM role sessions. */
  sessionName?: string;
  /**
   * The identifier of the group profile associated with the IAM user profile. This links the user
   * to a specific group profile within the Amazon DataZone domain.
   */
  groupProfileId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamUserProfileDetailsSchema: Schema<IamUserProfileDetails> = s.object<IamUserProfileDetails>(
  {
    arn: s.optional(s.string()),
    principalId: s.optional(s.string()),
    sessionName: s.optional(s.string()),
    groupProfileId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

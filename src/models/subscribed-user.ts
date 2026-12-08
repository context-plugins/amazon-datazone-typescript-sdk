import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userProfileDetailsSchema, type UserProfileDetails } from "./user-profile-details.js";

export type SubscribedUser = {
  /** The ID of the subscribed user. */
  id?: string;
  /** Exactly one member is set. */
  details?: UserProfileDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscribedUserSchema: Schema<SubscribedUser> = s.object<SubscribedUser>(
  {
    id: s.optional(s.string()),
    details: s.optional(s.lazy(() => userProfileDetailsSchema)),
  },
  { additionalProperties: s.json() },
);

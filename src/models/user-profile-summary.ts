import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUserProfileSummarySchema,
  type StatusUserProfileSummary,
} from "./status-user-profile-summary.js";
import { typeUserProfileSummarySchema, type TypeUserProfileSummary } from "./type-user-profile-summary.js";
import { userProfileDetailsSchema, type UserProfileDetails } from "./user-profile-details.js";

export type UserProfileSummary = {
  /** The ID of the Amazon DataZone domain of the user profile. */
  domainId?: string;
  /** The ID of the user profile. */
  id?: string;
  /** The type of the user profile. */
  type?: TypeUserProfileSummary;
  /** The status of the user profile. */
  status?: StatusUserProfileSummary;
  /** Exactly one member is set. */
  details?: UserProfileDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userProfileSummarySchema: Schema<UserProfileSummary> = s.object<UserProfileSummary>(
  {
    domainId: s.optional(s.string()),
    id: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeUserProfileSummarySchema)),
    status: s.optional(s.lazy(() => statusUserProfileSummarySchema)),
    details: s.optional(s.lazy(() => userProfileDetailsSchema)),
  },
  { additionalProperties: s.json() },
);

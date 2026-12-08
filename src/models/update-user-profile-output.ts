import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUserProfileSummarySchema,
  type StatusUserProfileSummary,
} from "./status-user-profile-summary.js";
import { typeUserProfileSummarySchema, type TypeUserProfileSummary } from "./type-user-profile-summary.js";
import { userProfileDetailsSchema, type UserProfileDetails } from "./user-profile-details.js";

export type UpdateUserProfileOutput = {
  /** The identifier of the Amazon DataZone domain in which a user profile is updated. */
  domainId?: string;
  /** The identifier of the user profile. */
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

export const updateUserProfileOutputSchema: Schema<UpdateUserProfileOutput> =
  s.object<UpdateUserProfileOutput>(
    {
      domainId: s.optional(s.string()),
      id: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeUserProfileSummarySchema)),
      status: s.optional(s.lazy(() => statusUserProfileSummarySchema)),
      details: s.optional(s.lazy(() => userProfileDetailsSchema)),
    },
    { additionalProperties: s.json() },
  );

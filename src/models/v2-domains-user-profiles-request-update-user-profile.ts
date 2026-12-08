import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusV2DomainsUserProfilesRequestSchema,
  type StatusV2DomainsUserProfilesRequest,
} from "./status-v2-domains-user-profiles-request.js";
import {
  typeV2DomainsUserProfilesRequestSchema,
  type TypeV2DomainsUserProfilesRequest,
} from "./type-v2-domains-user-profiles-request.js";

export type V2DomainsUserProfilesRequestUpdateUserProfile = {
  /** The type of the user profile that are to be updated. */
  type?: TypeV2DomainsUserProfilesRequest;
  /** The status of the user profile that are to be updated. */
  status: StatusV2DomainsUserProfilesRequest;
  /** The session name for IAM role sessions. */
  sessionName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsUserProfilesRequestUpdateUserProfileSchema: Schema<V2DomainsUserProfilesRequestUpdateUserProfile> =
  s.object<V2DomainsUserProfilesRequestUpdateUserProfile>(
    {
      type: s.optional(s.lazy(() => typeV2DomainsUserProfilesRequestSchema)),
      status: statusV2DomainsUserProfilesRequestSchema,
      sessionName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

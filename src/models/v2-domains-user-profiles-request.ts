import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  userTypeAmazonDataZoneUserProfilesApiSchema,
  type UserTypeAmazonDataZoneUserProfilesApi,
} from "./user-type-amazon-data-zone-user-profiles-api.js";

export type V2DomainsUserProfilesRequest = {
  /** The identifier of the user for which the user profile is created. */
  userIdentifier: string;
  /** The user type of the user for which the user profile is created. */
  userType?: UserTypeAmazonDataZoneUserProfilesApi;
  /** The session name for IAM role sessions. */
  sessionName?: string;
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsUserProfilesRequestSchema: Schema<V2DomainsUserProfilesRequest> =
  s.object<V2DomainsUserProfilesRequest>(
    {
      userIdentifier: s.string(),
      userType: s.optional(s.lazy(() => userTypeAmazonDataZoneUserProfilesApiSchema)),
      sessionName: s.optional(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

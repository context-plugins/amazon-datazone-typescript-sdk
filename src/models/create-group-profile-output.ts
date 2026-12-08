import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonDataZoneGroupProfilesApiSchema,
  type StatusAmazonDataZoneGroupProfilesApi,
} from "./status-amazon-data-zone-group-profiles-api.js";

export type CreateGroupProfileOutput = {
  /** The identifier of the Amazon DataZone domain in which the group profile is created. */
  domainId?: string;
  /** The identifier of the group profile. */
  id?: string;
  /** The status of the group profile. */
  status?: StatusAmazonDataZoneGroupProfilesApi;
  /** The name of the group for which group profile is created. */
  groupName?: string;
  /** The ARN of the IAM role principal. This role is associated with the group profile. */
  rolePrincipalArn?: string;
  /**
   * The unique identifier of the IAM role principal. This principal is associated with the group
   * profile.
   */
  rolePrincipalId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGroupProfileOutputSchema: Schema<CreateGroupProfileOutput> =
  s.object<CreateGroupProfileOutput>(
    {
      domainId: s.optional(s.string()),
      id: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAmazonDataZoneGroupProfilesApiSchema)),
      groupName: s.optional(s.string()),
      rolePrincipalArn: s.optional(s.string()),
      rolePrincipalId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

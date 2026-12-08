import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2DomainsGroupProfilesRequest = {
  /** The identifier of the group for which the group profile is created. */
  groupIdentifier?: string;
  /**
   * The ARN of the IAM role that will be associated with the group profile. This role defines the
   * permissions that group members will assume when accessing Amazon DataZone resources.
   */
  rolePrincipalArn?: string;
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsGroupProfilesRequestSchema: Schema<V2DomainsGroupProfilesRequest> =
  s.object<V2DomainsGroupProfilesRequest>(
    {
      groupIdentifier: s.optional(s.string()),
      rolePrincipalArn: s.optional(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

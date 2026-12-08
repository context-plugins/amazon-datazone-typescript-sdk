import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyGrantPrincipalSchema, type PolicyGrantPrincipal } from "./policy-grant-principal.js";
import {
  policyTypeV2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequestSchema,
  type PolicyTypeV2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequest,
} from "./policy-type-v2-domains-policies-managed-entity-identifier-remove-grant-request.js";

export type V2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequest = {
  /** The type of the policy that you want to remove. */
  policyType: PolicyTypeV2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequest;
  /** Exactly one member is set. */
  principal: PolicyGrantPrincipal;
  /** The ID of the policy grant that is to be removed from a specified entity. */
  grantIdentifier?: string;
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequestSchema: Schema<V2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequest> =
  s.object<V2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequest>(
    {
      policyType: policyTypeV2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequestSchema,
      principal: policyGrantPrincipalSchema,
      grantIdentifier: s.optional(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

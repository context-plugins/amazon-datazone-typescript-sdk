import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyGrantDetailSchema, type PolicyGrantDetail } from "./policy-grant-detail.js";
import { policyGrantPrincipalSchema, type PolicyGrantPrincipal } from "./policy-grant-principal.js";
import { policyTypeSchema, type PolicyType } from "./policy-type.js";

export type V2DomainsPoliciesManagedEntityIdentifierAddGrantRequest = {
  /** The type of policy that you want to grant. */
  policyType: PolicyType;
  /** Exactly one member is set. */
  principal: PolicyGrantPrincipal;
  /** Exactly one member is set. */
  detail: PolicyGrantDetail;
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsPoliciesManagedEntityIdentifierAddGrantRequestSchema: Schema<V2DomainsPoliciesManagedEntityIdentifierAddGrantRequest> =
  s.object<V2DomainsPoliciesManagedEntityIdentifierAddGrantRequest>(
    {
      policyType: policyTypeSchema,
      principal: policyGrantPrincipalSchema,
      detail: policyGrantDetailSchema,
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyGrantDetailSchema, type PolicyGrantDetail } from "./policy-grant-detail.js";
import { policyGrantPrincipalSchema, type PolicyGrantPrincipal } from "./policy-grant-principal.js";

export type PolicyGrantMember = {
  /** Exactly one member is set. */
  principal?: PolicyGrantPrincipal;
  /** Exactly one member is set. */
  detail?: PolicyGrantDetail;
  /** Specifies the timestamp at which policy grant member was created. */
  createdAt?: Date;
  /** Specifies the user who created the policy grant member. */
  createdBy?: string;
  /** The ID of the policy grant. */
  grantId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyGrantMemberSchema: Schema<PolicyGrantMember> = s.object<PolicyGrantMember>(
  {
    principal: s.optional(s.lazy(() => policyGrantPrincipalSchema)),
    detail: s.optional(s.lazy(() => policyGrantDetailSchema)),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    grantId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

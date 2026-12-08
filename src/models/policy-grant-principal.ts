import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  domainUnitPolicyGrantPrincipalSchema,
  type DomainUnitPolicyGrantPrincipal,
} from "./domain-unit-policy-grant-principal.js";
import {
  groupPolicyGrantPrincipalSchema,
  type GroupPolicyGrantPrincipal,
} from "./group-policy-grant-principal.js";
import {
  projectPolicyGrantPrincipalSchema,
  type ProjectPolicyGrantPrincipal,
} from "./project-policy-grant-principal.js";
import {
  userPolicyGrantPrincipalSchema,
  type UserPolicyGrantPrincipal,
} from "./user-policy-grant-principal.js";

/** Exactly one member is set. */
export type PolicyGrantPrincipal = {
  /** Exactly one member is set. */
  user?: UserPolicyGrantPrincipal;
  /** Exactly one member is set. */
  group?: GroupPolicyGrantPrincipal;
  project?: ProjectPolicyGrantPrincipal;
  domainUnit?: DomainUnitPolicyGrantPrincipal;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyGrantPrincipalSchema: Schema<PolicyGrantPrincipal> = s.object<PolicyGrantPrincipal>(
  {
    user: s.optional(s.lazy(() => userPolicyGrantPrincipalSchema)),
    group: s.optional(s.lazy(() => groupPolicyGrantPrincipalSchema)),
    project: s.optional(s.lazy(() => projectPolicyGrantPrincipalSchema)),
    domainUnit: s.optional(s.lazy(() => domainUnitPolicyGrantPrincipalSchema)),
  },
  { additionalProperties: s.json() },
);

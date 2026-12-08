import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addToProjectMemberPoolPolicyGrantDetailSchema,
  type AddToProjectMemberPoolPolicyGrantDetail,
} from "./add-to-project-member-pool-policy-grant-detail.js";
import {
  createAssetTypePolicyGrantDetailSchema,
  type CreateAssetTypePolicyGrantDetail,
} from "./create-asset-type-policy-grant-detail.js";
import {
  createDomainUnitPolicyGrantDetailSchema,
  type CreateDomainUnitPolicyGrantDetail,
} from "./create-domain-unit-policy-grant-detail.js";
import {
  createEnvironmentProfilePolicyGrantDetailSchema,
  type CreateEnvironmentProfilePolicyGrantDetail,
} from "./create-environment-profile-policy-grant-detail.js";
import {
  createFormTypePolicyGrantDetailSchema,
  type CreateFormTypePolicyGrantDetail,
} from "./create-form-type-policy-grant-detail.js";
import {
  createGlossaryPolicyGrantDetailSchema,
  type CreateGlossaryPolicyGrantDetail,
} from "./create-glossary-policy-grant-detail.js";
import {
  createProjectFromProjectProfilePolicyGrantDetailSchema,
  type CreateProjectFromProjectProfilePolicyGrantDetail,
} from "./create-project-from-project-profile-policy-grant-detail.js";
import {
  createProjectPolicyGrantDetailSchema,
  type CreateProjectPolicyGrantDetail,
} from "./create-project-policy-grant-detail.js";
import {
  overrideDomainUnitOwnersPolicyGrantDetailSchema,
  type OverrideDomainUnitOwnersPolicyGrantDetail,
} from "./override-domain-unit-owners-policy-grant-detail.js";
import {
  overrideProjectOwnersPolicyGrantDetailSchema,
  type OverrideProjectOwnersPolicyGrantDetail,
} from "./override-project-owners-policy-grant-detail.js";
import {
  useAssetTypePolicyGrantDetailSchema,
  type UseAssetTypePolicyGrantDetail,
} from "./use-asset-type-policy-grant-detail.js";

/** Exactly one member is set. */
export type PolicyGrantDetail = {
  createDomainUnit?: CreateDomainUnitPolicyGrantDetail;
  overrideDomainUnitOwners?: OverrideDomainUnitOwnersPolicyGrantDetail;
  addToProjectMemberPool?: AddToProjectMemberPoolPolicyGrantDetail;
  overrideProjectOwners?: OverrideProjectOwnersPolicyGrantDetail;
  createGlossary?: CreateGlossaryPolicyGrantDetail;
  createFormType?: CreateFormTypePolicyGrantDetail;
  createAssetType?: CreateAssetTypePolicyGrantDetail;
  createProject?: CreateProjectPolicyGrantDetail;
  createEnvironmentProfile?: CreateEnvironmentProfilePolicyGrantDetail;
  delegateCreateEnvironmentProfile?: Record<string, unknown>;
  createEnvironment?: Record<string, unknown>;
  createEnvironmentFromBlueprint?: Record<string, unknown>;
  createProjectFromProjectProfile?: CreateProjectFromProjectProfilePolicyGrantDetail;
  useAssetType?: UseAssetTypePolicyGrantDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyGrantDetailSchema: Schema<PolicyGrantDetail> = s.object<PolicyGrantDetail>(
  {
    createDomainUnit: s.optional(s.lazy(() => createDomainUnitPolicyGrantDetailSchema)),
    overrideDomainUnitOwners: s.optional(s.lazy(() => overrideDomainUnitOwnersPolicyGrantDetailSchema)),
    addToProjectMemberPool: s.optional(s.lazy(() => addToProjectMemberPoolPolicyGrantDetailSchema)),
    overrideProjectOwners: s.optional(s.lazy(() => overrideProjectOwnersPolicyGrantDetailSchema)),
    createGlossary: s.optional(s.lazy(() => createGlossaryPolicyGrantDetailSchema)),
    createFormType: s.optional(s.lazy(() => createFormTypePolicyGrantDetailSchema)),
    createAssetType: s.optional(s.lazy(() => createAssetTypePolicyGrantDetailSchema)),
    createProject: s.optional(s.lazy(() => createProjectPolicyGrantDetailSchema)),
    createEnvironmentProfile: s.optional(s.lazy(() => createEnvironmentProfilePolicyGrantDetailSchema)),
    delegateCreateEnvironmentProfile: s.optional(s.record(s.string(), s.unknown())),
    createEnvironment: s.optional(s.record(s.string(), s.unknown())),
    createEnvironmentFromBlueprint: s.optional(s.record(s.string(), s.unknown())),
    createProjectFromProjectProfile: s.optional(
      s.lazy(() => createProjectFromProjectProfilePolicyGrantDetailSchema),
    ),
    useAssetType: s.optional(s.lazy(() => useAssetTypePolicyGrantDetailSchema)),
  },
  { additionalProperties: s.json() },
);

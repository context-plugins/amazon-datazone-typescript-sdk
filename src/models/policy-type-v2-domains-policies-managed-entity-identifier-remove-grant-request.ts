import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the policy that you want to remove. */
export const PolicyTypeV2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequest = {
  CreateDomainUnit: "CREATE_DOMAIN_UNIT",
  OverrideDomainUnitOwners: "OVERRIDE_DOMAIN_UNIT_OWNERS",
  AddToProjectMemberPool: "ADD_TO_PROJECT_MEMBER_POOL",
  OverrideProjectOwners: "OVERRIDE_PROJECT_OWNERS",
  CreateGlossary: "CREATE_GLOSSARY",
  CreateFormType: "CREATE_FORM_TYPE",
  CreateAssetType: "CREATE_ASSET_TYPE",
  CreateProject: "CREATE_PROJECT",
  CreateEnvironmentProfile: "CREATE_ENVIRONMENT_PROFILE",
  DelegateCreateEnvironmentProfile: "DELEGATE_CREATE_ENVIRONMENT_PROFILE",
  CreateEnvironment: "CREATE_ENVIRONMENT",
  CreateEnvironmentFromBlueprint: "CREATE_ENVIRONMENT_FROM_BLUEPRINT",
  CreateProjectFromProjectProfile: "CREATE_PROJECT_FROM_PROJECT_PROFILE",
  UseAssetType: "USE_ASSET_TYPE",
} as const;
export type PolicyTypeV2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequest =
  | (typeof PolicyTypeV2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequest)[keyof typeof PolicyTypeV2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequest]
  | (string & {});

export const policyTypeV2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequestSchema: EnumSchema<PolicyTypeV2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequest> =
  s.enumOf<PolicyTypeV2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequest>(
    PolicyTypeV2DomainsPoliciesManagedEntityIdentifierRemoveGrantRequest,
  );

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The designation of the project membership. */
export const DesignationV2DomainsProjectsCreateMembershipRequest = {
  ProjectOwner: "PROJECT_OWNER",
  ProjectContributor: "PROJECT_CONTRIBUTOR",
  ProjectCatalogViewer: "PROJECT_CATALOG_VIEWER",
  ProjectCatalogConsumer: "PROJECT_CATALOG_CONSUMER",
  ProjectCatalogSteward: "PROJECT_CATALOG_STEWARD",
  UserCreatedDesignation: "USER_CREATED_DESIGNATION",
} as const;
export type DesignationV2DomainsProjectsCreateMembershipRequest =
  | (typeof DesignationV2DomainsProjectsCreateMembershipRequest)[keyof typeof DesignationV2DomainsProjectsCreateMembershipRequest]
  | (string & {});

export const designationV2DomainsProjectsCreateMembershipRequestSchema: EnumSchema<DesignationV2DomainsProjectsCreateMembershipRequest> =
  s.enumOf<DesignationV2DomainsProjectsCreateMembershipRequest>(
    DesignationV2DomainsProjectsCreateMembershipRequest,
  );

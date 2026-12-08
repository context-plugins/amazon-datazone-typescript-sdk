import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The designated role of a project member. */
export const Designation = {
  ProjectOwner: "PROJECT_OWNER",
  ProjectContributor: "PROJECT_CONTRIBUTOR",
  ProjectCatalogViewer: "PROJECT_CATALOG_VIEWER",
  ProjectCatalogConsumer: "PROJECT_CATALOG_CONSUMER",
  ProjectCatalogSteward: "PROJECT_CATALOG_STEWARD",
  UserCreatedDesignation: "USER_CREATED_DESIGNATION",
} as const;
export type Designation = (typeof Designation)[keyof typeof Designation] | (string & {});

export const designationSchema: EnumSchema<Designation> = s.enumOf<Designation>(Designation);

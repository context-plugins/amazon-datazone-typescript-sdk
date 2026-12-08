import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The project designation of the project policy grant principal. */
export const ProjectDesignation = {
  Owner: "OWNER",
  Contributor: "CONTRIBUTOR",
  ProjectCatalogSteward: "PROJECT_CATALOG_STEWARD",
  UserCreatedDesignation: "USER_CREATED_DESIGNATION",
} as const;
export type ProjectDesignation = (typeof ProjectDesignation)[keyof typeof ProjectDesignation] | (string & {});

export const projectDesignationSchema: EnumSchema<ProjectDesignation> =
  s.enumOf<ProjectDesignation>(ProjectDesignation);

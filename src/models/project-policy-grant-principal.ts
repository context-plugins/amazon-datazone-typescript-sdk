import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { projectDesignationSchema, type ProjectDesignation } from "./project-designation.js";
import { projectGrantFilterSchema, type ProjectGrantFilter } from "./project-grant-filter.js";

export type ProjectPolicyGrantPrincipal = {
  /** The project designation of the project policy grant principal. */
  projectDesignation: ProjectDesignation;
  /**
   * The ID of the user-created designation granted to the project principal. Required when
   * projectDesignation is USER_CREATED_DESIGNATION; must not be provided otherwise.
   */
  userCreatedDesignationId?: string;
  /** The project ID of the project policy grant principal. */
  projectIdentifier?: string;
  /** Exactly one member is set. */
  projectGrantFilter?: ProjectGrantFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectPolicyGrantPrincipalSchema: Schema<ProjectPolicyGrantPrincipal> =
  s.object<ProjectPolicyGrantPrincipal>(
    {
      projectDesignation: projectDesignationSchema,
      userCreatedDesignationId: s.optional(s.string()),
      projectIdentifier: s.optional(s.string()),
      projectGrantFilter: s.optional(s.lazy(() => projectGrantFilterSchema)),
    },
    { additionalProperties: s.json() },
  );

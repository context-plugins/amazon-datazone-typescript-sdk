import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  environmentConfigurationUserParameterSchema,
  type EnvironmentConfigurationUserParameter,
} from "./environment-configuration-user-parameter.js";
import {
  environmentDeploymentDetailsSchema,
  type EnvironmentDeploymentDetails,
} from "./environment-deployment-details.js";
import { projectDeletionErrorSchema, type ProjectDeletionError } from "./project-deletion-error.js";
import {
  projectStatusVariantUyysyaSchema,
  type ProjectStatusVariantUyysya,
} from "./project-status-variant-uyysya.js";
import { resourceTagSchema, type ResourceTag } from "./resource-tag.js";

export type UpdateProjectOutput = {
  /** The identifier of the Amazon DataZone domain in which a project is updated. */
  domainId: string;
  /** The identifier of the project that is to be updated. */
  id: string;
  /** The name of the project that is to be updated. */
  name: string;
  /** The description of the project that is to be updated. */
  description?: string;
  /** The status of the project. */
  projectStatus?: ProjectStatusVariantUyysya;
  /**
   * Specifies the error message that is returned if the operation cannot be successfully completed.
   */
  failureReasons?: ProjectDeletionError[];
  /** The Amazon DataZone user who created the project. */
  createdBy: string;
  /** The timestamp of when the project was created. */
  createdAt?: string;
  /** The timestamp of when the project was last updated. */
  lastUpdatedAt?: string;
  /** The resource tags of the project. */
  resourceTags?: ResourceTag[];
  /** The glossary terms of the project that are to be updated. */
  glossaryTerms?: string[];
  /** The ID of the domain unit. */
  domainUnitId?: string;
  /** The ID of the project profile. */
  projectProfileId?: string;
  /** The user parameters of the project. */
  userParameters?: EnvironmentConfigurationUserParameter[];
  environmentDeploymentDetails?: EnvironmentDeploymentDetails;
  /** The category of the project. */
  projectCategory?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProjectOutputSchema: Schema<UpdateProjectOutput> = s.object<UpdateProjectOutput>(
  {
    domainId: s.string(),
    id: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    projectStatus: s.optional(s.lazy(() => projectStatusVariantUyysyaSchema)),
    failureReasons: s.optional(s.array(s.lazy(() => projectDeletionErrorSchema))),
    createdBy: s.string(),
    createdAt: s.optional(s.string()),
    lastUpdatedAt: s.optional(s.string()),
    resourceTags: s.optional(s.array(s.lazy(() => resourceTagSchema))),
    glossaryTerms: s.optional(s.array(s.string())),
    domainUnitId: s.optional(s.string()),
    projectProfileId: s.optional(s.string()),
    userParameters: s.optional(s.array(s.lazy(() => environmentConfigurationUserParameterSchema))),
    environmentDeploymentDetails: s.optional(s.lazy(() => environmentDeploymentDetailsSchema)),
    projectCategory: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

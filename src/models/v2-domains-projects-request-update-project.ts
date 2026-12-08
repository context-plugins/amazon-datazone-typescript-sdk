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

export type V2DomainsProjectsRequestUpdateProject = {
  /** The name to be updated as part of the UpdateProject action. */
  name?: string;
  /** The description to be updated as part of the UpdateProject action. */
  description?: string;
  /** The resource tags of the project. */
  resourceTags?: Record<string, string>;
  /** The glossary terms to be updated as part of the UpdateProject action. */
  glossaryTerms?: string[];
  /** The ID of the domain unit. */
  domainUnitId?: string;
  environmentDeploymentDetails?: EnvironmentDeploymentDetails;
  /** The user parameters of the project. */
  userParameters?: EnvironmentConfigurationUserParameter[];
  /**
   * The project profile version to which the project should be updated. You can only specify the
   * following string for this parameter: latest.
   */
  projectProfileVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsProjectsRequestUpdateProjectSchema: Schema<V2DomainsProjectsRequestUpdateProject> =
  s.object<V2DomainsProjectsRequestUpdateProject>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      resourceTags: s.optional(s.record(s.string(), s.string())),
      glossaryTerms: s.optional(s.array(s.string())),
      domainUnitId: s.optional(s.string()),
      environmentDeploymentDetails: s.optional(s.lazy(() => environmentDeploymentDetailsSchema)),
      userParameters: s.optional(s.array(s.lazy(() => environmentConfigurationUserParameterSchema))),
      projectProfileVersion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

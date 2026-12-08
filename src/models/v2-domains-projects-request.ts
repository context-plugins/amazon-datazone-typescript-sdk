import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  environmentConfigurationUserParameterSchema,
  type EnvironmentConfigurationUserParameter,
} from "./environment-configuration-user-parameter.js";
import {
  projectMembershipAssignmentSchema,
  type ProjectMembershipAssignment,
} from "./project-membership-assignment.js";

export type V2DomainsProjectsRequest = {
  /** The name of the Amazon DataZone project. */
  name: string;
  /** The description of the Amazon DataZone project. */
  description?: string;
  /** The resource tags of the project. */
  resourceTags?: Record<string, string>;
  /** The glossary terms that can be used in this Amazon DataZone project. */
  glossaryTerms?: string[];
  /**
   * The ID of the domain unit. This parameter is not required and if it is not specified, then the
   * project is created at the root domain unit level.
   */
  domainUnitId?: string;
  /** The ID of the project profile. */
  projectProfileId?: string;
  /** The user parameters of the project. */
  userParameters?: EnvironmentConfigurationUserParameter[];
  /**
   * The category of the project. Set to 'ADMIN' designates this as an administrative project for
   * the Amazon DataZone domain.
   */
  projectCategory?: string;
  /**
   * The default project IAM role that is used to access project resources and run computes such as
   * Glue and Sagemaker.
   */
  projectExecutionRole?: string;
  /** The members to be assigned to the project. */
  membershipAssignments?: ProjectMembershipAssignment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsProjectsRequestSchema: Schema<V2DomainsProjectsRequest> =
  s.object<V2DomainsProjectsRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      resourceTags: s.optional(s.record(s.string(), s.string())),
      glossaryTerms: s.optional(s.array(s.string())),
      domainUnitId: s.optional(s.string()),
      projectProfileId: s.optional(s.string()),
      userParameters: s.optional(s.array(s.lazy(() => environmentConfigurationUserParameterSchema))),
      projectCategory: s.optional(s.string()),
      projectExecutionRole: s.optional(s.string()),
      membershipAssignments: s.optional(s.array(s.lazy(() => projectMembershipAssignmentSchema))),
    },
    { additionalProperties: s.json() },
  );

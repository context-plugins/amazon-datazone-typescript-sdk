import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  environmentConfigurationSchema,
  type EnvironmentConfiguration,
} from "./environment-configuration.js";
import { resourceTagParameterSchema, type ResourceTagParameter } from "./resource-tag-parameter.js";
import {
  statusAmazonDataZoneProjectProfilesApiSchema,
  type StatusAmazonDataZoneProjectProfilesApi,
} from "./status-amazon-data-zone-project-profiles-api.js";

export type CreateProjectProfileOutput = {
  /** The ID of the domain where a project profile is created. */
  domainId: string;
  /** Project profile ID. */
  id: string;
  /** Project profile name. */
  name: string;
  /** A project profile description. */
  description?: string;
  /** Project profile status. */
  status?: StatusAmazonDataZoneProjectProfilesApi;
  /** The resource tags of the project profile. */
  projectResourceTags?: ResourceTagParameter[];
  /** Specifies whether custom project resource tags are supported. */
  allowCustomProjectResourceTags?: boolean;
  /**
   * Field viewable through the UI that provides a project user with the allowed resource tag
   * specifications.
   */
  projectResourceTagsDescription?: string;
  /** Environment configurations of a project profile. */
  environmentConfigurations?: EnvironmentConfiguration[];
  /** A user who created a project profile. */
  createdBy: string;
  /** A timestamp at which a project profile is created. */
  createdAt?: string;
  /** A timestamp when a project profile was last updated. */
  lastUpdatedAt?: string;
  /** The ID of the domain unit where a project profile is created. */
  domainUnitId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProjectProfileOutputSchema: Schema<CreateProjectProfileOutput> =
  s.object<CreateProjectProfileOutput>(
    {
      domainId: s.string(),
      id: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAmazonDataZoneProjectProfilesApiSchema)),
      projectResourceTags: s.optional(s.array(s.lazy(() => resourceTagParameterSchema))),
      allowCustomProjectResourceTags: s.optional(s.boolean()),
      projectResourceTagsDescription: s.optional(s.string()),
      environmentConfigurations: s.optional(s.array(s.lazy(() => environmentConfigurationSchema))),
      createdBy: s.string(),
      createdAt: s.optional(s.string()),
      lastUpdatedAt: s.optional(s.string()),
      domainUnitId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

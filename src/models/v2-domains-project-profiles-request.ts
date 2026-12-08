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

export type V2DomainsProjectProfilesRequest = {
  /** Project profile name. */
  name: string;
  /** A description of a project profile. */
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
  /** Environment configurations of the project profile. */
  environmentConfigurations?: EnvironmentConfiguration[];
  /** A domain unit ID of the project profile. */
  domainUnitIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsProjectProfilesRequestSchema: Schema<V2DomainsProjectProfilesRequest> =
  s.object<V2DomainsProjectProfilesRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAmazonDataZoneProjectProfilesApiSchema)),
      projectResourceTags: s.optional(s.array(s.lazy(() => resourceTagParameterSchema))),
      allowCustomProjectResourceTags: s.optional(s.boolean()),
      projectResourceTagsDescription: s.optional(s.string()),
      environmentConfigurations: s.optional(s.array(s.lazy(() => environmentConfigurationSchema))),
      domainUnitIdentifier: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  environmentConfigurationSchema,
  type EnvironmentConfiguration,
} from "./environment-configuration.js";
import { resourceTagParameterSchema, type ResourceTagParameter } from "./resource-tag-parameter.js";
import { statusVariantIaqrvtSchema, type StatusVariantIaqrvt } from "./status-variant-iaqrvt.js";

export type V2DomainsProjectProfilesRequestUpdateProjectProfile = {
  /** The name of a project profile. */
  name?: string;
  /** The description of a project profile. */
  description?: string;
  /** The status of a project profile. */
  status?: StatusVariantIaqrvt;
  /** The resource tags of the project profile. */
  projectResourceTags?: ResourceTagParameter[];
  /** Specifies whether custom project resource tags are supported. */
  allowCustomProjectResourceTags?: boolean;
  /**
   * Field viewable through the UI that provides a project user with the allowed resource tag
   * specifications.
   */
  projectResourceTagsDescription?: string;
  /** The environment configurations of a project profile. */
  environmentConfigurations?: EnvironmentConfiguration[];
  /** The ID of the domain unit where a project profile is to be updated. */
  domainUnitIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsProjectProfilesRequestUpdateProjectProfileSchema: Schema<V2DomainsProjectProfilesRequestUpdateProjectProfile> =
  s.object<V2DomainsProjectProfilesRequestUpdateProjectProfile>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusVariantIaqrvtSchema)),
      projectResourceTags: s.optional(s.array(s.lazy(() => resourceTagParameterSchema))),
      allowCustomProjectResourceTags: s.optional(s.boolean()),
      projectResourceTagsDescription: s.optional(s.string()),
      environmentConfigurations: s.optional(s.array(s.lazy(() => environmentConfigurationSchema))),
      domainUnitIdentifier: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

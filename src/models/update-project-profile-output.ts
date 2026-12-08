import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  environmentConfigurationSchema,
  type EnvironmentConfiguration,
} from "./environment-configuration.js";
import { resourceTagParameterSchema, type ResourceTagParameter } from "./resource-tag-parameter.js";
import { statusVariantIaslybSchema, type StatusVariantIaslyb } from "./status-variant-iaslyb.js";

export type UpdateProjectProfileOutput = {
  /** The ID of the domain where project profile is to be updated. */
  domainId: string;
  /** The ID of the project profile. */
  id: string;
  /** The name of the project profile. */
  name: string;
  /** The description of a project profile. */
  description?: string;
  /** The status of the project profile. */
  status?: StatusVariantIaslyb;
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
  /** The user who created a project profile. */
  createdBy: string;
  /** The timestamp at which a project profile is created. */
  createdAt?: string;
  /** The timestamp at which a project profile was last updated. */
  lastUpdatedAt?: string;
  /** The domain unit ID of the project profile to be updated. */
  domainUnitId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProjectProfileOutputSchema: Schema<UpdateProjectProfileOutput> =
  s.object<UpdateProjectProfileOutput>(
    {
      domainId: s.string(),
      id: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusVariantIaslybSchema)),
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

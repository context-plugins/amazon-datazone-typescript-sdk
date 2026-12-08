import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  environmentConfigurationSchema,
  type EnvironmentConfiguration,
} from "./environment-configuration.js";
import { resourceTagParameterSchema, type ResourceTagParameter } from "./resource-tag-parameter.js";
import { statusVariantIaslybSchema, type StatusVariantIaslyb } from "./status-variant-iaslyb.js";

export type GetProjectProfileOutput = {
  /** The ID of the domain of the project profile. */
  domainId: string;
  /** The ID of the project profile. */
  id: string;
  /** The name of the project profile. */
  name: string;
  /** The description of the project profile. */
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
  /** The environment configurations of the project profile. */
  environmentConfigurations?: EnvironmentConfiguration[];
  /** The user who created the project profile. */
  createdBy: string;
  /** The timestamp of when the project profile was created. */
  createdAt?: string;
  /** The timestamp of when project profile was last updated. */
  lastUpdatedAt?: string;
  /** The ID of the domain unit of the project profile. */
  domainUnitId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProjectProfileOutputSchema: Schema<GetProjectProfileOutput> =
  s.object<GetProjectProfileOutput>(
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

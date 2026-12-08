import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  provisioningConfigurationSchema,
  type ProvisioningConfiguration,
} from "./provisioning-configuration.js";
import { resourceConfigurationSchema, type ResourceConfiguration } from "./resource-configuration.js";

export type GetEnvironmentBlueprintConfigurationOutput = {
  /** The ID of the Amazon DataZone domain where this blueprint exists. */
  domainId: string;
  /** The ID of the blueprint. */
  environmentBlueprintId: string;
  /** The ARN of the provisioning role with which this blueprint is created. */
  provisioningRoleArn?: string;
  /** The environment role permissions boundary. */
  environmentRolePermissionBoundary?: string;
  /** The ARN of the manage access role with which this blueprint is created. */
  manageAccessRoleArn?: string;
  /** The Amazon Web Services regions in which this blueprint is enabled. */
  enabledRegions?: string[];
  /** The regional parameters of the blueprint. */
  regionalParameters?: Record<string, string>;
  /**
   * Specifies whether user-provided resource configurations are allowed for the environment
   * blueprint.
   */
  allowUserProvidedConfigurations?: boolean;
  /** The timestamp of when this blueprint was created. */
  createdAt?: string;
  /** The timestamp of when this blueprint was upated. */
  updatedAt?: string;
  /** The resource configurations of the environment blueprint. */
  resourceConfigurations?: ResourceConfiguration[];
  /** The provisioning configuration of a blueprint. */
  provisioningConfigurations?: ProvisioningConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEnvironmentBlueprintConfigurationOutputSchema: Schema<GetEnvironmentBlueprintConfigurationOutput> =
  s.object<GetEnvironmentBlueprintConfigurationOutput>(
    {
      domainId: s.string(),
      environmentBlueprintId: s.string(),
      provisioningRoleArn: s.optional(s.string()),
      environmentRolePermissionBoundary: s.optional(s.string()),
      manageAccessRoleArn: s.optional(s.string()),
      enabledRegions: s.optional(s.array(s.string())),
      regionalParameters: s.optional(s.record(s.string(), s.string())),
      allowUserProvidedConfigurations: s.optional(s.boolean()),
      createdAt: s.optional(s.string()),
      updatedAt: s.optional(s.string()),
      resourceConfigurations: s.optional(s.array(s.lazy(() => resourceConfigurationSchema))),
      provisioningConfigurations: s.optional(s.array(s.lazy(() => provisioningConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );

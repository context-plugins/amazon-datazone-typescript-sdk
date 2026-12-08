import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  provisioningConfigurationSchema,
  type ProvisioningConfiguration,
} from "./provisioning-configuration.js";
import { resourceConfigurationSchema, type ResourceConfiguration } from "./resource-configuration.js";

export type EnvironmentBlueprintConfigurationItem = {
  /** The identifier of the Amazon DataZone domain in which an environment blueprint exists. */
  domainId: string;
  /** The identifier of the environment blueprint. */
  environmentBlueprintId: string;
  /** The ARN of the provisioning role specified in the environment blueprint configuration. */
  provisioningRoleArn?: string;
  /** The environment role permission boundary. */
  environmentRolePermissionBoundary?: string;
  /** The ARN of the manage access role specified in the environment blueprint configuration. */
  manageAccessRoleArn?: string;
  /** The enabled Amazon Web Services Regions specified in a blueprint configuration. */
  enabledRegions?: string[];
  /** The regional parameters of the environment blueprint. */
  regionalParameters?: Record<string, string>;
  /**
   * Specifies whether user-provided resource configurations are allowed for the environment
   * blueprint.
   */
  allowUserProvidedConfigurations?: boolean;
  /** The timestamp of when an environment blueprint was created. */
  createdAt?: string;
  /** The timestamp of when the environment blueprint was updated. */
  updatedAt?: string;
  /** The resource configurations of the environment blueprint. */
  resourceConfigurations?: ResourceConfiguration[];
  /** The provisioning configuration of a blueprint. */
  provisioningConfigurations?: ProvisioningConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentBlueprintConfigurationItemSchema: Schema<EnvironmentBlueprintConfigurationItem> =
  s.object<EnvironmentBlueprintConfigurationItem>(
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

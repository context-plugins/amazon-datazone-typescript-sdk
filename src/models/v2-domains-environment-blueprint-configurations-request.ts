import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  provisioningConfigurationSchema,
  type ProvisioningConfiguration,
} from "./provisioning-configuration.js";
import {
  putResourceConfigurationSchema,
  type PutResourceConfiguration,
} from "./put-resource-configuration.js";

export type V2DomainsEnvironmentBlueprintConfigurationsRequest = {
  /** The ARN of the provisioning role. */
  provisioningRoleArn?: string;
  /** The ARN of the manage access role. */
  manageAccessRoleArn?: string;
  /** The environment role permissions boundary. */
  environmentRolePermissionBoundary?: string;
  /** Specifies the enabled Amazon Web Services Regions. */
  enabledRegions: string[];
  /** The regional parameters in the environment blueprint. */
  regionalParameters?: Record<string, string>;
  /** The resource configurations of the environment blueprint. */
  resourceConfigurations?: PutResourceConfiguration[];
  /**
   * Specifies whether user-provided resource configurations are allowed for the environment
   * blueprint.
   */
  allowUserProvidedConfigurations?: boolean;
  /** Region-agnostic environment blueprint parameters. */
  globalParameters?: Record<string, string>;
  /** The provisioning configuration of a blueprint. */
  provisioningConfigurations?: ProvisioningConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsEnvironmentBlueprintConfigurationsRequestSchema: Schema<V2DomainsEnvironmentBlueprintConfigurationsRequest> =
  s.object<V2DomainsEnvironmentBlueprintConfigurationsRequest>(
    {
      provisioningRoleArn: s.optional(s.string()),
      manageAccessRoleArn: s.optional(s.string()),
      environmentRolePermissionBoundary: s.optional(s.string()),
      enabledRegions: s.array(s.string()),
      regionalParameters: s.optional(s.record(s.string(), s.string())),
      resourceConfigurations: s.optional(s.array(s.lazy(() => putResourceConfigurationSchema))),
      allowUserProvidedConfigurations: s.optional(s.boolean()),
      globalParameters: s.optional(s.record(s.string(), s.string())),
      provisioningConfigurations: s.optional(s.array(s.lazy(() => provisioningConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );

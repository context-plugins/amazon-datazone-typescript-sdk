import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configurableEnvironmentActionSchema,
  type ConfigurableEnvironmentAction,
} from "./configurable-environment-action.js";
import { customParameterSchema, type CustomParameter } from "./custom-parameter.js";
import { deploymentPropertiesSchema, type DeploymentProperties } from "./deployment-properties.js";
import { deploymentSchema, type Deployment } from "./deployment.js";
import { provisioningPropertiesSchema, type ProvisioningProperties } from "./provisioning-properties.js";
import { resourceSchema, type Resource } from "./resource.js";
import {
  statusUpdateEnvironmentOutputSchema,
  type StatusUpdateEnvironmentOutput,
} from "./status-update-environment-output.js";

export type UpdateEnvironmentOutput = {
  /** The project identifier of the environment. */
  projectId: string;
  /** The identifier of the environment that is to be updated. */
  id?: string;
  /** The identifier of the domain in which the environment is to be updated. */
  domainId: string;
  /** The Amazon DataZone user who created the environment. */
  createdBy: string;
  /** The timestamp of when the environment was created. */
  createdAt?: string;
  /** The timestamp of when the environment was updated. */
  updatedAt?: string;
  /** The name to be updated as part of the UpdateEnvironment action. */
  name: string;
  /** The description to be updated as part of the UpdateEnvironment action. */
  description?: string;
  /** The profile identifier of the environment. */
  environmentProfileId?: string;
  /**
   * The identifier of the Amazon Web Services account in which the environment is to be updated.
   */
  awsAccountId?: string;
  /** The Amazon Web Services Region in which the environment is updated. */
  awsAccountRegion?: string;
  /** The provider identifier of the environment. */
  provider: string;
  /** The provisioned resources to be updated as part of the UpdateEnvironment action. */
  provisionedResources?: Resource[];
  /** The status to be updated as part of the UpdateEnvironment action. */
  status?: StatusUpdateEnvironmentOutput;
  /** The environment actions to be updated as part of the UpdateEnvironment action. */
  environmentActions?: ConfigurableEnvironmentAction[];
  /** The glossary terms to be updated as part of the UpdateEnvironment action. */
  glossaryTerms?: string[];
  /** The user parameters to be updated as part of the UpdateEnvironment action. */
  userParameters?: CustomParameter[];
  lastDeployment?: Deployment;
  /** Exactly one member is set. */
  provisioningProperties?: ProvisioningProperties;
  deploymentProperties?: DeploymentProperties;
  /** The blueprint identifier of the environment. */
  environmentBlueprintId?: string;
  /** The configuration ID of the environment. */
  environmentConfigurationId?: string;
  /** The configuration name of the environment. */
  environmentConfigurationName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEnvironmentOutputSchema: Schema<UpdateEnvironmentOutput> =
  s.object<UpdateEnvironmentOutput>(
    {
      projectId: s.string(),
      id: s.optional(s.string()),
      domainId: s.string(),
      createdBy: s.string(),
      createdAt: s.optional(s.string()),
      updatedAt: s.optional(s.string()),
      name: s.string(),
      description: s.optional(s.string()),
      environmentProfileId: s.optional(s.string()),
      awsAccountId: s.optional(s.string()),
      awsAccountRegion: s.optional(s.string()),
      provider: s.string(),
      provisionedResources: s.optional(s.array(s.lazy(() => resourceSchema))),
      status: s.optional(s.lazy(() => statusUpdateEnvironmentOutputSchema)),
      environmentActions: s.optional(s.array(s.lazy(() => configurableEnvironmentActionSchema))),
      glossaryTerms: s.optional(s.array(s.string())),
      userParameters: s.optional(s.array(s.lazy(() => customParameterSchema))),
      lastDeployment: s.optional(s.lazy(() => deploymentSchema)),
      provisioningProperties: s.optional(s.lazy(() => provisioningPropertiesSchema)),
      deploymentProperties: s.optional(s.lazy(() => deploymentPropertiesSchema)),
      environmentBlueprintId: s.optional(s.string()),
      environmentConfigurationId: s.optional(s.string()),
      environmentConfigurationName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

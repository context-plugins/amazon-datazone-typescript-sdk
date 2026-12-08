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
  statusAmazonDataZoneEnvironmentsApiSchema,
  type StatusAmazonDataZoneEnvironmentsApi,
} from "./status-amazon-data-zone-environments-api.js";

export type GetEnvironmentOutput = {
  /** The ID of the Amazon DataZone project in which this environment is created. */
  projectId: string;
  /** The ID of the environment. */
  id?: string;
  /** The ID of the Amazon DataZone domain where the environment exists. */
  domainId: string;
  /** The Amazon DataZone user who created the environment. */
  createdBy: string;
  /** The timestamp of when the environment was created. */
  createdAt?: string;
  /** The timestamp of when this environment was updated. */
  updatedAt?: string;
  /** The name of the environment. */
  name: string;
  /** The description of the environment. */
  description?: string;
  /** The ID of the environment profile with which the environment is created. */
  environmentProfileId?: string;
  /** The ID of the Amazon Web Services account where the environment exists. */
  awsAccountId?: string;
  /** The Amazon Web Services region where the environment exists. */
  awsAccountRegion?: string;
  /** The provider of this Amazon DataZone environment. */
  provider: string;
  /** The provisioned resources of this Amazon DataZone environment. */
  provisionedResources?: Resource[];
  /** The status of this Amazon DataZone environment. */
  status?: StatusAmazonDataZoneEnvironmentsApi;
  /** The actions of the environment. */
  environmentActions?: ConfigurableEnvironmentAction[];
  /** The business glossary terms that can be used in this environment. */
  glossaryTerms?: string[];
  /** The user parameters of this Amazon DataZone environment. */
  userParameters?: CustomParameter[];
  lastDeployment?: Deployment;
  /** Exactly one member is set. */
  provisioningProperties?: ProvisioningProperties;
  deploymentProperties?: DeploymentProperties;
  /** The blueprint with which the environment is created. */
  environmentBlueprintId?: string;
  /** The configuration ID that is used to create the environment. */
  environmentConfigurationId?: string;
  /** The configuration name that is used to create the environment. */
  environmentConfigurationName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEnvironmentOutputSchema: Schema<GetEnvironmentOutput> = s.object<GetEnvironmentOutput>(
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
    status: s.optional(s.lazy(() => statusAmazonDataZoneEnvironmentsApiSchema)),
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

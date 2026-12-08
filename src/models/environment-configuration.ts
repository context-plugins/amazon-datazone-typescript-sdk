import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsAccountSchema, type AwsAccount } from "./aws-account.js";
import { deploymentModeSchema, type DeploymentMode } from "./deployment-mode.js";
import {
  environmentConfigurationParametersDetailsSchema,
  type EnvironmentConfigurationParametersDetails,
} from "./environment-configuration-parameters-details.js";
import { regionSchema, type Region } from "./region.js";

export type EnvironmentConfiguration = {
  /** The environment name. */
  name: string;
  /** The environment ID. */
  id?: string;
  /** The environment blueprint ID. */
  environmentBlueprintId: string;
  /** The environment description. */
  description?: string;
  /** The deployment mode of the environment. */
  deploymentMode?: DeploymentMode;
  configurationParameters?: EnvironmentConfigurationParametersDetails;
  /** Exactly one member is set. */
  awsAccount?: AwsAccount;
  /** The account pools used by a custom project profile. */
  accountPools?: string[];
  /** Exactly one member is set. */
  awsRegion?: Region;
  /** The deployment order of the environment. */
  deploymentOrder?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentConfigurationSchema: Schema<EnvironmentConfiguration> =
  s.object<EnvironmentConfiguration>(
    {
      name: s.string(),
      id: s.optional(s.string()),
      environmentBlueprintId: s.string(),
      description: s.optional(s.string()),
      deploymentMode: s.optional(s.lazy(() => deploymentModeSchema)),
      configurationParameters: s.optional(s.lazy(() => environmentConfigurationParametersDetailsSchema)),
      awsAccount: s.optional(s.lazy(() => awsAccountSchema)),
      accountPools: s.optional(s.array(s.string())),
      awsRegion: s.optional(s.lazy(() => regionSchema)),
      deploymentOrder: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );

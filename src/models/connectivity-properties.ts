import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationConfigurationInputSchema,
  type AuthenticationConfigurationInput,
} from "./authentication-configuration-input.js";
import {
  physicalConnectionRequirementsSchema,
  type PhysicalConnectionRequirements,
} from "./physical-connection-requirements.js";
import {
  validateForComputeEnvironmentSchema,
  type ValidateForComputeEnvironment,
} from "./validate-for-compute-environment.js";

export type ConnectivityProperties = {
  /** The connection properties for this configuration. */
  connectionProperties?: Record<string, string>;
  physicalConnectionRequirements?: PhysicalConnectionRequirements;
  /** The name of the connectivity configuration. */
  name?: string;
  /** The description of the connectivity configuration. */
  description?: string;
  /**
   * Specifies whether to validate credentials for the connectivity configuration. Defaults to true
   * if not specified.
   */
  validateCredentials?: boolean;
  /**
   * The compute environments to use when validating connectivity. The service validates that the
   * connection is reachable from each specified environment.
   */
  validateForComputeEnvironments?: ValidateForComputeEnvironment[];
  /** The Spark properties for this configuration. */
  sparkProperties?: Record<string, string>;
  /** The Athena properties for this configuration. */
  athenaProperties?: Record<string, string>;
  /** The Python properties for this configuration. */
  pythonProperties?: Record<string, string>;
  authenticationConfiguration?: AuthenticationConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectivityPropertiesSchema: Schema<ConnectivityProperties> = s.object<ConnectivityProperties>(
  {
    connectionProperties: s.optional(s.record(s.string(), s.string())),
    physicalConnectionRequirements: s.optional(s.lazy(() => physicalConnectionRequirementsSchema)),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    validateCredentials: s.optional(s.boolean()),
    validateForComputeEnvironments: s.optional(s.array(s.lazy(() => validateForComputeEnvironmentSchema))),
    sparkProperties: s.optional(s.record(s.string(), s.string())),
    athenaProperties: s.optional(s.record(s.string(), s.string())),
    pythonProperties: s.optional(s.record(s.string(), s.string())),
    authenticationConfiguration: s.optional(s.lazy(() => authenticationConfigurationInputSchema)),
  },
  { additionalProperties: s.json() },
);

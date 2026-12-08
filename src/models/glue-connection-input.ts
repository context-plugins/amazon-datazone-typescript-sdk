import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationConfigurationInputSchema,
  type AuthenticationConfigurationInput,
} from "./authentication-configuration-input.js";
import { connectionTypeSchema, type ConnectionType } from "./connection-type.js";
import {
  physicalConnectionRequirementsSchema,
  type PhysicalConnectionRequirements,
} from "./physical-connection-requirements.js";
import {
  validateForComputeEnvironmentSchema,
  type ValidateForComputeEnvironment,
} from "./validate-for-compute-environment.js";

export type GlueConnectionInput = {
  /** The connection properties of the Amazon Web Services Glue connection. */
  connectionProperties?: Record<string, string>;
  physicalConnectionRequirements?: PhysicalConnectionRequirements;
  /** The name of the Amazon Web Services Glue connection. */
  name?: string;
  /** The description of the Amazon Web Services Glue connection. */
  description?: string;
  /** The connection type of the Amazon Web Services Glue connection. */
  connectionType?: ConnectionType;
  /** The match criteria of the Amazon Web Services Glue connection. */
  matchCriteria?: string;
  /** Speciefies whether to validate credentials of the Amazon Web Services Glue connection. */
  validateCredentials?: boolean;
  /**
   * Speciefies whether to validate for compute environments of the Amazon Web Services Glue
   * connection.
   */
  validateForComputeEnvironments?: ValidateForComputeEnvironment[];
  /** The Spark properties of the Amazon Web Services Glue connection. */
  sparkProperties?: Record<string, string>;
  /** The Amazon Athena properties of the Amazon Web Services Glue connection. */
  athenaProperties?: Record<string, string>;
  /** The Python properties of the Amazon Web Services Glue connection. */
  pythonProperties?: Record<string, string>;
  authenticationConfiguration?: AuthenticationConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const glueConnectionInputSchema: Schema<GlueConnectionInput> = s.object<GlueConnectionInput>(
  {
    connectionProperties: s.optional(s.record(s.string(), s.string())),
    physicalConnectionRequirements: s.optional(s.lazy(() => physicalConnectionRequirementsSchema)),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    connectionType: s.optional(s.lazy(() => connectionTypeSchema)),
    matchCriteria: s.optional(s.string()),
    validateCredentials: s.optional(s.boolean()),
    validateForComputeEnvironments: s.optional(s.array(s.lazy(() => validateForComputeEnvironmentSchema))),
    sparkProperties: s.optional(s.record(s.string(), s.string())),
    athenaProperties: s.optional(s.record(s.string(), s.string())),
    pythonProperties: s.optional(s.record(s.string(), s.string())),
    authenticationConfiguration: s.optional(s.lazy(() => authenticationConfigurationInputSchema)),
  },
  { additionalProperties: s.json() },
);

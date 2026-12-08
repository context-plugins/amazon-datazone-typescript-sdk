import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationConfigurationSchema,
  type AuthenticationConfiguration,
} from "./authentication-configuration.js";
import {
  compatibleComputeEnvironmentSchema,
  type CompatibleComputeEnvironment,
} from "./compatible-compute-environment.js";
import {
  connectionTypeGlueConnectionSchema,
  type ConnectionTypeGlueConnection,
} from "./connection-type-glue-connection.js";
import {
  physicalConnectionRequirementsSchema,
  type PhysicalConnectionRequirements,
} from "./physical-connection-requirements.js";
import { statusGlueConnectionSchema, type StatusGlueConnection } from "./status-glue-connection.js";

export type GlueConnection = {
  /** The name of the Amazon Web Services Glue connection. */
  name?: string;
  /** The description of the Amazon Web Services Glue connection. */
  description?: string;
  /** The type of the Amazon Web Services Glue connection. */
  connectionType?: ConnectionTypeGlueConnection;
  /** The match criteria of the Amazon Web Services Glue connection. */
  matchCriteria?: string[];
  /** The properties of the Amazon Web Services Glue connection. */
  connectionProperties?: Record<string, string>;
  /** The Spark properties of the Amazon Web Services Glue connection. */
  sparkProperties?: Record<string, string>;
  /** The Amazon Athena properties of the Amazon Web Services Glue connection. */
  athenaProperties?: Record<string, string>;
  /** The Python properties of the Amazon Web Services Glue connection. */
  pythonProperties?: Record<string, string>;
  physicalConnectionRequirements?: PhysicalConnectionRequirements;
  /** The creation time of the Amazon Web Services Glue connection. */
  creationTime?: string;
  /** The timestamp at which the Amazon Web Services Glue connection was last updated. */
  lastUpdatedTime?: string;
  /** The user who last updated the Amazon Web Services Glue connection. */
  lastUpdatedBy?: string;
  /** The status of the Amazon Web Services Glue connection. */
  status?: StatusGlueConnection;
  /** The status reason of the Amazon Web Services Glue connection. */
  statusReason?: string;
  /** The last validation time of the Amazon Web Services Glue connection. */
  lastConnectionValidationTime?: string;
  authenticationConfiguration?: AuthenticationConfiguration;
  /** The connection schema version of the Amazon Web Services Glue connection. */
  connectionSchemaVersion?: number;
  /** The compatible compute environments of the Amazon Web Services Glue connection. */
  compatibleComputeEnvironments?: CompatibleComputeEnvironment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const glueConnectionSchema: Schema<GlueConnection> = s.object<GlueConnection>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    connectionType: s.optional(s.lazy(() => connectionTypeGlueConnectionSchema)),
    matchCriteria: s.optional(s.array(s.string())),
    connectionProperties: s.optional(s.record(s.string(), s.string())),
    sparkProperties: s.optional(s.record(s.string(), s.string())),
    athenaProperties: s.optional(s.record(s.string(), s.string())),
    pythonProperties: s.optional(s.record(s.string(), s.string())),
    physicalConnectionRequirements: s.optional(s.lazy(() => physicalConnectionRequirementsSchema)),
    creationTime: s.optional(s.string()),
    lastUpdatedTime: s.optional(s.string()),
    lastUpdatedBy: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusGlueConnectionSchema)),
    statusReason: s.optional(s.string()),
    lastConnectionValidationTime: s.optional(s.string()),
    authenticationConfiguration: s.optional(s.lazy(() => authenticationConfigurationSchema)),
    connectionSchemaVersion: s.optional(s.int()),
    compatibleComputeEnvironments: s.optional(s.array(s.lazy(() => compatibleComputeEnvironmentSchema))),
  },
  { additionalProperties: s.json() },
);

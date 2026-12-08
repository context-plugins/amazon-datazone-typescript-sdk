import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationSchema, type Configuration } from "./configuration.js";
import { connectionCredentialsSchema, type ConnectionCredentials } from "./connection-credentials.js";
import {
  connectionPropertiesOutputSchema,
  type ConnectionPropertiesOutput,
} from "./connection-properties-output.js";
import { physicalEndpointSchema, type PhysicalEndpoint } from "./physical-endpoint.js";
import { scopeSchema, type Scope } from "./scope.js";
import { typeGetConnectionOutputSchema, type TypeGetConnectionOutput } from "./type-get-connection-output.js";

export type GetConnectionOutput = {
  connectionCredentials?: ConnectionCredentials;
  /** The configurations of the connection. */
  configurations?: Configuration[];
  /** The ID of the connection. */
  connectionId: string;
  /** Connection description. */
  description?: string;
  /** The domain ID of the connection. */
  domainId: string;
  /** The domain unit ID of the connection. */
  domainUnitId: string;
  /** The ID of the environment. */
  environmentId?: string;
  /** The environment user role. */
  environmentUserRole?: string;
  /** The name of the connection. */
  name: string;
  /** The physical endpoints of the connection. */
  physicalEndpoints: PhysicalEndpoint[];
  /** The ID of the project. */
  projectId?: string;
  /** Exactly one member is set. */
  props?: ConnectionPropertiesOutput;
  /** The type of the connection. */
  type: TypeGetConnectionOutput;
  /** The scope of the connection. */
  scope?: Scope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConnectionOutputSchema: Schema<GetConnectionOutput> = s.object<GetConnectionOutput>(
  {
    connectionCredentials: s.optional(s.lazy(() => connectionCredentialsSchema)),
    configurations: s.optional(s.array(s.lazy(() => configurationSchema))),
    connectionId: s.string(),
    description: s.optional(s.string()),
    domainId: s.string(),
    domainUnitId: s.string(),
    environmentId: s.optional(s.string()),
    environmentUserRole: s.optional(s.string()),
    name: s.string(),
    physicalEndpoints: s.array(s.lazy(() => physicalEndpointSchema)),
    projectId: s.optional(s.string()),
    props: s.optional(s.lazy(() => connectionPropertiesOutputSchema)),
    type: typeGetConnectionOutputSchema,
    scope: s.optional(s.lazy(() => scopeSchema)),
  },
  { additionalProperties: s.json() },
);

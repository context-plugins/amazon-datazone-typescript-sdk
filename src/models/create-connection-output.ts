import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationSchema, type Configuration } from "./configuration.js";
import {
  connectionPropertiesOutputSchema,
  type ConnectionPropertiesOutput,
} from "./connection-properties-output.js";
import { physicalEndpointSchema, type PhysicalEndpoint } from "./physical-endpoint.js";
import { scopeSchema, type Scope } from "./scope.js";
import { typeSchema, type Type } from "./type.js";

export type CreateConnectionOutput = {
  /** The ID of the connection. */
  connectionId: string;
  /** The configurations of the connection. */
  configurations?: Configuration[];
  /** The connection description. */
  description?: string;
  /** The ID of the domain where the connection is created. */
  domainId: string;
  /** The ID of the domain unit where the connection is created. */
  domainUnitId: string;
  /** The ID of the environment where the connection is created. */
  environmentId?: string;
  /** The connection name. */
  name: string;
  /** The physical endpoints of the connection. */
  physicalEndpoints: PhysicalEndpoint[];
  /** The ID of the project where the connection is created. */
  projectId?: string;
  /** Exactly one member is set. */
  props?: ConnectionPropertiesOutput;
  /** The connection type. */
  type: Type;
  /** The scope of the connection. */
  scope?: Scope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createConnectionOutputSchema: Schema<CreateConnectionOutput> = s.object<CreateConnectionOutput>(
  {
    connectionId: s.string(),
    configurations: s.optional(s.array(s.lazy(() => configurationSchema))),
    description: s.optional(s.string()),
    domainId: s.string(),
    domainUnitId: s.string(),
    environmentId: s.optional(s.string()),
    name: s.string(),
    physicalEndpoints: s.array(s.lazy(() => physicalEndpointSchema)),
    projectId: s.optional(s.string()),
    props: s.optional(s.lazy(() => connectionPropertiesOutputSchema)),
    type: typeSchema,
    scope: s.optional(s.lazy(() => scopeSchema)),
  },
  { additionalProperties: s.json() },
);

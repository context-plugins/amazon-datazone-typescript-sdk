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

export type UpdateConnectionOutput = {
  /** The configurations of the connection. */
  configurations?: Configuration[];
  /** The ID of the connection. */
  connectionId: string;
  /** The connection description. */
  description?: string;
  /** The ID of the domain where a connection is to be updated. */
  domainId: string;
  /** The ID of the domain unit where a connection is to be updated. */
  domainUnitId: string;
  /** The ID of the environment where a connection is to be updated. */
  environmentId?: string;
  /** The name of the connection. */
  name: string;
  /** The physical endpoints of the connection. */
  physicalEndpoints: PhysicalEndpoint[];
  /** The project ID of the connection. */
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

export const updateConnectionOutputSchema: Schema<UpdateConnectionOutput> = s.object<UpdateConnectionOutput>(
  {
    configurations: s.optional(s.array(s.lazy(() => configurationSchema))),
    connectionId: s.string(),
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
